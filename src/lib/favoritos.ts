import { prisma } from "./prisma";

// Vitrine do perfil: o slot 0 é o "jogo do momento" (destaque);
// os slots 1 a 5 são os favoritos, em ordem.
export const SLOT_DO_MOMENTO = 0;
export const PRIMEIRO_FAVORITO = 1;
export const ULTIMO_FAVORITO = 5;

// Os favoritos de uma pessoa, prontos para desenhar
export async function buscarVitrine(userId: string) {
  const linhas = await prisma.favoriteGame.findMany({
    where: { userId },
    orderBy: { slot: "asc" },
    select: {
      slot: true,
      game: {
        select: { id: true, title: true, slug: true, coverImageId: true },
      },
    },
  });

  return {
    momento:
      linhas.find((linha) => linha.slot === SLOT_DO_MOMENTO)?.game ?? null,
    favoritos: linhas
      .filter((linha) => linha.slot >= PRIMEIRO_FAVORITO)
      .map((linha) => ({ slot: linha.slot, game: linha.game })),
  };
}
