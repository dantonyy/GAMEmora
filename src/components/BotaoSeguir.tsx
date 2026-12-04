"use client";

import { useOptimistic, useTransition } from "react";
import { useTranslations } from "next-intl";
import { definirSeguir } from "@/lib/acoes-seguir";

export function BotaoSeguir({
  alvoId,
  seguindo,
}: {
  alvoId: string;
  seguindo: boolean;
}) {
  const t = useTranslations("PerfilPublico");
  const [pendente, iniciar] = useTransition();
  const [otimista, definirOtimista] = useOptimistic(seguindo);

  function alternar() {
    const proximo = !otimista;
    iniciar(async () => {
      definirOtimista(proximo);
      await definirSeguir(alvoId, proximo);
    });
  }

  return (
    <button
      type="button"
      onClick={alternar}
      disabled={pendente}
      aria-pressed={otimista}
      title={otimista ? t("deixarDeSeguir") : undefined}
      className={
        otimista
          ? "rounded-full bg-cartao-2 px-5 py-2 font-semibold text-texto transition disabled:opacity-60"
          : "rounded-full bg-primaria px-5 py-2 font-semibold text-sobre-primaria transition disabled:opacity-60"
      }
    >
      {otimista ? t("jaSeguindo") : t("seguir")}
    </button>
  );
}
