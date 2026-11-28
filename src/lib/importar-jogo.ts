import { consultarIgdb } from "./igdb";
import { prisma } from "./prisma";

interface ItemComNome {
  id: number;
  name: string;
}

interface EmpresaEnvolvida {
  developer?: boolean;
  publisher?: boolean;
  company: ItemComNome;
}

export interface JogoIgdbCompleto {
  id: number;
  name: string;
  slug: string;
  summary?: string;
  url?: string;
  updated_at?: number;
  first_release_date?: number;
  cover?: { image_id: string };
  genres?: ItemComNome[];
  platforms?: ItemComNome[];
  involved_companies?: EmpresaEnvolvida[];
  aggregated_rating?: number;
  aggregated_rating_count?: number;
  total_rating?: number;
  total_rating_count?: number;
}

export interface TempoParaZerarIgdb {
  game_id: number;
  hastily?: number;
  normally?: number;
  completely?: number;
  count?: number;
}

const CAMPOS_DO_JOGO = `name, slug, summary, url, updated_at, first_release_date,
  cover.image_id, genres.name, platforms.name,
  aggregated_rating, aggregated_rating_count,
  total_rating, total_rating_count,
  involved_companies.developer, involved_companies.publisher,
  involved_companies.company.name`;

// Uma página de jogos com id maior que "aposId", em ordem de id
export function buscarPaginaDeJogos(
  filtro: string,
  aposId: number,
  limite = 500,
): Promise<JogoIgdbCompleto[]> {
  return consultarIgdb<JogoIgdbCompleto[]>(
    "games",
    `fields ${CAMPOS_DO_JOGO};
     where id > ${aposId} & ${filtro};
     sort id asc;
     limit ${limite};`,
  );
}

// Tempos para zerar de vários jogos de uma vez
export async function buscarTempos(
  ids: number[],
): Promise<Map<number, TempoParaZerarIgdb>> {
  if (ids.length === 0) {
    return new Map();
  }

  const lista = await consultarIgdb<TempoParaZerarIgdb[]>(
    "game_time_to_beats",
    `fields game_id, hastily, normally, completely, count;
     where game_id = (${ids.join(",")});
     limit 500;`,
  );

  return new Map(lista.map((tempo) => [tempo.game_id, tempo]));
}

// Grava (ou atualiza) um jogo e tudo que se liga a ele, em uma transação
export async function salvarJogo(
  jogo: JogoIgdbCompleto,
  tempo?: TempoParaZerarIgdb,
) {
  const generos = jogo.genres ?? [];
  const plataformas = jogo.platforms ?? [];

  // Agrupa empresas repetidas (a mesma pode ser dev e publisher)
  const empresas = new Map<
    number,
    { nome: string; developer: boolean; publisher: boolean }
  >();
  for (const item of jogo.involved_companies ?? []) {
    const atual = empresas.get(item.company.id) ?? {
      nome: item.company.name,
      developer: false,
      publisher: false,
    };
    atual.developer = atual.developer || (item.developer ?? false);
    atual.publisher = atual.publisher || (item.publisher ?? false);
    empresas.set(item.company.id, atual);
  }

  const dados = {
    title: jogo.name,
    slug: jogo.slug,
    summary: jogo.summary ?? null,
    igdbUrl: jogo.url ?? null,
    igdbUpdatedAt: jogo.updated_at ? new Date(jogo.updated_at * 1000) : null,
    releasedAt: jogo.first_release_date
      ? new Date(jogo.first_release_date * 1000)
      : null,
    coverImageId: jogo.cover?.image_id ?? null,
    criticRating: jogo.aggregated_rating ?? null,
    criticRatingCount: jogo.aggregated_rating_count ?? null,
    totalRating: jogo.total_rating ?? null,
    totalRatingCount: jogo.total_rating_count ?? null,
    timeToBeatHastily: tempo?.hastily ?? null,
    timeToBeatNormally: tempo?.normally ?? null,
    timeToBeatCompletely: tempo?.completely ?? null,
    timeToBeatCount: tempo?.count ?? null,
    syncedAt: new Date(),
  };

  return prisma.$transaction(async (tx) => {
    for (const genero of generos) {
      await tx.genre.upsert({
        where: { id: genero.id },
        update: { name: genero.name },
        create: { id: genero.id, name: genero.name },
      });
    }

    for (const plataforma of plataformas) {
      await tx.platform.upsert({
        where: { id: plataforma.id },
        update: { name: plataforma.name },
        create: { id: plataforma.id, name: plataforma.name },
      });
    }

    const salvo = await tx.game.upsert({
      where: { igdbId: jogo.id },
      create: {
        igdbId: jogo.id,
        ...dados,
        genres: { connect: generos.map((g) => ({ id: g.id })) },
        platforms: { connect: plataformas.map((p) => ({ id: p.id })) },
      },
      update: {
        ...dados,
        genres: { set: generos.map((g) => ({ id: g.id })) },
        platforms: { set: plataformas.map((p) => ({ id: p.id })) },
      },
    });

    await tx.gameCompany.deleteMany({ where: { gameId: salvo.id } });

    for (const [companyId, empresa] of empresas) {
      await tx.company.upsert({
        where: { id: companyId },
        update: { name: empresa.nome },
        create: { id: companyId, name: empresa.nome },
      });
    }

    await tx.gameCompany.createMany({
      data: [...empresas].map(([companyId, empresa]) => ({
        gameId: salvo.id,
        companyId,
        developer: empresa.developer,
        publisher: empresa.publisher,
      })),
    });

    return salvo;
  });
}

// Importa UM jogo qualquer pelo id do IGDB (usado depois, sob demanda)
export async function importarJogo(igdbId: number) {
  if (!Number.isInteger(igdbId)) {
    throw new Error("igdbId precisa ser um número inteiro");
  }

  const [jogo] = await consultarIgdb<JogoIgdbCompleto[]>(
    "games",
    `fields ${CAMPOS_DO_JOGO}; where id = ${igdbId};`,
  );

  if (!jogo) {
    throw new Error(`Jogo ${igdbId} não encontrado no IGDB`);
  }

  const tempos = await buscarTempos([igdbId]);
  return salvarJogo(jogo, tempos.get(igdbId));
}
// Jogos relevantes alterados no IGDB depois de "desdeSegundos" (Unix)
export function buscarPaginaDeAtualizados(
  filtro: string,
  desdeSegundos: number,
  aposId: number,
  limite = 500,
): Promise<JogoIgdbCompleto[]> {
  return consultarIgdb<JogoIgdbCompleto[]>(
    "games",
    `fields ${CAMPOS_DO_JOGO};
     where id > ${aposId} & updated_at > ${desdeSegundos} & ${filtro};
     sort id asc;
     limit ${limite};`,
  );
}
