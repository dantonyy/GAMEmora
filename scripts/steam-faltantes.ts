import "dotenv/config";
import { prisma } from "../src/lib/prisma";
import { consultarIgdb } from "../src/lib/igdb";

interface JogoSteam {
  appid: number;
  name: string;
  playtime_forever: number;
}

interface ExternoIgdb {
  game: number;
  uid: string;
}

interface NomeIgdb {
  id: number;
  name: string;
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
    throw new Error("Use: pnpm exec tsx scripts/steam-faltantes.ts <usuario>");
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
  console.log(`Jogos na Steam: ${jogosSteam.length}`);

  // 2) Quais já existem no catálogo (por steamAppId)
  const noCatalogo = await prisma.game.findMany({
    where: { steamAppId: { in: jogosSteam.map((j) => j.appid) } },
    select: { steamAppId: true },
  });
  const conhecidos = new Set(noCatalogo.map((g) => g.steamAppId));
  const faltam = jogosSteam
    .filter((j) => !conhecidos.has(j.appid))
    .sort((a, b) => b.playtime_forever - a.playtime_forever);
  console.log(`Fora do catálogo: ${faltam.length}`);

  // 3) Pergunta ao IGDB quais jogos correspondem a esses AppIDs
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

  // 4) Pega os nomes dos jogos do IGDB, para comparar com os da Steam
  const idsIgdb = [...new Set(igdbPorAppId.values())];
  const nomePorIgdb = new Map<number, string>();
  for (const lote of emLotes(idsIgdb, 100)) {
    const nomes = await consultarIgdb<NomeIgdb[]>(
      "games",
      `fields name; where id = (${lote.join(",")}); limit 500;`,
    );
    for (const item of nomes) nomePorIgdb.set(item.id, item.name);
  }

  // 5) Resultado
  const tabela = faltam.map((j) => {
    const idIgdb = igdbPorAppId.get(j.appid);
    return {
      steam: j.name.slice(0, 34),
      appid: j.appid,
      horas: Math.round(j.playtime_forever / 60),
      igdb: idIgdb ?? "-",
      nomeIgdb: idIgdb ? (nomePorIgdb.get(idIgdb) ?? "?").slice(0, 34) : "-",
    };
  });
  console.table(tabela);

  const semIgdb = tabela.filter((l) => l.igdb === "-").length;
  console.log(`IGDB reconhece: ${tabela.length - semIgdb}`);
  console.log(`IGDB não conhece: ${semIgdb}`);
}

main()
  .catch((erro) => {
    console.error(erro instanceof Error ? erro.message : erro);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
