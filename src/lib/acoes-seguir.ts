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

  if (seguir) {
    await prisma.follow.createMany({
      data: [{ followerId: eu, followingId: alvoId }],
      skipDuplicates: true,
    });
  } else {
    await prisma.follow.deleteMany({
      where: { followerId: eu, followingId: alvoId },
    });
  }

  // Atualiza as contagens na tela atual.
  revalidatePath("/", "layout");
  return { ok: true as const };
}
