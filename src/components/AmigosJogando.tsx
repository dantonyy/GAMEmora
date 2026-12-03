import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { buscarAtividadeDeQuemSegue } from "@/lib/biblioteca";
import { obterSessao } from "@/lib/sessao";
import { ChipNota } from "./ChipNota";

// Cor do avatar de quem não tem foto (classes do tema)
const CORES = ["bg-menta", "bg-destaque", "bg-amarelo"];

// Status do banco -> chave da mensagem (Inicio.acao.*)
const ACAO = {
  COMPLETED: "zerou",
  DROPPED: "abandonou",
  PLAYING: "jogando",
} as const;

export async function AmigosJogando() {
  const t = await getTranslations("Inicio");
  const sessao = await obterSessao();
  const atividade = sessao
    ? await buscarAtividadeDeQuemSegue(sessao.user.id)
    : [];

  return (
    <section aria-labelledby="amigos-titulo">
      <h2 id="amigos-titulo" className="font-display text-2xl">
        {t("amigosJogando")}
      </h2>

      {atividade.length > 0 ? (
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {atividade.map((item, indice) => {
            // O filtro da consulta já exclui WANT_TO_PLAY
            const acao = ACAO[item.status as keyof typeof ACAO];
            const nome = item.user.name.split(" ")[0];

            return (
              <li
                key={item.id}
                className="flex items-center gap-3 rounded-cartao bg-cartao p-3 pr-4 shadow-suave"
              >
                {item.user.image ? (
                  <Image
                    src={item.user.image}
                    alt=""
                    width={44}
                    height={44}
                    className="caixa-pixel size-11 shrink-0 object-cover"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className={`caixa-pixel flex size-11 shrink-0 items-center justify-center font-display text-2xl text-tinta ${CORES[indice % CORES.length]}`}
                  >
                    {nome.charAt(0).toUpperCase()}
                  </span>
                )}

                <div className="min-w-0 flex-1">
                  <p className="text-sm text-texto-suave">
                    {nome} {t(`acao.${acao}`)}
                  </p>
                  <Link
                    href={`/jogos/${item.game.slug}`}
                    className="block truncate font-bold"
                  >
                    {item.game.title}
                  </Link>
                </div>

                {item.rating != null && <ChipNota nota={item.rating} />}
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="mt-3 rounded-cartao bg-cartao p-5 shadow-suave">
          <p className="text-sm text-texto-suave">
            {sessao ? t("amigosVazio") : t("amigosEntrar")}
          </p>
        </div>
      )}
    </section>
  );
}
