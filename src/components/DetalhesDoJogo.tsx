import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getFormatter, getTranslations } from "next-intl/server";
import { buscarJogoPorSlug, urlCapa } from "@/lib/jogos";
import { AcaoBiblioteca } from "./AcaoBiblioteca";
import { ChipNota } from "./ChipNota";

const classeEtiqueta =
  "rounded-full bg-cartao-2 px-3 py-1 text-sm font-semibold text-texto";

export async function DetalhesDoJogo({ slug }: { slug: string }) {
  const t = await getTranslations("Jogo");
  const format = await getFormatter();
  const jogo = await buscarJogoPorSlug(slug);

  if (!jogo) notFound();

  // UTC para o dia não voltar um para trás no horário do Brasil
  const lancamento = jogo.releasedAt
    ? format.dateTime(jogo.releasedAt, { dateStyle: "long", timeZone: "UTC" })
    : t("semData");

  const desenvolvedoras = jogo.companies
    .filter((c) => c.developer)
    .map((c) => c.company.name);
  const publicadoras = jogo.companies
    .filter((c) => c.publisher)
    .map((c) => c.company.name);

  // Tempo para zerar: vem em segundos, mostramos em horas com uma casa
  const emHoras = (segundos: number | null) =>
    segundos ? Math.round((segundos / 3600) * 10) / 10 : null;
  const tempos = [
    { chave: "ritmoRapido", horas: emHoras(jogo.timeToBeatHastily) },
    { chave: "ritmoNormal", horas: emHoras(jogo.timeToBeatNormally) },
    { chave: "ritmoCompleto", horas: emHoras(jogo.timeToBeatCompletely) },
  ].filter((tempo) => tempo.horas !== null);

  return (
    <article className="flex flex-col gap-6">
      {/* Topo: capa e informações principais */}
      <header className="flex flex-col gap-5 rounded-[32px] bg-cartao p-5 shadow-suave md:flex-row md:gap-8 md:p-7">
        {jogo.coverImageId && (
          <div className="caixa-pixel relative mx-auto h-fit shrink-0 bg-cartao-2 md:mx-0">
            <Image
              src={urlCapa(jogo.coverImageId)}
              alt=""
              width={264}
              height={374}
              priority
              className="block h-auto w-44 md:w-[240px]"
            />
          </div>
        )}

        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <h1 className="font-display text-4xl leading-none wrap-break-word md:text-6xl">
            {jogo.title}
          </h1>

          <p className="text-sm font-semibold text-texto-suave">
            {t("lancamento")}: {lancamento}
          </p>

          <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
            {jogo.totalRating != null && <ChipNota nota={jogo.totalRating} />}
            {jogo.totalRatingCount ? (
              <span className="text-texto-suave">
                {t("avaliacoes", { count: jogo.totalRatingCount })}
              </span>
            ) : null}
          </div>

          {jogo.genres.length > 0 && (
            <div className="flex flex-col gap-2">
              <h2 className="text-sm font-semibold text-texto-suave">
                {t("generos")}
              </h2>
              <ul className="flex flex-wrap gap-2">
                {jogo.genres.map((genero) => (
                  <li key={genero.id} className={classeEtiqueta}>
                    {genero.name}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {jogo.platforms.length > 0 && (
            <div className="flex flex-col gap-2">
              <h2 className="text-sm font-semibold text-texto-suave">
                {t("plataformas")}
              </h2>
              <ul className="flex flex-wrap gap-2">
                {jogo.platforms.map((plataforma) => (
                  <li key={plataforma.id} className={classeEtiqueta}>
                    {plataforma.name}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </header>

      {/* Biblioteca da pessoa: cartão próprio, em destaque. Depende de quem está logado, por isso tem o próprio Suspense */}
      <section
        aria-labelledby="biblioteca-titulo"
        className="flex flex-col gap-4 rounded-cartao bg-cartao p-5 shadow-suave"
      >
        <h2 id="biblioteca-titulo" className="font-display text-2xl">
          {t("minhaBiblioteca")}
        </h2>
        <Suspense
          fallback={
            <div className="h-10 w-full max-w-md animate-pulse rounded-full bg-cartao-2" />
          }
        >
          <AcaoBiblioteca gameId={jogo.id} />
        </Suspense>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        {/* Resumo */}
        {jogo.summary && (
          <section
            aria-labelledby="resumo-titulo"
            className="rounded-cartao bg-cartao p-5 shadow-suave"
          >
            <h2 id="resumo-titulo" className="font-display text-2xl">
              {t("sobre")}
            </h2>
            <p className="mt-3 leading-relaxed whitespace-pre-line">
              {jogo.summary}
            </p>
            <p className="mt-3 text-xs text-texto-suave">{t("resumoIngles")}</p>
          </section>
        )}

        <div className="flex flex-col gap-6">
          {/* Tempo para zerar */}
          <section
            aria-labelledby="tempo-titulo"
            className="rounded-cartao bg-cartao p-5 shadow-suave"
          >
            <h2 id="tempo-titulo" className="font-display text-2xl">
              {t("tempoParaZerar")}
            </h2>

            {tempos.length > 0 ? (
              <ul className="mt-3 grid grid-cols-3 gap-3">
                {tempos.map((tempo) => (
                  <li
                    key={tempo.chave}
                    className="flex flex-col gap-1 rounded-xl bg-cartao-2 p-3"
                  >
                    <span className="font-display text-2xl leading-none">
                      {t("horasAprox", { horas: tempo.horas ?? 0 })}
                    </span>
                    <span className="text-xs text-texto-suave">
                      {t(tempo.chave)}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-texto-suave">{t("tempoVazio")}</p>
            )}
          </section>

          {/* Quem fez */}
          {(desenvolvedoras.length > 0 || publicadoras.length > 0) && (
            <section
              aria-labelledby="empresas-titulo"
              className="rounded-cartao bg-cartao p-5 shadow-suave"
            >
              <h2 id="empresas-titulo" className="font-display text-2xl">
                {t("empresas")}
              </h2>
              <dl className="mt-3 flex flex-col gap-3 text-sm">
                {desenvolvedoras.length > 0 && (
                  <div>
                    <dt className="text-texto-suave">{t("desenvolvedora")}</dt>
                    <dd className="font-semibold">
                      {desenvolvedoras.join(", ")}
                    </dd>
                  </div>
                )}
                {publicadoras.length > 0 && (
                  <div>
                    <dt className="text-texto-suave">{t("publicadora")}</dt>
                    <dd className="font-semibold">{publicadoras.join(", ")}</dd>
                  </div>
                )}
              </dl>
            </section>
          )}
        </div>
      </div>

      {/* Fonte dos dados (o IGDB pede essa atribuição) */}
      <p className="text-xs text-texto-suave">
        {t("fonte")}{" "}
        {jogo.igdbUrl ? (
          <a
            href={jogo.igdbUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primaria-clara underline"
          >
            {t("verNoIgdb")}
          </a>
        ) : (
          "IGDB"
        )}
      </p>
    </article>
  );
}
