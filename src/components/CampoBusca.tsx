"use client";

import { useTranslations } from "next-intl";
import { IconePixel } from "./IconePixel";

export function CampoBusca() {
  const t = useTranslations("Topo");

  return (
    <form
      role="search"
      // Vira busca de verdade quando a página Jogos existir
      onSubmit={(evento) => evento.preventDefault()}
      className="relative"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-texto-suave"
      >
        <IconePixel nome="busca" tamanho={22} />
      </span>
      <input
        type="search"
        name="q"
        aria-label={t("busca")}
        placeholder={t("busca")}
        className="h-12 w-full rounded-full bg-cartao pr-4 pl-12 text-[15px] font-medium text-texto shadow-suave outline-none placeholder:text-texto-suave focus-visible:ring-2 focus-visible:ring-primaria md:h-[46px]"
      />
    </form>
  );
}
