import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { buscarJogoEmAlta, urlCapa } from "@/lib/jogos";
import { ChipNota } from "./ChipNota";

export async function DestaqueEmAlta() {
  const t = await getTranslations("Inicio");
  const jogo = await buscarJogoEmAlta();

  if (!jogo) return null;

  return (
    <section
      aria-labelledby="destaque-titulo"
      className="relative overflow-hidden rounded-[32px] bg-linear-to-br from-destaque to-primaria text-white"
    >
      {/* Enfeites: círculo amarelo e um pixel solto */}
      <div
        aria-hidden="true"
        className="absolute -top-16 -right-16 size-64 rounded-full bg-amarelo/90 md:size-80"
      />
      <div
        aria-hidden="true"
        className="absolute right-28 bottom-8 size-3 bg-white/70"
      />

      <div className="relative flex min-h-[200px] items-end justify-between gap-4 p-5 md:min-h-[232px] md:p-7">
        <div className="flex min-w-0 flex-col gap-3">
          <span className="caixa-pixel self-start bg-amarelo px-2.5 py-0.5 font-display text-base text-tinta">
            {t("emAlta")}
          </span>

          <h2
            id="destaque-titulo"
            className="font-display text-4xl leading-none wrap-break-word md:text-6xl"
          >
            {jogo.title}
          </h2>

          <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
            {jogo.totalRating != null && <ChipNota nota={jogo.totalRating} />}
            {jogo.totalRatingCount ? (
              <span>{t("avaliacoes", { count: jogo.totalRatingCount })}</span>
            ) : null}
          </div>

          <Link
            href={`/jogos/${jogo.slug}`}
            className="inline-flex h-10 items-center self-start rounded-full bg-white px-5 text-sm font-bold text-tinta"
          >
            {t("verJogo")}
          </Link>
        </div>

        {jogo.coverImageId && (
          <div className="caixa-pixel relative shrink-0 rotate-3 bg-cartao">
            <Image
              src={urlCapa(jogo.coverImageId)}
              alt=""
              width={132}
              height={187}
              className="block h-auto w-24 md:w-[132px]"
            />
          </div>
        )}
      </div>
    </section>
  );
}
