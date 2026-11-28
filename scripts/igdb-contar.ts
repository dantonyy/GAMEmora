import "dotenv/config";
import { consultarIgdb } from "../src/lib/igdb";

const TIPOS = "game_type = (0, 4, 8, 9, 10)";

async function contar(filtro: string): Promise<number> {
  const resposta = await consultarIgdb<{ count: number }>(
    "games/count",
    `where ${filtro};`,
  );
  // pausa para respeitar o limite de 4 requisições por segundo
  await new Promise((r) => setTimeout(r, 300));
  return resposta.count;
}

async function main() {
  const filtros: [string, string][] = [
    ["Tudo no IGDB (id > 0)", "id > 0"],
    ["Só jogos de verdade (sem DLC etc.)", TIPOS],
    ["Jogos de verdade com 1+ avaliação", `${TIPOS} & total_rating_count >= 1`],
    [
      "Jogos de verdade com 3+ avaliações",
      `${TIPOS} & total_rating_count >= 3`,
    ],
    [
      "Jogos de verdade com 5+ avaliações",
      `${TIPOS} & total_rating_count >= 5`,
    ],
    [
      "Jogos de verdade com 10+ avaliações",
      `${TIPOS} & total_rating_count >= 10`,
    ],
    [
      "Jogos de verdade com 25+ avaliações",
      `${TIPOS} & total_rating_count >= 25`,
    ],
  ];

  for (const [descricao, filtro] of filtros) {
    const total = await contar(filtro);
    console.log(`${descricao}: ${total.toLocaleString("pt-BR")}`);
  }
}

main().catch((erro) => {
  console.error(erro);
  process.exitCode = 1;
});
