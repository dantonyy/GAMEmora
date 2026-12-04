import "dotenv/config";
import { prisma } from "../src/lib/prisma";
import { consultarIgdb } from "../src/lib/igdb";
import { importarJogo } from "../src/lib/importar-jogo";

interface JogoSteam {
  appid: number;
  name: string;
  playtime_forever: number;
}

interface ExternoIgdb {
  game: number;
  uid: string;
}

function emLotes<T>(lista: T[], tamanho: number): T[][] {
  const lotes: T[][] = [];
  for (let i = 0; i < lista.length; i += tamanho) {
    lotes.push(lista.slice(i, i + tamanho));
  }
  return lotes;
}

async function main() {
  const username = process.argv[2];
  if (!username) {
    throw new Error(
      "Use: pnpm exec tsx scripts/steam-importar-faltantes.ts <usuario>",
    );
  }

  const conta = await prisma.externalAccount.findFirst({
    where: { provider: "STEAM", user: { username } },
    select: { externalId: true },
  });
  if (!conta) throw new Error(`${username} não tem Steam vinculada`);

  const chave = process.env.STEAM_API_KEY;
  if (!chave) throw new Error("Falta STEAM_API_KEY no .env");

  // 1) Jogos da Steam do usuário
  const url = new URL(
    "https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/",
  );
  url.searchParams.set("key", chave);
  url.searchParams.set("steamid", conta.externalId);
  url.searchParams.set("include_appinfo", "true");
  url.searchParams.set("include_played_free_games", "true");

  const resposta = await fetch(url, { cache: "no-store" });
  // Sem mostrar a URL nos erros, porque ela leva a chave
  if (!resposta.ok) throw new Error("A Steam recusou a consulta");

  const dados = (await resposta.json()) as {
    response?: { games?: JogoSteam[] };
  };
  const jogosSteam = dados.response?.games ?? [];

  // 2) Os que ainda não têm steamAppId no catálogo
  const noCatalogo = await prisma.game.findMany({
    where: { steamAppId: { in: jogosSteam.map((j) => j.appid) } },
    select: { steamAppId: true },
  });
  const conhecidos = new Set(noCatalogo.map((g) => g.steamAppId));
  const faltam = jogosSteam.filter((j) => !conhecidos.has(j.appid));
  console.log(`Fora do catálogo: ${faltam.length}`);

  // 3) Quais o IGDB reconhece
  const igdbPorAppId = new Map<number, number>();
  for (const lote of emLotes(faltam, 100)) {
    const uids = lote.map((j) => `"${j.appid}"`).join(",");
    const achados = await consultarIgdb<ExternoIgdb[]>(
      "external_games",
      `fields game, uid; where external_game_source = 1 & game != null & uid = (${uids}); limit 500;`,
    );
    for (const item of achados) {
      igdbPorAppId.set(Number(item.uid), item.game);
    }
  }

  // 4) Importa cada um e grava o steamAppId
  let importados = 0;
  let jaExistiam = 0;
  const falhas: string[] = [];

  for (const jogo of faltam) {
    const igdbId = igdbPorAppId.get(jogo.appid);
    if (!igdbId) continue;

    try {
      const existente = await prisma.game.findUnique({
        where: { igdbId },
        select: { id: true },
      });

      if (existente) {
        jaExistiam++;
      } else {
        await importarJogo(igdbId);
        importados++;
      }

      await prisma.game.update({
        where: { igdbId },
        data: { steamAppId: jogo.appid },
      });
      console.log(`OK  ${jogo.name} (appid ${jogo.appid} -> igdb ${igdbId})`);
    } catch (erro) {
      const motivo = erro instanceof Error ? erro.message : String(erro);
      falhas.push(
        `${jogo.name} (appid ${jogo.appid}): ${motivo.slice(0, 120)}`,
      );
      console.log(`ERRO ${jogo.name}`);
    }
  }

  console.log("");
  console.log(`Importados agora: ${importados}`);
  console.log(`Já estavam no catálogo (só ligados à Steam): ${jaExistiam}`);
  console.log(`Falhas: ${falhas.length}`);
  for (const falha of falhas) console.log(` - ${falha}`);
}

main()
  .catch((erro) => {
    console.error(erro instanceof Error ? erro.message : erro);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
