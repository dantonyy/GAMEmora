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

// Grupos do menu de plataformas, na ordem em que aparecem
export const GRUPOS_DE_PLATAFORMAS = [
  "pc",
  "playstation",
  "xbox",
  "nintendo",
  "celular",
  "sega",
  "vr",
  "retro",
] as const;
export type GrupoDePlataforma = (typeof GRUPOS_DE_PLATAFORMAS)[number];

// As plataformas principais (das 168 do banco). "id" é o do IGDB.
// Dentro de cada grupo: da mais nova para a mais antiga.
export const PLATAFORMAS = [
  { chave: "pc", id: 6, grupo: "pc" },
  { chave: "mac", id: 14, grupo: "pc" },
  { chave: "linux", id: 3, grupo: "pc" },
  { chave: "web", id: 82, grupo: "pc" },

  { chave: "ps5", id: 167, grupo: "playstation" },
  { chave: "ps4", id: 48, grupo: "playstation" },
  { chave: "ps3", id: 9, grupo: "playstation" },
  { chave: "ps2", id: 8, grupo: "playstation" },
  { chave: "ps1", id: 7, grupo: "playstation" },
  { chave: "vita", id: 46, grupo: "playstation" },
  { chave: "psp", id: 38, grupo: "playstation" },

  { chave: "xboxseries", id: 169, grupo: "xbox" },
  { chave: "xboxone", id: 49, grupo: "xbox" },
  { chave: "xbox360", id: 12, grupo: "xbox" },
  { chave: "xbox", id: 11, grupo: "xbox" },

  { chave: "switch2", id: 508, grupo: "nintendo" },
  { chave: "switch", id: 130, grupo: "nintendo" },
  { chave: "wiiu", id: 41, grupo: "nintendo" },
  { chave: "wii", id: 5, grupo: "nintendo" },
  { chave: "n3ds", id: 37, grupo: "nintendo" },
  { chave: "ds", id: 20, grupo: "nintendo" },
  { chave: "gamecube", id: 21, grupo: "nintendo" },
  { chave: "n64", id: 4, grupo: "nintendo" },
  { chave: "snes", id: 19, grupo: "nintendo" },
  { chave: "nes", id: 18, grupo: "nintendo" },
  { chave: "gba", id: 24, grupo: "nintendo" },

  { chave: "ios", id: 39, grupo: "celular" },
  { chave: "android", id: 34, grupo: "celular" },

  { chave: "dreamcast", id: 23, grupo: "sega" },
  { chave: "saturn", id: 32, grupo: "sega" },
  { chave: "megadrive", id: 29, grupo: "sega" },

  { chave: "quest2", id: 386, grupo: "vr" },
  { chave: "psvr", id: 165, grupo: "vr" },
  { chave: "steamvr", id: 163, grupo: "vr" },

  { chave: "arcade", id: 52, grupo: "retro" },
  { chave: "dos", id: 13, grupo: "retro" },
  { chave: "amiga", id: 16, grupo: "retro" },
  { chave: "c64", id: 15, grupo: "retro" },
] as const;
export type ChaveDePlataforma = (typeof PLATAFORMAS)[number]["chave"];

// Plataforma vinda da URL: o que não existe na lista é ignorado
export function lerPlataforma(valor?: string): ChaveDePlataforma | undefined {
  return PLATAFORMAS.find((plataforma) => plataforma.chave === valor)?.chave;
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
  plataforma?: ChaveDePlataforma;
  pagina: number;
};

// Catálogo paginado. Só entram jogos com capa, para a grade não ficar com buracos.
export async function buscarCatalogo({
  busca,
  ordem,
  genero,
  plataforma,
  pagina: paginaPedida,
}: Filtros) {
  const idDoGenero = GENEROS.find((item) => item.chave === genero)?.id;
  const idDaPlataforma = PLATAFORMAS.find(
    (item) => item.chave === plataforma,
  )?.id;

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
    // "some": jogos que têm esse gênero (ou plataforma) entre os seus
    ...(idDoGenero ? { genres: { some: { id: idDoGenero } } } : {}),
    ...(idDaPlataforma ? { platforms: { some: { id: idDaPlataforma } } } : {}),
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
