import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { buscarNovosJogos } from "@/lib/jogos";
import { CartaoJogo } from "./CartaoJogo";

export async function NovosJogos() {
  const t = await getTranslations("Inicio");
  const jogos = await buscarNovosJogos(20);

  if (jogos.length === 0) return null;

  return (
    <section aria-labelledby="novos-jogos-titulo">
      <div className="flex items-baseline justify-between">
        <h2 id="novos-jogos-titulo" className="font-display text-2xl">
          {t("novosJogos")}
        </h2>
        <Link href="/jogos" className="text-sm font-bold text-primaria-clara">
          {t("verMais")}
        </Link>
      </div>

      {/* Fileira que rola para o lado; a primeira capa fica inclinada no desktop */}
      <ul className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 py-4 [scrollbar-width:thin] md:mx-0 md:px-2">
        {jogos.map((jogo, indice) => (
          <li
            key={jogo.id}
            className={`w-36 shrink-0 snap-start md:w-[196px] ${
              indice === 0 ? "md:-rotate-3" : ""
            }`}
          >
            <CartaoJogo jogo={jogo} lancamento={jogo.releasedAt} />
          </li>
        ))}
      </ul>
    </section>
  );
}
