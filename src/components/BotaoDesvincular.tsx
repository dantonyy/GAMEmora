"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { desvincularDiscord, desvincularSteam } from "@/lib/acoes-conexoes";

export function BotaoDesvincular({
  provedor,
}: {
  provedor: "steam" | "discord";
}) {
  const t = useTranslations("Conexoes");
  const router = useRouter();
  const [confirmando, setConfirmando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [pendente, iniciar] = useTransition();

  function desvincular() {
    setErro(null);
    iniciar(async () => {
      const resultado =
        provedor === "steam"
          ? await desvincularSteam()
          : await desvincularDiscord();

      if (resultado.ok) {
        router.refresh();
        return;
      }

      setConfirmando(false);
      setErro(
        resultado.erro === "ultimo" ? t("erroUltimo") : t("erroDesvincular"),
      );
    });
  }

  return (
    <div className="flex flex-col gap-2">
      {confirmando ? (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold">{t("certeza")}</span>
          <button
            type="button"
            onClick={desvincular}
            disabled={pendente}
            className="h-10 rounded-full bg-destaque px-4 text-sm font-semibold text-tinta disabled:opacity-60"
          >
            {t("confirmar")}
          </button>
          <button
            type="button"
            onClick={() => setConfirmando(false)}
            disabled={pendente}
            className="h-10 rounded-full bg-cartao-2 px-4 text-sm font-semibold text-texto disabled:opacity-60"
          >
            {t("cancelar")}
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setConfirmando(true)}
          className="h-10 w-fit rounded-full bg-cartao-2 px-4 text-sm font-semibold text-destaque"
        >
          {t("desvincular")}
        </button>
      )}

      {erro && (
        <p role="alert" className="text-sm font-semibold text-destaque">
          {erro}
        </p>
      )}
    </div>
  );
}
