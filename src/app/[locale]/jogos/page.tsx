import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { ListaDeJogos } from "@/components/ListaDeJogos";
import { TransicaoPagina } from "@/components/TransicaoPagina";

export default async function JogosPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; pagina?: string }>;
}) {
  const t = await getTranslations("Catalogo");

  return (
    <TransicaoPagina>
      <main className="flex flex-col gap-5 px-4 pb-6 md:px-6">
        <h1 className="font-display text-3xl font-bold">{t("titulo")}</h1>
        <Suspense
          fallback={
            <div
              aria-hidden="true"
              className="h-64 animate-pulse rounded-cartao bg-cartao"
            />
          }
        >
          <ListaDeJogos searchParams={searchParams} />
        </Suspense>
      </main>
    </TransicaoPagina>
  );
}
