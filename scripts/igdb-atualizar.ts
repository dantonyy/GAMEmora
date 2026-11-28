import "dotenv/config";
import { prisma } from "../src/lib/prisma";
import { atualizarJogos } from "../src/lib/sincronizar-igdb";

const argDesde = process.argv.find((a) => a.startsWith("--desde="));
const desde = argDesde ? new Date(argDesde.split("=")[1]) : undefined;

async function main() {
  const inicio = Date.now();
  const resumo = await atualizarJogos({ desde });
  const segundos = ((Date.now() - inicio) / 1000).toFixed(0);

  console.log(`Buscando alterações desde: ${resumo.desde.toISOString()}`);
  console.log(`Jogos atualizados: ${resumo.jogosAtualizados}`);
  console.log(`Tempos para zerar alterados: ${resumo.temposAlterados}`);
  console.log(`Falhas: ${resumo.falhas.length}`);
  console.log(`Duração: ${segundos} s`);
}

main()
  .catch((erro) => {
    console.error(erro);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
