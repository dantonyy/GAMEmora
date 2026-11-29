"use client";

import { useLocale, useTranslations } from "next-intl";
import { authClient } from "@/lib/auth-client";

export function BotaoDiscord() {
  const t = useTranslations("Social");
  const locale = useLocale();

  function entrar() {
    authClient.signIn.social({
      provider: "discord",
      callbackURL: `/${locale}`,
      errorCallbackURL: `/${locale}/entrar`,
    });
  }

  return (
    <button
      type="button"
      onClick={entrar}
      className="h-12 w-full rounded-full border border-borda bg-cartao font-semibold text-texto"
    >
      {t("discord")}
    </button>
  );
}
