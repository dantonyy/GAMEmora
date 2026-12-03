import "dotenv/config";
import { prisma } from "../src/lib/prisma";

// SÓ PARA DESENVOLVIMENTO.
// Preenche a biblioteca de uma pessoa com os jogos mais avaliados do banco,
// para ver as telas com dados. Pode rodar de novo: atualiza em vez de duplicar.
//
// Uso: pnpm exec tsx scripts/dev-biblioteca.ts nome_de_usuario

const nomeUsuario = process.argv[2];

// nota: 0 a 100 em décimos (90 = 9,0); minutos: tempo jogado
const modelo = [
  { status: "PLAYING", minutos: 720, nota: null },
  { status: "PLAYING", minutos: 300, nota: null },
  { status: "PLAYING", minutos: 1860, nota: null },
  { status: "COMPLETED", minutos: 2400, nota: 90 },
  { status: "COMPLETED", minutos: 1500, nota: 85 },
  { status: "DROPPED", minutos: 180, nota: 55 },
  { status: "WANT_TO_PLAY", minutos: 0, nota: null },
] as const;

async function main() {
  if (!nomeUsuario) {
    console.error(
      "Uso: pnpm exec tsx scripts/dev-biblioteca.ts nome_de_usuario",
    );
    process.exitCode = 1;
    return;
  }

  const usuario = await prisma.user.findUnique({
    where: { username: nomeUsuario.toLowerCase() },
  });
  if (!usuario) {
    console.error(`Usuário "${nomeUsuario}" não encontrado.`);
    process.exitCode = 1;
    return;
  }

  const jogos = await prisma.game.findMany({
    where: { coverImageId: { not: null } },
    orderBy: { totalRatingCount: { sort: "desc", nulls: "last" } },
    take: modelo.length,
    select: { id: true, title: true },
  });

  for (const [indice, jogo] of jogos.entries()) {
    const item = modelo[indice];
    const dados = {
      status: item.status,
      minutesPlayed: item.minutos,
      rating: item.nota,
    };

    await prisma.libraryEntry.upsert({
      where: { userId_gameId: { userId: usuario.id, gameId: jogo.id } },
      create: { userId: usuario.id, gameId: jogo.id, ...dados },
      update: dados,
    });

    console.log(`${item.status}: ${jogo.title}`);
  }
}

main()
  .catch((erro) => {
    console.error(erro);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
