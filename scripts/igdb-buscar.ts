import "dotenv/config";
import { buscarJogos, urlDaCapa } from "../src/lib/igdb";

async function main() {
  const termo = process.argv[2] ?? "Hades";
  const jogos = await buscarJogos(termo);

  for (const jogo of jogos) {
    const ano = jogo.first_release_date
      ? new Date(jogo.first_release_date * 1000).getUTCFullYear()
      : "?";
    console.log(
      `${jogo.id} | ${jogo.name} (${ano}) | avaliações: ${jogo.total_rating_count} | slug: ${jogo.slug}`,
    );
  }

  const capa = jogos[0]?.cover;
  if (capa) {
    console.log("Capa do primeiro:", urlDaCapa(capa.image_id));
  }
}

main().catch((erro) => {
  console.error(erro);
  process.exitCode = 1;
});
