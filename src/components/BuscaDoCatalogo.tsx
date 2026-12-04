"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { IconePixel } from "./IconePixel";

export function BuscaDoCatalogo({
  busca,
  mantidos,
}: {
  busca: string;
  // Ordem e filtros escolhidos, que continuam na URL ao buscar
  mantidos?: Record<string, string | undefined>;
}) {
  const t = useTranslations("Catalogo");
  const router = useRouter();
  const [texto, setTexto] = useState(busca);

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const limpo = texto.trim();

    // Buscar sempre volta para a página 1
    const parametros = new URLSearchParams();
    if (limpo) parametros.set("q", limpo);
    for (const [chave, valor] of Object.entries(mantidos ?? {})) {
      if (valor) parametros.set(chave, valor);
    }

    const consulta = parametros.toString();
    router.push(consulta ? `/jogos?${consulta}` : "/jogos");
  }

  return (
    <form
      role="search"
      onSubmit={enviar}
      className="flex flex-col gap-2 sm:flex-row"
    >
      <div className="relative flex-1">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-texto-suave"
        >
          <IconePixel nome="busca" tamanho={22} />
        </span>
        <input
          type="search"
          name="q"
          value={texto}
          onChange={(evento) => setTexto(evento.target.value)}
          aria-label={t("buscar")}
          placeholder={t("buscar")}
          className="h-12 w-full rounded-full bg-cartao pr-4 pl-12 text-[15px] font-medium text-texto shadow-suave outline-none placeholder:text-texto-suave focus-visible:ring-2 focus-visible:ring-primaria"
        />
      </div>
      <button
        type="submit"
        className="h-12 rounded-full bg-primaria px-6 text-sm font-bold text-sobre-primaria"
      >
        {t("buscarBotao")}
      </button>
    </form>
  );
}
