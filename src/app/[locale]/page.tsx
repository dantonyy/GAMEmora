import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { DestaqueEmAlta } from "@/components/DestaqueEmAlta";

function EsqueletoDestaque() {
  return (
    <div
      aria-hidden="true"
      className="h-[200px] animate-pulse rounded-[32px] bg-cartao md:h-[232px]"
    />
  );
}

export default async function Home() {
  const t = await getTranslations("Inicio");

  return (
    <main className="px-4 pb-6 md:px-6">
      <h1 className="sr-only">{t("titulo")}</h1>

      <Suspense fallback={<EsqueletoDestaque />}>
        <DestaqueEmAlta />
      </Suspense>
    </main>
  );
}
