const blocos = (cor: string) =>
  `repeating-linear-gradient(90deg, ${cor} 0 6px, transparent 6px 8px)`;

export function BarraProgresso({
  valor,
  rotulo,
}: {
  valor: number;
  rotulo: string;
}) {
  return (
    <div
      role="progressbar"
      aria-label={rotulo}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={valor}
      className="h-2 overflow-hidden"
      style={{ backgroundImage: blocos("var(--borda)") }}
    >
      <div
        className="h-2"
        style={{
          width: `${valor}%`,
          backgroundImage: blocos("var(--primaria)"),
        }}
      />
    </div>
  );
}
