import "dotenv/config";
import { prisma } from "../src/lib/prisma";

async function main() {
  const username = process.argv[2];
  if (!username) {
    throw new Error("Use: pnpm exec tsx scripts/steam-explorar.ts <usuario>");
  }

  const conta = await prisma.externalAccount.findFirst({
    where: { provider: "STEAM", user: { username } },
    select: { externalId: true },
  });
  if (!conta) throw new Error(`${username} não tem Steam vinculada`);

  const chave = process.env.STEAM_API_KEY;
  if (!chave) throw new Error("Falta STEAM_API_KEY no .env");

  const url = new URL(
    "https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/",
  );
  url.searchParams.set("key", chave);
  url.searchParams.set("steamid", conta.externalId);
  url.searchParams.set("include_appinfo", "true");
  url.searchParams.set("include_played_free_games", "true");

  const resposta = await fetch(url, { cache: "no-store" });
  console.log("HTTP:", resposta.status);
  // Sem mostrar a URL nos erros, porque ela leva a chave
  if (!resposta.ok) throw new Error("A Steam recusou a consulta");

  const dados = (await resposta.json()) as {
    response?: { game_count?: number; games?: Record<string, unknown>[] };
  };
  const retorno = dados.response ?? {};
  const jogos = retorno.games ?? [];

  console.log("Campos da resposta:", Object.keys(retorno));
  console.log("game_count:", retorno.game_count);
  console.log("Jogos retornados:", jogos.length);
  console.log(
    "Com horas jogadas > 0:",
    jogos.filter((jogo) => Number(jogo.playtime_forever) > 0).length,
  );
  console.log("Campos de um jogo:", jogos[0] ? Object.keys(jogos[0]) : []);
  console.log("3 primeiros:");
  console.log(JSON.stringify(jogos.slice(0, 3), null, 2));
}

main()
  .catch((erro) => {
    console.error(erro instanceof Error ? erro.message : erro);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
