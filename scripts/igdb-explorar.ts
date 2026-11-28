import "dotenv/config";

function exigirVariavel(nome: string): string {
  const valor = process.env[nome];
  if (!valor) {
    throw new Error(`Falta a variável ${nome} no .env`);
  }
  return valor;
}

const clientId = exigirVariavel("TWITCH_CLIENT_ID");
const clientSecret = exigirVariavel("TWITCH_CLIENT_SECRET");

async function obterToken(): Promise<string> {
  const resposta = await fetch("https://id.twitch.tv/oauth2/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      grant_type: "client_credentials",
    }),
  });

  if (!resposta.ok) {
    throw new Error(`Twitch: ${resposta.status} ${await resposta.text()}`);
  }

  const dados = (await resposta.json()) as { access_token: string };
  return dados.access_token;
}

async function consultar(endpoint: string, token: string, corpo: string) {
  const resposta = await fetch(`https://api.igdb.com/v4/${endpoint}`, {
    method: "POST",
    headers: {
      "Client-ID": clientId,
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

  return resposta.json();
}

async function main() {
  const termo = (process.argv[2] ?? "Hades").replaceAll('"', "");
  const token = await obterToken();

  const jogos = await consultar(
    "games",
    token,
    `search "${termo}";
     fields name, slug, summary, first_release_date, url,
            cover.image_id, genres.name, platforms.name,
            aggregated_rating, aggregated_rating_count, total_rating,
            involved_companies.developer, involved_companies.company.name;
     limit 3;`,
  );

  console.log("=== JOGOS ===");
  console.log(JSON.stringify(jogos, null, 2));

  const primeiro = jogos[0];
  if (primeiro) {
    const tempos = await consultar(
      "game_time_to_beats",
      token,
      `fields game_id, hastily, normally, completely, count;
       where game_id = ${primeiro.id};`,
    );

    console.log("=== TEMPO PARA ZERAR (em segundos) ===");
    console.log(JSON.stringify(tempos, null, 2));
  }
}

main().catch((erro) => {
  console.error(erro);
  process.exitCode = 1;
});
