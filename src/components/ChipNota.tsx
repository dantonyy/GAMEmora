import { getFormatter } from "next-intl/server";
import { IconePixel } from "./IconePixel";

// "nota" vem na escala interna de 0 a 100. Há duas leituras dela:
// - nota do IGDB (padrão): o selo mostra de 0 a 10, então 94 vira "9,4";
// - nota de uma pessoa (estrelas): cada estrela vale 20, então 90 vira "4,5".
export async function ChipNota({
  nota,
  estrelas = false,
}: {
  nota: number;
  estrelas?: boolean;
}) {
  const formato = await getFormatter();

  const texto = estrelas
    ? formato.number(nota / 20, { maximumFractionDigits: 1 })
    : formato.number(nota / 10, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      });

  return (
    <span className="caixa-pixel inline-flex items-center gap-1 bg-amarelo px-2 py-0.5 font-display text-base text-tinta">
      <IconePixel nome="estrela" tamanho={14} />
      {texto}
    </span>
  );
}
