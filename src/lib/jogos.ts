import { cacheLife } from "next/cache";
import { prisma } from "./prisma";

// Monta a URL da capa no IGDB. Tamanhos: t_cover_small, t_cover_big, t_720p...
export function urlCapa(coverImageId: string, tamanho = "t_cover_big") {
  return `https://images.igdb.com/igdb/image/upload/${tamanho}/${coverImageId}.jpg`;
}

const camposDoCartao = {
  id: true,
  title: true,
  slug: true,
  coverImageId: true,
  totalRating: true,
  totalRatingCount: true,
} as const;

const maisAvaliadosPrimeiro = {
  totalRatingCount: { sort: "desc", nulls: "last" },
} as const;

// "Em alta": o jogo lançado no último ano com mais avaliações.
// Se nenhum tiver, usa o mais avaliado de todos.
export async function buscarJogoEmAlta() {
  "use cache";
  cacheLife("hours");

  const umAnoAtras = new Date();
  umAnoAtras.setFullYear(umAnoAtras.getFullYear() - 1);

  const comCapaENota = {
    coverImageId: { not: null },
    totalRating: { not: null },
  };

  const recente = await prisma.game.findFirst({
    where: {
      ...comCapaENota,
      releasedAt: { gte: umAnoAtras, lte: new Date() },
    },
    orderBy: maisAvaliadosPrimeiro,
    select: camposDoCartao,
  });
  if (recente) return recente;

  return prisma.game.findFirst({
    where: comCapaENota,
    orderBy: maisAvaliadosPrimeiro,
    select: camposDoCartao,
  });
}

// "Novos jogos": os lançamentos mais recentes que já têm capa e algumas avaliações.
// Traz também a data de lançamento, que o cartão mostra embaixo do título.
export async function buscarNovosJogos(quantidade = 6) {
  "use cache";
  cacheLife("hours");

  return prisma.game.findMany({
    where: {
      coverImageId: { not: null },
      releasedAt: { lte: new Date() },
      totalRatingCount: { gte: 5 },
    },
    orderBy: { releasedAt: "desc" },
    take: quantidade,
    select: { ...camposDoCartao, releasedAt: true },
  });
}
