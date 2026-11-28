import "dotenv/config";
import { FILTRO_RELEVANTES } from "../src/lib/igdb-config";
import {
  buscarPaginaDeJogos,
  buscarTempos,
  salvarJogo,
} from "../src/lib/importar-jogo";
import { prisma } from "../src/lib/prisma";
import { gravarEstado, lerEstado } from "../src/lib/sync-state";

const CHAVE_ULTIMO_ID = "importacao_completa.ultimo_id";
const CHAVE_CONCLUIDA = "importacao_completa.concluida_em";
const TAMANHO_DA_PAGINA = 500;

const reiniciar = process.argv.includes("--reiniciar");
const argLimite = process.argv.find((a) => a.startsWith("--limite="));
const limite = argLimite ? Number(argLimite.split("=")[1]) : Infinity;

async function main() {
  if (reiniciar) {
    await gravarEstado(CHAVE_ULTIMO_ID, "0");
    console.log("Progresso zerado: recomeçando do início.");
  }

  let ultimoId = Number((await lerEstado(CHAVE_ULTIMO_ID)) ?? "0");
  let importados = 0;
  const falhas: number[] = [];
  const inicio = Date.now();

  console.log(`Retomando a partir do id ${ultimoId}.`);

  while (importados + falhas.length < limite) {
    const restante = limite - importados - falhas.length;
    const pagina = await buscarPaginaDeJogos(
      FILTRO_RELEVANTES,
      ultimoId,
      Math.min(TAMANHO_DA_PAGINA, restante),
    );

    if (pagina.length === 0) {
      await gravarEstado(CHAVE_CONCLUIDA, new Date().toISOString());
      console.log("Importação completa concluída.");
      break;
    }

    const tempos = await buscarTempos(pagina.map((jogo) => jogo.id));

    for (const jogo of pagina) {
      try {
        await salvarJogo(jogo, tempos.get(jogo.id));
        importados++;
      } catch (erro) {
        falhas.push(jogo.id);
        console.error(
          `Falha no jogo ${jogo.id} (${jogo.name}):`,
          erro instanceof Error ? erro.message : erro,
        );
      }
    }

    ultimoId = pagina[pagina.length - 1].id;
    await gravarEstado(CHAVE_ULTIMO_ID, String(ultimoId));

    const minutos = ((Date.now() - inicio) / 60000).toFixed(1);
    console.log(
      `Importados: ${importados} | falhas: ${falhas.length} | último id: ${ultimoId} | ${minutos} min`,
    );
  }

  if (falhas.length > 0) {
    console.log(`Ids com falha: ${falhas.join(", ")}`);
  }
}

main()
  .catch((erro) => {
    console.error(erro);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
