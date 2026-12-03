import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { buscarContinuarJogando } from "@/lib/biblioteca";
import { urlCapa } from "@/lib/jogos";
import { obterSessao } from "@/lib/sessao";
import { BarraProgresso } from "./BarraProgresso";
import { IconePixel } from "./IconePixel";

export async function ContinuarJogando() {
  const t = await getTranslations("Inicio");
  const sessao = await obterSessao();
  const jogos = sessao ? await buscarContinuarJogando(sessao.user.id) : [];

  return (
    <section aria-labelledby="continuar-titulo">
      <h2 id="continuar-titulo" className="font-display text-2xl">
        {t("continuarJogando")}
      </h2>

      {jogos.length > 0 ? (
        <ul className="mt-3 flex flex-col gap-3">
          {jogos.map((jogo) => (
            <li key={jogo.id}>
              <Link
                href={`/jogos/${jogo.slug}`}
                className="flex items-center gap-3 rounded-cartao bg-cartao p-2.5 pr-4 shadow-suave"
              >
                {jogo.coverImageId && (
                  <Image
                    src={urlCapa(jogo.coverImageId, "t_cover_small")}
                    alt=""
                    width={52}
                    height={52}
                    className="size-[52px] shrink-0 rounded-xl object-cover"
                  />
                )}

                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold">{jogo.title}</p>
                  {jogo.progresso != null && (
                    <div className="py-1.5">
                      <BarraProgresso
                        valor={jogo.progresso}
                        rotulo={t("progresso")}
                      />
                    </div>
                  )}
                  <p className="text-xs font-semibold text-texto-suave">
                    {t("horasJogadas", { horas: jogo.horas })}
                  </p>
                </div>

                <IconePixel
                  nome="proximo"
                  tamanho={18}
                  className="shrink-0 text-texto-suave"
                />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-3 rounded-cartao bg-cartao p-5 shadow-suave">
          <p className="text-sm text-texto-suave">
            {sessao ? t("continuarVazio") : t("continuarEntrar")}
          </p>
          <Link
            href={sessao ? "/jogos" : "/entrar"}
            className="mt-3 inline-flex h-10 items-center rounded-full bg-primaria px-5 text-sm font-bold text-sobre-primaria"
          >
            {sessao ? t("explorarJogos") : t("entrar")}
          </Link>
        </div>
      )}
    </section>
  );
}
