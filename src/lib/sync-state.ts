import { prisma } from "./prisma";

export async function lerEstado(chave: string): Promise<string | null> {
  const registro = await prisma.syncState.findUnique({ where: { key: chave } });
  return registro?.value ?? null;
}

export async function gravarEstado(chave: string, valor: string) {
  await prisma.syncState.upsert({
    where: { key: chave },
    update: { value: valor },
    create: { key: chave, value: valor },
  });
}
