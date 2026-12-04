import { Suspense } from "react";
import { getLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { prisma } from "@/lib/prisma";
import { obterSessao } from "@/lib/sessao";

// Não desenha nada: só decide para onde mandar a pessoa.
// O redirect do next-intl não interrompe a função, por isso cada um leva um return.
async function IrParaMeuPerfil() {
  const [locale, sessao] = await Promise.all([getLocale(), obterSessao()]);

  if (!sessao) {
    redirect({ href: "/entrar", locale });
    return null;
  }

  const pessoa = await prisma.user.findUnique({
    where: { id: sessao.user.id },
    select: { username: true },
  });

  // Sem nome de usuário ainda: Configurações é onde ele se define
  if (!pessoa?.username) {
    redirect({ href: "/configuracoes", locale });
    return null;
  }

  redirect({ href: `/u/${pessoa.username}`, locale });
  return null;
}

export default function PerfilPage() {
  return (
    <Suspense fallback={null}>
      <IrParaMeuPerfil />
    </Suspense>
  );
}
