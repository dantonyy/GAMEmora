import { Suspense } from "react";
import { CabecalhoDoPerfil } from "@/components/CabecalhoDoPerfil";
import { TransicaoPagina } from "@/components/TransicaoPagina";

export default function PerfilPublicoPage({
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
              className="h-40 animate-pulse rounded-cartao bg-cartao"
            />
          }
        >
          <CabecalhoDoPerfil params={params} />
        </Suspense>
      </main>
    </TransicaoPagina>
  );
}
