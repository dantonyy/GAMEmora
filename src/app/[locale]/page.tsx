import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { AmigosJogando } from "@/components/AmigosJogando";
import { ContinuarJogando } from "@/components/ContinuarJogando";
import { DestaqueEmAlta } from "@/components/DestaqueEmAlta";
import { NovosJogos } from "@/components/NovosJogos";
import { SuasHoras } from "@/components/SuasHoras";

function Esqueleto({ classe }: { classe: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-cartao bg-cartao ${classe}`}
    />
  );
}

export default async function Home() {
  const t = await getTranslations("Inicio");

  return (
    <main className="px-4 pb-6 md:px-6">
      <h1 className="sr-only">{t("titulo")}</h1>

      <div className="flex flex-col gap-6">
        {/* Duas colunas no desktop; no celular tudo empilha */}
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="flex min-w-0 flex-col gap-6">
            <Suspense fallback={<Esqueleto classe="h-[200px] md:h-[232px]" />}>
              <DestaqueEmAlta />
            </Suspense>

            <Suspense fallback={<Esqueleto classe="h-[260px]" />}>
              <NovosJogos />
            </Suspense>
          </div>

          <div className="flex min-w-0 flex-col gap-6">
            <Suspense fallback={<Esqueleto classe="h-[290px]" />}>
              <ContinuarJogando />
            </Suspense>

            <Suspense fallback={<Esqueleto classe="h-[200px]" />}>
              <SuasHoras />
            </Suspense>
          </div>
        </div>

        <Suspense fallback={<Esqueleto classe="h-[110px]" />}>
          <AmigosJogando />
        </Suspense>
      </div>
    </main>
  );
}
