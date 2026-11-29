"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

const itens = [
  {
    href: "/",
    chave: "inicio",
    icone: (
      <path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
    ),
  },
  {
    href: "/jogos",
    chave: "jogos",
    icone: (
      <>
        <rect x="2" y="7" width="20" height="11" rx="5" />
        <path d="M7 10v5M4.5 12.5h5" />
        <circle cx="16" cy="11.5" r="1" />
        <circle cx="18.5" cy="14" r="1" />
      </>
    ),
  },
  {
    href: "/biblioteca",
    chave: "biblioteca",
    icone: <path d="M5 4h14v17l-7-4-7 4z" />,
  },
  {
    href: "/perfil",
    chave: "perfil",
    icone: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
      </>
    ),
  },
];

export function BarraNavegacao() {
  const t = useTranslations("Navegacao");
  const caminho = usePathname();

  return (
    <nav
      aria-label={t("principal")}
      className="fixed right-5 bottom-4 left-5 flex h-16 items-center justify-between rounded-full border border-borda bg-cartao/90 px-2 shadow-[0_12px_32px_rgba(0,0,0,0.55),0_0_24px_rgba(139,92,246,0.25)] backdrop-blur md:top-5 md:right-auto md:bottom-5 md:h-auto md:w-[84px] md:flex-col md:justify-start md:gap-2.5 md:rounded-[32px] md:px-0 md:py-4"
    >
      {itens.map((item) => {
        const ativo =
          item.href === "/" ? caminho === "/" : caminho.startsWith(item.href);

        const icone = (
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {item.icone}
          </svg>
        );

        if (ativo) {
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current="page"
              className="flex h-12 items-center gap-1.5 rounded-full bg-primaria px-4 text-sm font-semibold text-white shadow-[0_0_16px_rgba(139,92,246,0.6)] md:h-[60px] md:w-16 md:flex-col md:justify-center md:gap-0.5 md:rounded-[20px] md:px-0 md:text-[11px]"
            >
              {icone}
              {t(item.chave)}
            </Link>
          );
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-label={t(item.chave)}
            className="flex size-12 items-center justify-center rounded-full text-texto-suave md:h-[60px] md:w-16 md:flex-col md:gap-0.5 md:rounded-[20px] md:text-[11px] md:font-semibold"
          >
            {icone}
            <span className="hidden md:block">{t(item.chave)}</span>
          </Link>
        );
      })}
    </nav>
  );
}
