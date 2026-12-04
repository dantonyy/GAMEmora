import type { StatusDaBiblioteca } from "@/lib/biblioteca-lista";

// Cada status tem a sua cara. Só cores do tema, para acompanhar tema claro/escuro e temas futuros.
const ESTILOS: Record<StatusDaBiblioteca, { selo: string; ponto: string }> = {
  PLAYING: { selo: "bg-menta text-tinta ring-2 ring-white", ponto: "bg-menta" },
  PAUSED: { selo: "bg-amarelo text-tinta", ponto: "bg-amarelo" },
  WANT_TO_PLAY: {
    selo: "bg-primaria text-sobre-primaria",
    ponto: "bg-primaria",
  },
  COMPLETED: { selo: "bg-cartao text-texto", ponto: "bg-texto" },
  DROPPED: { selo: "bg-destaque text-tinta", ponto: "bg-destaque" },
  SHELVED: { selo: "bg-cartao-2 text-texto-suave", ponto: "bg-texto-suave" },
};

export function SeloDeStatus({
  status,
  rotulo,
}: {
  status: StatusDaBiblioteca;
  rotulo: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold shadow-suave ${ESTILOS[status].selo}`}
    >
      {rotulo}
    </span>
  );
}

export function PontoDeStatus({ status }: { status: StatusDaBiblioteca }) {
  return (
    <span
      aria-hidden="true"
      className={`size-2.5 shrink-0 rounded-full ring-2 ring-white/70 ${ESTILOS[status].ponto}`}
    />
  );
}
