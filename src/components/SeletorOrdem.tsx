"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";

export function SeletorOrdem({
  atual,
  padrao,
  status,
  opcoes,
}: {
  atual: string;
  padrao: string;
  status?: string;
  opcoes: { valor: string; rotulo: string }[];
}) {
  const t = useTranslations("Biblioteca");
  const router = useRouter();

  function trocar(nova: string) {
    const parametros = new URLSearchParams();
    if (status) parametros.set("status", status);
    if (nova !== padrao) parametros.set("ordem", nova);

    const texto = parametros.toString();
    router.replace(texto ? `/biblioteca?${texto}` : "/biblioteca");
  }

  return (
    <label className="flex items-center gap-2">
      <span className="text-sm font-semibold text-texto-suave">
        {t("ordenar")}
      </span>
      <select
        value={atual}
        onChange={(evento) => trocar(evento.target.value)}
        className="h-10 rounded-full bg-cartao px-3 text-sm font-semibold text-texto shadow-suave"
      >
        {opcoes.map((opcao) => (
          <option key={opcao.valor} value={opcao.valor}>
            {opcao.rotulo}
          </option>
        ))}
      </select>
    </label>
  );
}
