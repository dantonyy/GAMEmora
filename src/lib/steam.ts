const OPENID_STEAM = "https://steamcommunity.com/openid/login";
const NS = "http://specs.openid.net/auth/2.0";

// Endereço público do site (o mesmo usado pelo login)
export function urlBase(): string {
  return process.env.BETTER_AUTH_URL ?? "http://localhost:3000";
}

// Endereço da página de login da Steam, com o nosso endereço de retorno
export function montarUrlDeLogin(urlRetorno: string, realm: string): string {
  const parametros = new URLSearchParams({
    "openid.ns": NS,
    "openid.mode": "checkid_setup",
    "openid.return_to": urlRetorno,
    "openid.realm": realm,
    "openid.identity": `${NS}/identifier_select`,
    "openid.claimed_id": `${NS}/identifier_select`,
  });
  return `${OPENID_STEAM}?${parametros.toString()}`;
}

// Confere o recado que a Steam mandou na volta. Devolve o SteamID64 ou null.
export async function validarRetorno(
  parametros: URLSearchParams,
  urlRetornoEsperada: string,
): Promise<string | null> {
  if (parametros.get("openid.mode") !== "id_res") return null;
  if (parametros.get("openid.op_endpoint") !== OPENID_STEAM) return null;
  if (parametros.get("openid.return_to") !== urlRetornoEsperada) return null;

  const identidade = parametros.get("openid.claimed_id") ?? "";
  const encontrado =
    /^https:\/\/steamcommunity\.com\/openid\/id\/(\d{17})$/.exec(identidade);
  if (!encontrado) return null;

  // Pergunta à própria Steam se o recado é verdadeiro
  const corpo = new URLSearchParams();
  for (const [chave, valor] of parametros) {
    if (chave.startsWith("openid.")) corpo.set(chave, valor);
  }
  corpo.set("openid.mode", "check_authentication");

  const resposta = await fetch(OPENID_STEAM, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: corpo,
  });
  if (!resposta.ok) return null;

  const texto = await resposta.text();
  return /^is_valid:true$/m.test(texto) ? encontrado[1] : null;
}

export interface PerfilSteam {
  nome: string;
  avatar: string | null;
}

// Nome e foto da conta Steam (usa a chave do servidor; a chave nunca vai para o navegador)
export async function buscarPerfilSteam(
  steamId: string,
): Promise<PerfilSteam | null> {
  const chave = process.env.STEAM_API_KEY;
  if (!chave) throw new Error("Falta a variável STEAM_API_KEY no .env");

  const url = new URL(
    "https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v2/",
  );
  url.searchParams.set("key", chave);
  url.searchParams.set("steamids", steamId);

  const resposta = await fetch(url, { cache: "no-store" });
  // Sem mostrar a URL no erro, porque ela leva a chave
  if (!resposta.ok) {
    throw new Error(`Steam respondeu ${resposta.status} ao buscar o perfil`);
  }

  const dados = (await resposta.json()) as {
    response?: { players?: { personaname?: string; avatarfull?: string }[] };
  };
  const jogador = dados.response?.players?.[0];
  if (!jogador?.personaname) return null;

  return { nome: jogador.personaname, avatar: jogador.avatarfull ?? null };
}
