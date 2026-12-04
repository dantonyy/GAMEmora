"use client";

import { useOptimistic, useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { definirFavorito } from "@/lib/acoes-favoritos";

type Opcao = { id: number; title: string };

export function SeletorDeFavorito({
  slot,
  atual,
  opcoes,
  rotulo,
}: {
  slot: number;
  atual: number | null;
  opcoes: Opcao[];
  rotulo: string;
}) {
  const t = useTranslations("PerfilPublico");
  const [pendente, iniciar] = useTransition();
  const [otimista, definirOtimista] = useOptimistic(atual);
  const [erro, setErro] = useState<string | null>(null);

  function aoMudar(valor: string) {
    const novo = valor === "" ? null : Number(valor);
    setErro(null);

    iniciar(async () => {
      definirOtimista(novo);
      const resultado = await definirFavorito(slot, novo);
      if (!resultado.ok) {
        setErro(
          resultado.erro === "repetido"
            ? t("favoritoRepetido")
            : t("favoritoErro"),
        );
      }
    });
  }

  return (
    <div className="flex flex-col gap-1">
      <select
        value={otimista === null ? "" : String(otimista)}
        onChange={(evento) => aoMudar(evento.target.value)}
        disabled={pendente}
        aria-label={rotulo}
        className="h-10 w-full rounded-full bg-cartao-2 px-3 text-sm font-semibold text-texto disabled:opacity-60"
      >
        <option value="">
          {otimista === null ? t("favoritoEscolher") : t("favoritoRemover")}
        </option>
        {opcoes.map((opcao) => (
          <option key={opcao.id} value={String(opcao.id)}>
            {opcao.title}
          </option>
        ))}
      </select>

      {erro && (
        <p role="alert" className="text-xs font-semibold text-destaque">
          {erro}
        </p>
      )}
    </div>
  );
}
