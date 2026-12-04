import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  AVALIACOES_MINIMAS,
  buscarCatalogo,
  lerBusca,
  lerOrdem,
  lerPagina,
  ORDEM_PADRAO,
  ORDENS,
  type Ordem,
} from "@/lib/catalogo";
import { BuscaDoCatalogo } from "./BuscaDoCatalogo";
import { CartaoJogo } from "./CartaoJogo";
import { SeletorOrdem } from "./SeletorOrdem";

const classeBotao =
  "flex h-10 items-center rounded-full px-5 text-sm font-semibold";

// Monta o endereço mantendo a busca, a ordem e a página escolhidas
function montarUrl(busca: string, ordem: Ordem, pagina: number) {
  const parametros = new URLSearchParams();
  if (busca) parametros.set("q", busca);
  if (ordem !== ORDEM_PADRAO) parametros.set("ordem", ordem);
  if (pagina > 1) parametros.set("pagina", String(pagina));

  const texto = parametros.toString();
  return texto ? `/jogos?${texto}` : "/jogos";
}

export async function ListaDeJogos({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; pagina?: string; ordem?: string }>;
}) {
  const t = await getTranslations("Catalogo");

  const { q, pagina: paginaDaUrl, ordem: ordemDaUrl } = await searchParams;
  const busca = lerBusca(q);
  const ordem = lerOrdem(ordemDaUrl);
  const { jogos, total, pagina, totalPaginas } = await buscarCatalogo(
    busca,
    ordem,
    lerPagina(paginaDaUrl),
  );

  const opcoesDeOrdem = ORDENS.map((valor) => ({
    valor,
    rotulo: t(`ordem.${valor}`),
  }));

  return (
    <div className="flex flex-col gap-5">
      {/* key: ao limpar a busca, o campo é refeito com o texto novo */}
      <BuscaDoCatalogo
        key={busca}
        busca={busca}
        ordem={ordem !== ORDEM_PADRAO ? ordem : undefined}
      />

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-texto-suave">
            {t("resultados", { total })}
          </p>
          {ordem === "nota" && (
            <p className="mt-1 text-xs text-texto-suave">
              {t("notaAviso", { minimo: AVALIACOES_MINIMAS })}
            </p>
          )}
        </div>

        <SeletorOrdem
          atual={ordem}
          padrao={ORDEM_PADRAO}
          rota="/jogos"
          mantidos={{ q: busca || undefined }}
          rotulo={t("ordenar")}
          opcoes={opcoesDeOrdem}
        />
      </div>

      {jogos.length === 0 ? (
        <div className="rounded-cartao bg-cartao p-5 shadow-suave">
          <p className="text-sm text-texto-suave">
            {busca ? t("vazioBusca", { busca }) : t("vazio")}
          </p>
          {busca && (
            <Link
              href={montarUrl("", ordem, 1)}
              className="mt-3 inline-flex h-10 items-center rounded-full bg-primaria px-5 text-sm font-bold text-sobre-primaria"
            >
              {t("limpar")}
            </Link>
          )}
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {jogos.map((jogo) => (
            <li key={jogo.id}>
              <CartaoJogo jogo={jogo} />
            </li>
          ))}
        </ul>
      )}

      {totalPaginas > 1 && (
        <nav
          aria-label={t("paginacao")}
          className="flex items-center justify-between gap-3"
        >
          {pagina > 1 ? (
            <Link
              href={montarUrl(busca, ordem, pagina - 1)}
              className={`${classeBotao} bg-cartao text-texto shadow-suave`}
            >
              {t("anterior")}
            </Link>
          ) : (
            <span
              className={`${classeBotao} bg-cartao text-texto-suave opacity-50`}
            >
              {t("anterior")}
            </span>
          )}

          <span className="text-sm font-semibold text-texto-suave">
            {t("pagina", { atual: pagina, total: totalPaginas })}
          </span>

          {pagina < totalPaginas ? (
            <Link
              href={montarUrl(busca, ordem, pagina + 1)}
              className={`${classeBotao} bg-primaria text-sobre-primaria`}
            >
              {t("proxima")}
            </Link>
          ) : (
            <span
              className={`${classeBotao} bg-cartao text-texto-suave opacity-50`}
            >
              {t("proxima")}
            </span>
          )}
        </nav>
      )}
    </div>
  );
}
