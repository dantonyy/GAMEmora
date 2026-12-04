import { prisma } from "@/lib/prisma";

// Busca rápida do cabeçalho: devolve os jogos que combinam com o texto.
// É um endereço público (o catálogo não é segredo), mas só devolve o mínimo.
export async function GET(request: Request) {
  const consulta =
    new URL(request.url).searchParams.get("q")?.trim().slice(0, 80) ?? "";

  // Menos de 2 letras: nem consulta o banco
  if (consulta.length < 2) {
    return Response.json({ jogos: [] });
  }

  const jogos = await prisma.game.findMany({
    where: {
      coverImageId: { not: null },
      title: { contains: consulta, mode: "insensitive" },
    },
    orderBy: [
      { totalRatingCount: { sort: "desc", nulls: "last" } },
      { id: "asc" },
    ],
    take: 6,
    select: {
      id: true,
      title: true,
      slug: true,
      coverImageId: true,
      releasedAt: true,
    },
  });

  return Response.json({
    jogos: jogos.map((jogo) => ({
      id: jogo.id,
      title: jogo.title,
      slug: jogo.slug,
      coverImageId: jogo.coverImageId,
      ano: jogo.releasedAt ? jogo.releasedAt.getUTCFullYear() : null,
    })),
  });
}
