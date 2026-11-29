const GRADES = {
  sol: [
    ".....##.....",
    ".#...##...#.",
    "..#......#..",
    "...######...",
    "...######...",
    "##.######.##",
    "##.######.##",
    "...######...",
    "..#......#..",
    ".#...##...#.",
    ".....##.....",
  ],
  lua: [
    "....####....",
    "..######....",
    ".#####......",
    ".####.......",
    "####........",
    "####........",
    "####........",
    ".####.......",
    ".#####...##.",
    "..#########.",
    "....#####...",
  ],
} as const;

export type NomeIcone = keyof typeof GRADES;

type Props = {
  nome: NomeIcone;
  tamanho?: number;
  className?: string;
};

// Desenha o ícone como pixels: cada "#" da grade vira um quadradinho.
export function IconePixel({ nome, tamanho = 24, className }: Props) {
  const retangulos: { x: number; y: number; largura: number }[] = [];

  GRADES[nome].forEach((linha, y) => {
    for (const trecho of linha.matchAll(/#+/g)) {
      retangulos.push({ x: trecho.index, y, largura: trecho[0].length });
    }
  });

  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 12 12"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      {retangulos.map((r) => (
        <rect
          key={`${r.y}-${r.x}`}
          x={r.x}
          y={r.y}
          width={r.largura}
          height={1}
        />
      ))}
    </svg>
  );
}
