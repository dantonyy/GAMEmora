import "dotenv/config";
import { prisma } from "../src/lib/prisma";

// SÓ PARA DESENVOLVIMENTO.
// Cria 3 usuários de teste (sem senha: não dá para entrar com eles), faz a pessoa
// seguir os 3, preenche a biblioteca deles com jogos reais do banco e cria o
// histórico de atividades (o que alimenta "Atividade de amigos").
// Pode rodar de novo: atualiza em vez de duplicar.
//
// Uso: pnpm exec tsx scripts/dev-amigos.ts seu_nome_de_usuario
//
// Para limpar: apague os usuários com e-mail terminando em @teste.local
// (a biblioteca, os "seguir" e as atividades deles saem junto, por causa do
// onDelete: Cascade).

const nomeUsuario = process.argv[2];

// nota: 0 a 100 em décimos (95 = 9,5); minutos: tempo jogado
// tipo: o evento que aparece no feed para o status atual
const amigos = [
  {
    username: "teste_marina",
    nome: "Marina",
    status: "COMPLETED",
    nota: 95,
    minutos: 2100,
    horasAtras: 2,
    tipo: "STATUS_CHANGED",
  },
  {
    username: "teste_rafa",
    nome: "Rafa",
    status: "DROPPED",
    nota: 60,
    minutos: 240,
    horasAtras: 5,
    tipo: "STATUS_CHANGED",
  },
  {
    username: "teste_lia",
    nome: "Lia",
    status: "PLAYING",
    nota: null,
    minutos: 90,
    horasAtras: 9,
    tipo: "LIBRARY_ADDED",
  },
] as const;

const HORA = 3600 * 1000;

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

  const idPorUsername: Record<string, string> = {};

  for (const [indice, amigo] of amigos.entries()) {
    const jogo = jogos[indice];
    const quando = new Date(Date.now() - amigo.horasAtras * HORA);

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
    idPorUsername[amigo.username] = usuario.id;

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
      statusChangedAt: quando,
    };

    await prisma.libraryEntry.upsert({
      where: { userId_gameId: { userId: usuario.id, gameId: jogo.id } },
      create: { userId: usuario.id, gameId: jogo.id, ...dados },
      update: dados,
    });

    // Atividades: apaga as antigas deste amigo de teste e recria
    await prisma.activity.deleteMany({ where: { actorId: usuario.id } });

    await prisma.activity.create({
      data: {
        actorId: usuario.id,
        type: amigo.tipo,
        gameId: jogo.id,
        status: amigo.status,
        createdAt: quando,
      },
    });

    // Quem tem nota também registra o evento "deu nota", 5 minutos depois
    if (amigo.nota !== null) {
      await prisma.activity.create({
        data: {
          actorId: usuario.id,
          type: "RATED",
          gameId: jogo.id,
          rating: amigo.nota,
          createdAt: new Date(quando.getTime() + 5 * 60 * 1000),
        },
      });
    }

    console.log(`${amigo.nome}: ${amigo.status} em ${jogo.title}`);
  }

  // O Rafa passou a seguir a Lia ontem (cria o "seguir" e o evento)
  const rafaId = idPorUsername["teste_rafa"];
  const liaId = idPorUsername["teste_lia"];

  await prisma.follow.upsert({
    where: {
      followerId_followingId: { followerId: rafaId, followingId: liaId },
    },
    create: { followerId: rafaId, followingId: liaId },
    update: {},
  });

  await prisma.activity.create({
    data: {
      actorId: rafaId,
      type: "FOLLOWED",
      targetUserId: liaId,
      createdAt: new Date(Date.now() - 26 * HORA),
    },
  });

  const total = await prisma.activity.count({
    where: { actorId: { in: Object.values(idPorUsername) } },
  });
  console.log(`Atividades dos amigos de teste: ${total}`);
}

main()
  .catch((erro) => {
    console.error(erro);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
