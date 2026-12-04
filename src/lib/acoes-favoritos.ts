"use server";

import { revalidatePath } from "next/cache";
import {
  PRIMEIRO_FAVORITO,
  SLOT_DO_MOMENTO,
  ULTIMO_FAVORITO,
} from "./favoritos";
import { prisma } from "./prisma";
import { obterSessao } from "./sessao";

export type ResultadoFavorito =
  | { ok: true }
  | {
      ok: false;
      erro: "login" | "invalido" | "fora-da-biblioteca" | "repetido";
    };

// Põe um jogo num slot da vitrine (0 = jogo do momento, 1 a 5 = favoritos).
// gameId null limpa o slot.
export async function definirFavorito(
  slot: number,
  gameId: number | null,
): Promise<ResultadoFavorito> {
  const sessao = await obterSessao();
  if (!sessao) return { ok: false, erro: "login" };

  const slotValido =
    Number.isInteger(slot) &&
    slot >= SLOT_DO_MOMENTO &&
    slot <= ULTIMO_FAVORITO;
  const jogoValido = gameId === null || Number.isInteger(gameId);
  if (!slotValido || !jogoValido) return { ok: false, erro: "invalido" };

  const userId = sessao.user.id;

  if (gameId === null) {
    await prisma.favoriteGame.deleteMany({ where: { userId, slot } });
  } else {
    // Só dá para destacar um jogo que está na biblioteca da pessoa
    const naBiblioteca = await prisma.libraryEntry.findUnique({
      where: { userId_gameId: { userId, gameId } },
      select: { id: true },
    });
    if (!naBiblioteca) return { ok: false, erro: "fora-da-biblioteca" };

    // Na lista de 5 o mesmo jogo não entra duas vezes
    // (o "jogo do momento" pode repetir um da lista, de propósito)
    if (slot >= PRIMEIRO_FAVORITO) {
      const repetido = await prisma.favoriteGame.findFirst({
        where: {
          userId,
          gameId,
          slot: { gte: PRIMEIRO_FAVORITO, not: slot },
        },
        select: { id: true },
      });
      if (repetido) return { ok: false, erro: "repetido" };
    }

    await prisma.favoriteGame.upsert({
      where: { userId_slot: { userId, slot } },
      create: { userId, slot, gameId },
      update: { gameId },
    });
  }

  revalidatePath("/", "layout");
  return { ok: true };
}
