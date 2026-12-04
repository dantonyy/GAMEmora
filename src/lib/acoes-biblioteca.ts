"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "./prisma";
import { obterSessao } from "./sessao";

// Lista fechada: o servidor só aceita estes valores, venha o que vier do navegador
const STATUS_VALIDOS = [
  "WANT_TO_PLAY",
  "PLAYING",
  "PAUSED",
  "COMPLETED",
  "DROPPED",
  "SHELVED",
] as const;

export type StatusBiblioteca = (typeof STATUS_VALIDOS)[number];

export type ResultadoStatus =
  | { ok: true; status: StatusBiblioteca }
  | { ok: false; erro: "login" | "invalido" };

export async function definirStatus(
  gameId: number,
  status: string,
): Promise<ResultadoStatus> {
  const sessao = await obterSessao();
  if (!sessao) return { ok: false, erro: "login" };

  const novo = STATUS_VALIDOS.find((valido) => valido === status);
  if (!novo || !Number.isInteger(gameId)) {
    return { ok: false, erro: "invalido" };
  }

  const jogo = await prisma.game.findUnique({
    where: { id: gameId },
    select: { id: true },
  });
  if (!jogo) return { ok: false, erro: "invalido" };

  const userId = sessao.user.id;
  const agora = new Date();

  await prisma.$transaction(async (tx) => {
    const atual = await tx.libraryEntry.findUnique({
      where: { userId_gameId: { userId, gameId } },
    });

    // Clicou no status que já estava: nada a fazer
    if (atual?.status === novo) return;

    if (!atual) {
      await tx.libraryEntry.create({
        data: {
          userId,
          gameId,
          status: novo,
          statusChangedAt: agora,
          startedAt: novo === "PLAYING" ? agora : null,
          finishedAt: novo === "COMPLETED" ? agora : null,
          timesCompleted: novo === "COMPLETED" ? 1 : 0,
        },
      });
    } else {
      await tx.libraryEntry.update({
        where: { id: atual.id },
        data: {
          status: novo,
          statusChangedAt: agora,
          startedAt: novo === "PLAYING" && !atual.startedAt ? agora : undefined,
          finishedAt: novo === "COMPLETED" ? agora : undefined,
          timesCompleted:
            novo === "COMPLETED" && atual.timesCompleted === 0 ? 1 : undefined,
        },
      });
    }

    await tx.activity.create({
      data: {
        actorId: userId,
        type: atual ? "STATUS_CHANGED" : "LIBRARY_ADDED",
        gameId,
        status: novo,
      },
    });
  });

  // Descarta as cópias guardadas no navegador (Biblioteca, Início...) para mostrarem o novo status
  revalidatePath("/", "layout");

  return { ok: true, status: novo };
}

export type ResultadoNota =
  | { ok: true; nota: number | null }
  | { ok: false; erro: "login" | "invalido" | "sem-entrada" };

// A nota é guardada de 0 a 100: cada estrela vale 20 e cada meia estrela, 10.
// null limpa a nota. Só dá para avaliar um jogo que já está na biblioteca.
export async function definirNota(
  gameId: number,
  nota: number | null,
): Promise<ResultadoNota> {
  const sessao = await obterSessao();
  if (!sessao) return { ok: false, erro: "login" };

  const notaValida =
    nota === null ||
    (typeof nota === "number" &&
      Number.isInteger(nota) &&
      nota >= 10 &&
      nota <= 100 &&
      nota % 10 === 0);
  if (!notaValida || !Number.isInteger(gameId)) {
    return { ok: false, erro: "invalido" };
  }

  // updateMany diz quantas linhas mudou: zero quer dizer "não está na biblioteca"
  const { count } = await prisma.libraryEntry.updateMany({
    where: { userId: sessao.user.id, gameId },
    data: { rating: nota },
  });
  if (count === 0) return { ok: false, erro: "sem-entrada" };

  revalidatePath("/", "layout");

  return { ok: true, nota };
}
