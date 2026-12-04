import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  AVALIACOES_MINIMAS,
  buscarCatalogo,
  GENEROS,
  GRUPOS_DE_PLATAFORMAS,
  lerBusca,
  lerGenero,
  lerOrdem,
  lerPagina,
  lerPlataforma,
  ORDEM_PADRAO,
  ORDENS,
  PLATAFORMAS,
  type ChaveDeGenero,
  type ChaveDePlataforma,
  type Ordem,
} from "@/lib/catalogo";
import { BuscaDoCatalogo } from "./BuscaDoCatalogo";
import { CartaoJogo } from "./CartaoJogo";
import { SeletorFiltro } from "./SeletorFiltro";
import { SeletorOrdem } from "./SeletorOrdem";

const classeBotao =
  "flex h-10 items-center rounded-full px-5 text-sm font-semibold";

// Monta o endereço mantendo busca, ordem, filtros e página escolhidos
function montarUrl(filtros: {
  busca: string;
  ordem: Ordem;
  genero?: ChaveDeGenero;
  plataforma?: ChaveDePlataforma;
  pagina: number;
}) {
  const parametros = new URLSearchParams();
  if (filtros.busca) parametros.set("q", filtros.busca);
  if (filtros.genero) parametros.set("genero", filtros.genero);
  if (filtros.plataforma) parametros.set("plataforma", filtros.plataforma);
  if (filtros.ordem !== ORDEM_PADRAO) parametros.set("ordem", filtros.ordem);
  if (filtros.pagina > 1) parametros.set("pagina", String(filtros.pagina));

  const texto = parametros.toString();
  return texto ? `/jogos?${texto}` : "/jogos";
}

export async function ListaDeJogos({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    pagina?: string;
    ordem?: string;
    genero?: string;
    plataforma?: string;
  }>;
}) {
  const t = await getTranslations("Catalogo");
  const idioma = await getLocale();

  const {
    q,
    pagina: paginaDaUrl,
    ordem: ordemDaUrl,
    genero: generoDaUrl,
    plataforma: plataformaDaUrl,
  } = await searchParams;
  const busca = lerBusca(q);
  const ordem = lerOrdem(ordemDaUrl);
  const genero = lerGenero(generoDaUrl);
  const plataforma = lerPlataforma(plataformaDaUrl);
  const { jogos, total, pagina, totalPaginas } = await buscarCatalogo({
    busca,
    ordem,
    genero,
    plataforma,
    pagina: lerPagina(paginaDaUrl),
  });

  const opcoesDeOrdem = ORDENS.map((valor) => ({
    valor,
    rotulo: t(`ordem.${valor}`),
  }));

  // Gêneros em ordem alfabética no idioma de quem está vendo
  const opcoesDeGenero = GENEROS.map((item) => ({
    valor: item.chave,
    rotulo: t(`generos.${item.chave}`),
  })).sort((a, b) => a.rotulo.localeCompare(b.rotulo, idioma));

  // Plataformas separadas por grupo, na ordem em que estão no código
  const gruposDePlataforma = GRUPOS_DE_PLATAFORMAS.map((grupo) => ({
    rotulo: t(`grupos.${grupo}`),
    opcoes: PLATAFORMAS.filter((item) => item.grupo === grupo).map((item) => ({
      valor: item.chave,
      rotulo: t(`plataformas.${item.chave}`),
    })),
  }));

  const temFiltro = Boolean(busca || genero || plataforma);
  // Parâmetros que a busca e os seletores precisam manter ao mudar
  const ordemNaUrl = ordem !== ORDEM_PADRAO ? ordem : undefined;

  return (
    <div className="flex flex-col gap-5">
      {/* key: ao limpar a busca, o campo é refeito com o texto novo */}
      <BuscaDoCatalogo
        key={busca}
        busca={busca}
        mantidos={{ genero, plataforma, ordem: ordemNaUrl }}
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

        <div className="flex flex-wrap items-center gap-3">
          <SeletorFiltro
            nome="genero"
            atual={genero}
            rotulo={t("genero")}
            todos={t("todosGeneros")}
            opcoes={opcoesDeGenero}
            rota="/jogos"
            mantidos={{ q: busca || undefined, plataforma, ordem: ordemNaUrl }}
          />
          <SeletorFiltro
            nome="plataforma"
            atual={plataforma}
            rotulo={t("plataforma")}
            todos={t("todasPlataformas")}
            grupos={gruposDePlataforma}
            rota="/jogos"
            mantidos={{ q: busca || undefined, genero, ordem: ordemNaUrl }}
          />
          <SeletorOrdem
            atual={ordem}
            padrao={ORDEM_PADRAO}
            rota="/jogos"
            mantidos={{ q: busca || undefined, genero, plataforma }}
            rotulo={t("ordenar")}
            opcoes={opcoesDeOrdem}
          />
        </div>
      </div>

      {jogos.length === 0 ? (
        <div className="rounded-cartao bg-cartao p-5 shadow-suave">
          <p className="text-sm text-texto-suave">
            {busca && !genero && !plataforma
              ? t("vazioBusca", { busca })
              : temFiltro
                ? t("vazioFiltro")
                : t("vazio")}
          </p>
          {temFiltro && (
            <Link
              href={montarUrl({ busca: "", ordem, pagina: 1 })}
              className="mt-3 inline-flex h-10 items-center rounded-full bg-primaria px-5 text-sm font-bold text-sobre-primaria"
            >
              {t("limparFiltros")}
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
              href={montarUrl({
                busca,
                ordem,
                genero,
                plataforma,
                pagina: pagina - 1,
              })}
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
              href={montarUrl({
                busca,
                ordem,
                genero,
                plataforma,
                pagina: pagina + 1,
              })}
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
