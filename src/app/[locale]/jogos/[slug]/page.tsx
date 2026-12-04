import { Suspense } from "react";
import { DetalhesDoJogo } from "@/components/DetalhesDoJogo";
import { TransicaoPagina } from "@/components/TransicaoPagina";

// Ler o params é um dado da requisição: fica num componente dentro do <Suspense>
async function ConteudoDoJogo({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <DetalhesDoJogo slug={slug} />;
}

export default function JogoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <TransicaoPagina>
      <main className="px-4 pb-6 md:px-6">
        <Suspense
          fallback={
            <div
              aria-hidden="true"
              className="h-[420px] animate-pulse rounded-[32px] bg-cartao"
            />
          }
        >
          <ConteudoDoJogo params={params} />
        </Suspense>
      </main>
    </TransicaoPagina>
  );
}
