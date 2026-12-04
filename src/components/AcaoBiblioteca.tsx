import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { prisma } from "@/lib/prisma";
import { obterSessao } from "@/lib/sessao";
import { NotaEmEstrelas } from "./NotaEmEstrelas";
import { SeletorStatus } from "./SeletorStatus";

export async function AcaoBiblioteca({ gameId }: { gameId: number }) {
  const t = await getTranslations("Jogo");
  const sessao = await obterSessao();

  if (!sessao) {
    return (
      <p className="text-sm text-texto-suave">
        {t("entrarParaAdicionar")}{" "}
        <Link
          href="/entrar"
          className="font-semibold text-primaria-clara underline"
        >
          {t("entrar")}
        </Link>
      </p>
    );
  }

  const entrada = await prisma.libraryEntry.findUnique({
    where: { userId_gameId: { userId: sessao.user.id, gameId } },
    select: { status: true, rating: true },
  });

  return (
    <div className="flex flex-col gap-5">
      <SeletorStatus gameId={gameId} statusInicial={entrada?.status ?? null} />

      {/* A nota só aparece depois que o jogo tem um status */}
      {entrada && (
        <NotaEmEstrelas gameId={gameId} notaInicial={entrada.rating} />
      )}
    </div>
  );
}
