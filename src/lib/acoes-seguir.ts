"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// seguir = true  -> passa a seguir
// seguir = false -> deixa de seguir
export async function definirSeguir(alvoId: string, seguir: boolean) {
  const sessao = await auth.api.getSession({ headers: await headers() });
  if (!sessao) return { ok: false as const };

  const eu = sessao.user.id;
  if (eu === alvoId) return { ok: false as const };

  const alvo = await prisma.user.findUnique({
    where: { id: alvoId },
    select: { id: true },
  });
  if (!alvo) return { ok: false as const };

  await prisma.$transaction(async (tx) => {
    const filtroDoEvento = {
      actorId: eu,
      type: "FOLLOWED" as const,
      targetUserId: alvoId,
    };

    if (seguir) {
      const { count } = await tx.follow.createMany({
        data: [{ followerId: eu, followingId: alvoId }],
        skipDuplicates: true,
      });

      // Só registra quando o follow é novo e ainda não há evento deste par
      if (count > 0) {
        const jaExiste = await tx.activity.findFirst({
          where: filtroDoEvento,
          select: { id: true },
        });
        if (!jaExiste) {
          await tx.activity.create({ data: filtroDoEvento });
        }
      }
    } else {
      await tx.follow.deleteMany({
        where: { followerId: eu, followingId: alvoId },
      });
      // Deixou de seguir: o "X seguiu Y" deixa de valer
      await tx.activity.deleteMany({ where: filtroDoEvento });
    }
  });

  // Atualiza as contagens na tela atual.
  revalidatePath("/", "layout");
  return { ok: true as const };
}
