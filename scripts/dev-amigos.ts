import "dotenv/config";
import { prisma } from "../src/lib/prisma";

// SÓ PARA DESENVOLVIMENTO.
// Cria 3 usuários de teste (sem senha: não dá para entrar com eles), faz a pessoa
// seguir os 3 e preenche a biblioteca deles com jogos reais do banco.
// Pode rodar de novo: atualiza em vez de duplicar.
//
// Uso: pnpm exec tsx scripts/dev-amigos.ts seu_nome_de_usuario
//
// Para limpar: apague os usuários com e-mail terminando em @teste.local
// (a biblioteca e os "seguir" deles saem junto, por causa do onDelete: Cascade).

const nomeUsuario = process.argv[2];

// nota: 0 a 100 em décimos (95 = 9,5); minutos: tempo jogado
const amigos = [
  {
    username: "teste_marina",
    nome: "Marina",
    status: "COMPLETED",
    nota: 95,
    minutos: 2100,
    horasAtras: 2,
  },
  {
    username: "teste_rafa",
    nome: "Rafa",
    status: "DROPPED",
    nota: 60,
    minutos: 240,
    horasAtras: 5,
  },
  {
    username: "teste_lia",
    nome: "Lia",
    status: "PLAYING",
    nota: null,
    minutos: 90,
    horasAtras: 9,
  },
] as const;

async function main() {
  if (!nomeUsuario) {
    console.error(
      "Uso: pnpm exec tsx scripts/dev-amigos.ts seu_nome_de_usuario",
    );
    process.exitCode = 1;
    return;
  }

  const eu = await prisma.user.findUnique({
    where: { username: nomeUsuario.toLowerCase() },
  });
  if (!eu) {
    console.error(`Usuário "${nomeUsuario}" não encontrado.`);
    process.exitCode = 1;
    return;
  }

  // Pula os 7 primeiros para não repetir os jogos do dev-biblioteca.ts
  const jogos = await prisma.game.findMany({
    where: { coverImageId: { not: null } },
    orderBy: { totalRatingCount: { sort: "desc", nulls: "last" } },
    skip: 7,
    take: amigos.length,
    select: { id: true, title: true },
  });

  for (const [indice, amigo] of amigos.entries()) {
    const jogo = jogos[indice];

    const usuario = await prisma.user.upsert({
      where: { username: amigo.username },
      create: {
        id: `dev-${amigo.username}`,
        name: amigo.nome,
        email: `${amigo.username}@teste.local`,
        username: amigo.username,
        displayUsername: amigo.username,
      },
      update: { name: amigo.nome },
    });

    await prisma.follow.upsert({
      where: {
        followerId_followingId: { followerId: eu.id, followingId: usuario.id },
      },
      create: { followerId: eu.id, followingId: usuario.id },
      update: {},
    });

    const dados = {
      status: amigo.status,
      minutesPlayed: amigo.minutos,
      rating: amigo.nota,
      statusChangedAt: new Date(Date.now() - amigo.horasAtras * 3600 * 1000),
    };

    await prisma.libraryEntry.upsert({
      where: { userId_gameId: { userId: usuario.id, gameId: jogo.id } },
      create: { userId: usuario.id, gameId: jogo.id, ...dados },
      update: dados,
    });

    console.log(`${amigo.nome}: ${amigo.status} em ${jogo.title}`);
  }
}

main()
  .catch((erro) => {
    console.error(erro);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
