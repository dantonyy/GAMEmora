import { prisma } from "@/lib/prisma";

// Busca rápida do cabeçalho: devolve os jogos e as pessoas que combinam com o texto.
// É um endereço público (o catálogo e os perfis são públicos), mas só devolve o mínimo.
export async function GET(request: Request) {
  const consulta =
    new URL(request.url).searchParams.get("q")?.trim().slice(0, 80) ?? "";

  // Menos de 2 letras: nem consulta o banco
  if (consulta.length < 2) {
    return Response.json({ jogos: [], pessoas: [] });
  }

  // "@dantony" também vale: o @ não faz parte do nome de usuário
  const termoDaPessoa = consulta.replace(/^@/, "");

  const [jogos, pessoas] = await Promise.all([
    prisma.game.findMany({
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
    }),
    termoDaPessoa.length === 0
      ? Promise.resolve([])
      : prisma.user.findMany({
          where: {
            // Sem username não existe página de perfil para abrir
            username: { not: null },
            OR: [
              { username: { contains: termoDaPessoa, mode: "insensitive" } },
              { name: { contains: termoDaPessoa, mode: "insensitive" } },
            ],
          },
          orderBy: { username: "asc" },
          take: 4,
          select: {
            id: true,
            name: true,
            username: true,
            displayUsername: true,
            image: true,
          },
        }),
  ]);

  return Response.json({
    jogos: jogos.map((jogo) => ({
      id: jogo.id,
      title: jogo.title,
      slug: jogo.slug,
      coverImageId: jogo.coverImageId,
      ano: jogo.releasedAt ? jogo.releasedAt.getUTCFullYear() : null,
    })),
    pessoas: pessoas.map((pessoa) => ({
      id: pessoa.id,
      name: pessoa.name,
      username: pessoa.username,
      arroba: pessoa.displayUsername ?? pessoa.username,
      image: pessoa.image,
    })),
  });
}
