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

// Gêneros do IGDB: "chave" é o nome que aparece na URL e nas mensagens
// traduzidas; "id" é o id do gênero no IGDB (e no nosso banco).
export const GENEROS = [
  { chave: "aventura", id: 31 },
  { chave: "arcade", id: 33 },
  { chave: "cartas", id: 35 },
  { chave: "corrida", id: 10 },
  { chave: "esporte", id: 14 },
  { chave: "estrategia", id: 15 },
  { chave: "hackslash", id: 25 },
  { chave: "indie", id: 32 },
  { chave: "luta", id: 4 },
  { chave: "moba", id: 36 },
  { chave: "musica", id: 7 },
  { chave: "pinball", id: 30 },
  { chave: "plataforma", id: 8 },
  { chave: "pointclick", id: 2 },
  { chave: "quebracabeca", id: 9 },
  { chave: "quiz", id: 26 },
  { chave: "rpg", id: 12 },
  { chave: "rts", id: 11 },
  { chave: "simulador", id: 13 },
  { chave: "tatico", id: 24 },
  { chave: "tbs", id: 16 },
  { chave: "tiro", id: 5 },
  { chave: "visualnovel", id: 34 },
] as const;
export type ChaveDeGenero = (typeof GENEROS)[number]["chave"];

// Gênero vindo da URL: o que não existe na lista é ignorado
export function lerGenero(valor?: string): ChaveDeGenero | undefined {
  return GENEROS.find((genero) => genero.chave === valor)?.chave;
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

type Filtros = {
  busca: string;
  ordem: Ordem;
  genero?: ChaveDeGenero;
  pagina: number;
};

// Catálogo paginado. Só entram jogos com capa, para a grade não ficar com buracos.
export async function buscarCatalogo({
  busca,
  ordem,
  genero,
  pagina: paginaPedida,
}: Filtros) {
  const idDoGenero = GENEROS.find((item) => item.chave === genero)?.id;

  // Cada ordem pode pedir um filtro junto (nota exige avaliações; recentes, já lançados)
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
    // "some": jogos que têm esse gênero entre os seus
    ...(idDoGenero ? { genres: { some: { id: idDoGenero } } } : {}),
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
