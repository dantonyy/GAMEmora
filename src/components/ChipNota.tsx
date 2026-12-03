import { getFormatter } from "next-intl/server";
import { IconePixel } from "./IconePixel";

// "nota" vem na escala interna de 0 a 100 (a do IGDB e a das pessoas, em décimos).
// O selo mostra de 0 a 10: 94 vira "9,4".
export async function ChipNota({ nota }: { nota: number }) {
  const formato = await getFormatter();

  return (
    <span className="caixa-pixel inline-flex items-center gap-1 bg-amarelo px-2 py-0.5 font-display text-base text-tinta">
      <IconePixel nome="estrela" tamanho={14} />
      {formato.number(nota / 10, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      })}
    </span>
  );
}
