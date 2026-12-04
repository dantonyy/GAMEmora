import "dotenv/config";
import { consultarIgdb } from "../src/lib/igdb";
import { prisma } from "../src/lib/prisma";

interface JogoNaSteam {
  id: number;
  game?: number;
  uid?: string;
}

const TAMANHO_DA_PAGINA = 500;
const MAIOR_INT = 2_147_483_647; // limite da coluna Int do PostgreSQL

async function main() {
  // Só os jogos que já temos: o resto do IGDB a gente ignora
  const nossos = await prisma.game.findMany({ select: { igdbId: true } });
  const igdbIdsNossos = new Set(nossos.map((jogo) => jogo.igdbId));
  console.log(`Jogos no catálogo: ${igdbIdsNossos.size}`);

  // igdbId -> AppID da Steam
  const encontrados = new Map<number, number>();
  const appIdsUsados = new Set<number>();
  let repetidos = 0;
  let invalidos = 0;
  let paginas = 0;
  let ultimoId = 0;

  while (true) {
    const pagina = await consultarIgdb<JogoNaSteam[]>(
      "external_games",
      `fields game, uid;
       where external_game_source = 1 & id > ${ultimoId};
       sort id asc;
       limit ${TAMANHO_DA_PAGINA};`,
    );

    if (pagina.length === 0) break;

    for (const item of pagina) {
      if (!item.game || !igdbIdsNossos.has(item.game)) continue;

      if (!item.uid || !/^\d+$/.test(item.uid)) {
        invalidos++;
        continue;
      }
      const appId = Number(item.uid);
      if (appId > MAIOR_INT) {
        invalidos++;
        continue;
      }

      // Um jogo já mapeado, ou um AppID que já pertence a outro jogo: fica o primeiro
      if (encontrados.has(item.game) || appIdsUsados.has(appId)) {
        repetidos++;
        continue;
      }

      encontrados.set(item.game, appId);
      appIdsUsados.add(appId);
    }

    ultimoId = pagina[pagina.length - 1].id;
    paginas++;
    if (paginas % 20 === 0) {
      console.log(
        `Páginas lidas: ${paginas} | com Steam até agora: ${encontrados.size}`,
      );
    }
  }

  console.log(
    `Leitura concluída: ${paginas} páginas | com Steam: ${encontrados.size} | repetidos: ${repetidos} | inválidos: ${invalidos}`,
  );

  // Grava em lotes (cada lote é uma transação)
  const lista = [...encontrados];
  for (let i = 0; i < lista.length; i += 500) {
    const lote = lista.slice(i, i + 500);
    await prisma.$transaction(
      lote.map(([igdbId, steamAppId]) =>
        prisma.game.update({ where: { igdbId }, data: { steamAppId } }),
      ),
    );
    console.log(
      `Gravados: ${Math.min(i + 500, lista.length)} de ${lista.length}`,
    );
  }

  const total = await prisma.game.count({
    where: { steamAppId: { not: null } },
  });
  console.log(`Pronto. Jogos com steamAppId no banco: ${total}`);
}

main()
  .catch((erro) => {
    console.error(erro);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
