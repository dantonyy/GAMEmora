import { Suspense } from "react";
import { ListaDePessoas } from "@/components/ListaDePessoas";
import { TransicaoPagina } from "@/components/TransicaoPagina";

export default function SeguidoresPage({
  params,
}: {
  params: Promise<{ usuario: string }>;
}) {
  return (
    <TransicaoPagina>
      <main className="flex flex-col gap-5 px-4 pb-6 md:px-6">
        <Suspense
          fallback={
            <div
              aria-hidden="true"
              className="h-64 animate-pulse rounded-cartao bg-cartao"
            />
          }
        >
          <ListaDePessoas params={params} tipo="seguidores" />
        </Suspense>
      </main>
    </TransicaoPagina>
  );
}
