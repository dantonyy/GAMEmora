import { IconePixel } from "./IconePixel";

export function ChipNota({ nota }: { nota: number }) {
  return (
    <span className="caixa-pixel inline-flex items-center gap-1 bg-amarelo px-2 py-0.5 font-display text-base text-tinta">
      <IconePixel nome="estrela" tamanho={14} />
      {Math.round(nota)}
    </span>
  );
}
