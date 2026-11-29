export function Cabecalho() {
  return (
    <header className="flex h-14 items-center justify-between px-4">
      <div className="font-display text-[22px] font-bold tracking-tight">
        Memory<span className="text-primaria-clara">Card</span>
      </div>

      <button
        type="button"
        aria-label="Abrir menu do usuário"
        className="flex items-center gap-1.5 rounded-full border border-borda bg-cartao py-[3px] pr-2.5 pl-[3px] text-texto"
      >
        <span className="flex size-8 items-center justify-center rounded-full bg-linear-to-br from-primaria to-destaque font-display text-base font-bold text-fundo">
          D
        </span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
    </header>
  );
}
