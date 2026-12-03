import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { DestaqueEmAlta } from "@/components/DestaqueEmAlta";
import { NovosJogos } from "@/components/NovosJogos";

function EsqueletoDestaque() {
  return (
    <div
      aria-hidden="true"
      className="h-[200px] animate-pulse rounded-[32px] bg-cartao md:h-[232px]"
    />
  );
}

function EsqueletoNovosJogos() {
  return (
    <div
      aria-hidden="true"
      className="h-[260px] animate-pulse rounded-cartao bg-cartao"
    />
  );
}

export default async function Home() {
  const t = await getTranslations("Inicio");

  return (
    <main className="px-4 pb-6 md:px-6">
      <h1 className="sr-only">{t("titulo")}</h1>

      <div className="flex flex-col gap-6">
        <Suspense fallback={<EsqueletoDestaque />}>
          <DestaqueEmAlta />
        </Suspense>

        <Suspense fallback={<EsqueletoNovosJogos />}>
          <NovosJogos />
        </Suspense>
      </div>
    </main>
  );
}
