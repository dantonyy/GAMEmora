"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

function nomeDoIdioma(codigo: string) {
  const nome =
    new Intl.DisplayNames([codigo], { type: "language" }).of(codigo) ?? codigo;
  return nome.charAt(0).toUpperCase() + nome.slice(1);
}

export function SeletorIdioma() {
  const t = useTranslations("Idioma");
  const locale = useLocale();
  const router = useRouter();
  const caminho = usePathname();

  return (
    <label>
      <span className="sr-only">{t("rotulo")}</span>
      <select
        value={locale}
        onChange={(evento) =>
          router.replace(caminho, { locale: evento.target.value })
        }
        className="h-[38px] rounded-full border border-borda bg-cartao px-3 text-sm font-semibold text-texto"
      >
        {routing.locales.map((codigo) => (
          <option key={codigo} value={codigo}>
            {nomeDoIdioma(codigo)}
          </option>
        ))}
      </select>
    </label>
  );
}
