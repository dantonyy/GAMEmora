"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { importarSteam } from "@/lib/acoes-conexoes";

const CHAVES_DE_ERRO = {
  "sem-steam": "importacaoSemSteam",
  privado: "importacaoPrivada",
  falha: "importacaoFalha",
} as const;

export function BotaoImportarSteam() {
  const t = useTranslations("Conexoes");
  const router = useRouter();
  const [linhas, setLinhas] = useState<string[]>([]);
  const [deuErro, setDeuErro] = useState(false);
  const [importando, iniciar] = useTransition();

  function importar() {
    setLinhas([]);
    setDeuErro(false);

    iniciar(async () => {
      const resultado = await importarSteam();

      if (!resultado.ok) {
        setDeuErro(true);
        setLinhas([t(CHAVES_DE_ERRO[resultado.erro])]);
        return;
      }

      const mensagens = [
        t("importacaoOk", {
          importados: resultado.importados,
          atualizados: resultado.atualizados,
        }),
      ];
      if (resultado.semCatalogo > 0) {
        mensagens.push(
          t("importacaoSemCatalogo", { count: resultado.semCatalogo }),
        );
      }
      setLinhas(mensagens);
      router.refresh();
    });
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={importar}
        disabled={importando}
        className="h-10 w-fit rounded-full bg-primaria px-5 text-sm font-semibold text-sobre-primaria shadow-suave disabled:opacity-60"
      >
        {importando ? t("importando") : t("importar")}
      </button>

      {linhas.length > 0 && (
        <div
          role={deuErro ? "alert" : "status"}
          className={`flex flex-col gap-1 text-sm font-semibold ${
            deuErro ? "text-destaque" : "text-texto"
          }`}
        >
          {linhas.map((linha) => (
            <p key={linha}>{linha}</p>
          ))}
        </div>
      )}
    </div>
  );
}
