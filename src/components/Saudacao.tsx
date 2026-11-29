"use client";

import { useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { authClient } from "@/lib/auth-client";

type Periodo = "manha" | "tarde" | "noite";

function inscrever() {
  // a hora não "avisa" quando muda; lemos uma vez ao carregar
  return () => {};
}

function periodoAtual(): Periodo {
  const hora = new Date().getHours();
  if (hora < 12) return "manha";
  if (hora < 18) return "tarde";
  return "noite";
}

export function Saudacao() {
  const t = useTranslations("Topo");
  const { data: sessao } = authClient.useSession();

  // No servidor devolve null (saudação genérica); no navegador, o período real
  const periodo = useSyncExternalStore(inscrever, periodoAtual, () => null);

  const saudacao = t(`saudacao.${periodo ?? "generica"}`);
  const primeiroNome = sessao?.user.name.split(" ")[0];

  return (
    <div>
      <p className="font-display text-[26px] leading-tight font-bold">
        {primeiroNome ? `${saudacao}, ${primeiroNome}` : saudacao}
      </p>
      <p className="text-sm font-medium text-texto-suave">{t("pergunta")}</p>
    </div>
  );
}
