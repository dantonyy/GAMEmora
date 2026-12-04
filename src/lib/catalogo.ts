import { prisma } from "./prisma";

export const TAMANHO_DA_PAGINA = 24;

// Na ordem por nota, um jogo com poucas avaliações não vale: exige um mínimo
export const AVALIACOES_MINIMAS = 10;

export const ORDENS = [
  "populares",
  "nota",
  "recentes",
  "antigos",
  "az",
  "za",
] as const;
export type Ordem = (typeof ORDENS)[number];
export const ORDEM_PADRAO: Ordem = "populares";

// Ordem vinda da URL: qualquer coisa estranha vira a padrão
export function lerOrdem(valor?: string): Ordem {
  return ORDENS.find((ordem) => ordem === valor) ?? ORDEM_PADRAO;
}

const ORDENACAO = {
  populares: { totalRatingCount: { sort: "desc", nulls: "last" } },
  nota: { totalRating: { sort: "desc", nulls: "last" } },
  recentes: { releasedAt: { sort: "desc", nulls: "last" } },
  antigos: { releasedAt: { sort: "asc", nulls: "last" } },
  az: { title: "asc" },
  za: { title: "desc" },
} as const;

// Número da página vindo da URL: qualquer coisa estranha vira 1
export function lerPagina(valor?: string): number {
  const numero = Number.parseInt(valor ?? "", 10);
  return Number.isFinite(numero) && numero >= 1 ? numero : 1;
}

// Texto da busca vindo da URL: sem espaços nas pontas e com limite de tamanho
export function lerBusca(valor?: string): string {
  return (valor ?? "").trim().slice(0, 80);
}

// Catálogo paginado. Só entram jogos com capa, para a grade não ficar com buracos.
export async function buscarCatalogo(
  busca: string,
  ordem: Ordem,
  paginaPedida: number,
) {
  // Cada ordem pode pedir um filtro junto (veja a explicação no passo)
  const filtroDaOrdem =
    ordem === "nota"
      ? { totalRatingCount: { gte: AVALIACOES_MINIMAS } }
      : ordem === "recentes"
        ? { releasedAt: { lte: new Date() } }
        : {};

  const where = {
    coverImageId: { not: null },
    ...(busca
      ? { title: { contains: busca, mode: "insensitive" as const } }
      : {}),
    ...filtroDaOrdem,
  };

  const total = await prisma.game.count({ where });
  const totalPaginas = Math.max(1, Math.ceil(total / TAMANHO_DA_PAGINA));
  // Página além do fim (link antigo, por exemplo) cai na última
  const pagina = Math.min(paginaPedida, totalPaginas);

  const jogos = await prisma.game.findMany({
    where,
    orderBy: [
      ORDENACAO[ordem],
      { id: "asc" }, // desempate, para a ordem não mudar entre páginas
    ],
    skip: (pagina - 1) * TAMANHO_DA_PAGINA,
    take: TAMANHO_DA_PAGINA,
    select: {
      id: true,
      title: true,
      slug: true,
      coverImageId: true,
      totalRating: true,
    },
  });

  return { jogos, total, pagina, totalPaginas };
}
