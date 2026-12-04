import Image from "next/image";
import type { ReactNode } from "react";
import { getFormatter, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { buscarAtividadeDeQuemSegue } from "@/lib/biblioteca";
import { obterSessao } from "@/lib/sessao";
import { ChipNota } from "./ChipNota";

// Cor do avatar de quem não tem foto (classes do tema)
const CORES = ["bg-menta", "bg-destaque", "bg-amarelo"];

export async function AtividadeDeAmigos() {
  const t = await getTranslations("Inicio");
  const format = await getFormatter();
  const sessao = await obterSessao();
  const atividades = sessao
    ? await buscarAtividadeDeQuemSegue(sessao.user.id, 8)
    : [];
  // Depois da sessão (dado dinâmico), para o Cache Components aceitar o "agora"
  const agora = new Date();

  return (
    <section aria-labelledby="atividade-titulo">
      <h2 id="atividade-titulo" className="font-display text-2xl">
        {t("atividadeAmigos")}
      </h2>

      {atividades.length > 0 ? (
        <ul className="mt-3 divide-y divide-borda rounded-cartao bg-cartao shadow-suave">
          {atividades.map((item, indice) => {
            const primeiroNome = item.actor.name.split(" ")[0];

            // Tags usadas nas frases das mensagens: <n> nome em negrito (com link
            // para o perfil), <j> link do jogo.
            // A 1ª <n> da frase é quem fez a atividade; a 2ª (só em "seguiu") é
            // quem foi seguido. Sem username não existe página: fica só o texto.
            let nomesDesenhados = 0;
            const negrito = (chunks: ReactNode) => {
              const usuario =
                nomesDesenhados === 0
                  ? item.actor.username
                  : (item.target?.username ?? null);
              nomesDesenhados += 1;

              return (
                <strong className="font-bold text-texto">
                  {usuario ? (
                    <Link href={`/u/${usuario}`} className="hover:underline">
                      {chunks}
                    </Link>
                  ) : (
                    chunks
                  )}
                </strong>
              );
            };
            const linkDoJogo = (chunks: ReactNode) =>
              item.game ? (
                <Link
                  href={`/jogos/${item.game.slug}`}
                  className="font-bold text-primaria-clara"
                >
                  {chunks}
                </Link>
              ) : (
                chunks
              );

            const valores = {
              nome: primeiroNome,
              jogo: item.game?.title ?? "",
              alvo: item.target?.name.split(" ")[0] ?? "",
              n: negrito,
              j: linkDoJogo,
            };

            let frase: ReactNode;
            if (item.type === "FOLLOWED") {
              frase = t.rich("atividade.seguiu", valores);
            } else if (item.type === "RATED") {
              frase = t.rich("atividade.avaliou", valores);
            } else if (item.status) {
              frase = t.rich(`atividade.status.${item.status}`, valores);
            } else {
              frase = t.rich("atividade.atualizou", valores);
            }

            return (
              <li key={item.id} className="flex items-center gap-3 p-4">
                {item.actor.image ? (
                  <Image
                    src={item.actor.image}
                    alt=""
                    width={40}
                    height={40}
                    className="caixa-pixel size-10 shrink-0 object-cover"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className={`caixa-pixel flex size-10 shrink-0 items-center justify-center font-display text-xl text-tinta ${CORES[indice % CORES.length]}`}
                  >
                    {primeiroNome.charAt(0).toUpperCase()}
                  </span>
                )}

                <div className="min-w-0 flex-1">
                  <p className="text-sm text-texto-suave">{frase}</p>
                  <time
                    dateTime={item.createdAt.toISOString()}
                    className="text-xs text-texto-suave"
                  >
                    {format.relativeTime(item.createdAt, agora)}
                  </time>
                </div>

                {item.type === "RATED" && item.rating != null && (
                  <div className="shrink-0">
                    <ChipNota nota={item.rating} estrelas />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="mt-3 rounded-cartao bg-cartao p-5 shadow-suave">
          <p className="text-sm text-texto-suave">
            {sessao ? t("atividadeVazio") : t("atividadeEntrar")}
          </p>
        </div>
      )}
    </section>
  );
}
