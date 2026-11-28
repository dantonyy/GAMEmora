interface TokenEmCache {
  valor: string;
  expiraEm: number;
}

let tokenEmCache: TokenEmCache | null = null;

function exigirVariavel(nome: string): string {
  const valor = process.env[nome];
  if (!valor) {
    throw new Error(`Falta a variável ${nome} no .env`);
  }
  return valor;
}

async function obterToken(): Promise<string> {
  if (tokenEmCache && Date.now() < tokenEmCache.expiraEm) {
    return tokenEmCache.valor;
  }

  const resposta = await fetch("https://id.twitch.tv/oauth2/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: exigirVariavel("TWITCH_CLIENT_ID"),
      client_secret: exigirVariavel("TWITCH_CLIENT_SECRET"),
      grant_type: "client_credentials",
    }),
  });

  if (!resposta.ok) {
    throw new Error(`Twitch: ${resposta.status} ${await resposta.text()}`);
  }

  const dados = (await resposta.json()) as {
    access_token: string;
    expires_in: number;
  };

  tokenEmCache = {
    valor: dados.access_token,
    expiraEm: Date.now() + (dados.expires_in - 60) * 1000,
  };

  return dados.access_token;
}

export async function consultarIgdb<T>(
  endpoint: string,
  corpo: string,
): Promise<T> {
  const token = await obterToken();

  const resposta = await fetch(`https://api.igdb.com/v4/${endpoint}`, {
    method: "POST",
    headers: {
      "Client-ID": exigirVariavel("TWITCH_CLIENT_ID"),
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
    body: corpo,
  });

  if (!resposta.ok) {
    throw new Error(
      `IGDB ${endpoint}: ${resposta.status} ${await resposta.text()}`,
    );
  }

  return (await resposta.json()) as T;
}

export interface JogoIgdbResumo {
  id: number;
  name: string;
  slug: string;
  first_release_date?: number;
  total_rating?: number;
  total_rating_count?: number;
  cover?: { image_id: string };
}

export async function buscarJogos(
  termo: string,
  limite = 8,
): Promise<JogoIgdbResumo[]> {
  const limpo = termo.replaceAll('"', "").trim();
  if (!limpo) {
    return [];
  }

  return consultarIgdb<JogoIgdbResumo[]>(
    "games",
    `fields name, slug, first_release_date, total_rating,
            total_rating_count, cover.image_id;
          where name ~ *"${limpo}"* & total_rating_count > 0
           & game_type = (0, 4, 8, 9, 10);
     sort total_rating_count desc;
     limit ${limite};`,
  );
}

export function urlDaCapa(imageId: string, tamanho = "cover_big"): string {
  return `https://images.igdb.com/igdb/image/upload/t_${tamanho}/${imageId}.jpg`;
}
