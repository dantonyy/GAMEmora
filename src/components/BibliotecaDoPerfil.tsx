import Image from "next/image";
import { getFormatter, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  buscarBiblioteca,
  contarPorStatus,
  lerStatus,
  type StatusDaBiblioteca,
} from "@/lib/biblioteca-lista";
import { urlCapa } from "@/lib/jogos";
import { prisma } from "@/lib/prisma";
import { PontoDeStatus } from "./SeloDeStatus";

// Ordem das abas no perfil (a Biblioteca privada usa outra ordem)
const ABAS: readonly StatusDaBiblioteca[] = [
  "PLAYING",
  "COMPLETED",
  "WANT_TO_PLAY",
  "PAUSED",
  "DROPPED",
  "SHELVED",
];

export async function BibliotecaDoPerfil({
  params,
  searchParams,
}: {
  params: Promise<{ usuario: string }>;
  searchParams: Promise<{ status?: string }>;
}) {
  const { usuario } = await params;
  const { status: statusDaUrl } = await searchParams;
  const [t, tJogo, tBiblioteca, format] = await Promise.all([
    getTranslations("PerfilPublico"),
    getTranslations("Jogo"),
    getTranslations("Biblioteca"),
    getFormatter(),
  ]);

  const dono = await prisma.user.findUnique({
    where: { username: usuario.toLowerCase() },
    select: { id: true },
  });
  // Se a pessoa não existe, o cabeçalho já mostrou o 404.
  if (!dono) return null;

  const contagem = await contarPorStatus(dono.id);
  const abas = ABAS.filter((valor) => (contagem.get(valor) ?? 0) > 0);

  if (abas.length === 0) {
    return (
      <section className="flex flex-col gap-3">
        <h2 className="font-display text-2xl font-bold">
          {t("bibliotecaTitulo")}
        </h2>
        <p className="text-sm text-texto-suave">{t("bibliotecaVazia")}</p>
      </section>
    );
  }

  const pedido = lerStatus(statusDaUrl);
  const ativa = pedido && abas.includes(pedido) ? pedido : abas[0];
  const entradas = await buscarBiblioteca(dono.id, ativa, "recentes");

  return (
    <section className="flex flex-col gap-4">
      <h2 className="font-display text-2xl font-bold">
        {t("bibliotecaTitulo")}
      </h2>

      <nav aria-label={t("abasDaBiblioteca")} className="flex flex-wrap gap-2">
        {abas.map((valor) => (
          <Link
            key={valor}
            href={`/u/${usuario}?status=${valor}`}
            aria-current={valor === ativa ? "true" : undefined}
            className={`flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold ${
              valor === ativa
                ? "bg-primaria text-sobre-primaria"
                : "bg-cartao text-texto shadow-suave"
            }`}
          >
            <PontoDeStatus status={valor} />
            {tJogo(`status.${valor}`)}
            <span className="opacity-70">{contagem.get(valor) ?? 0}</span>
          </Link>
        ))}
      </nav>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {entradas.map((entrada) => {
          const horas = Math.round((entrada.minutesPlayed / 60) * 10) / 10;
          // A nota é guardada de 0 a 100: cada estrela vale 20
          const nota =
            entrada.rating === null
              ? null
              : format.number(entrada.rating / 20, {
                  maximumFractionDigits: 1,
                });

          return (
            <li
              key={entrada.id}
              className="relative aspect-[3/4] overflow-hidden rounded-cartao bg-cartao shadow-suave"
            >
              <Link
                href={`/jogos/${entrada.game.slug}`}
                className="absolute inset-0 block"
              >
                {entrada.game.coverImageId && (
                  <Image
                    src={urlCapa(entrada.game.coverImageId)}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 196px, 144px"
                    className="object-cover"
                  />
                )}

                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-tinta/85 to-transparent p-3 pt-10 text-white">
                  <span className="block font-display text-xl leading-none">
                    {entrada.game.title}
                  </span>
                  {(horas > 0 || nota !== null) && (
                    <span className="mt-1.5 flex items-center gap-3 text-xs font-semibold text-white/80">
                      {horas > 0 && (
                        <span>{tBiblioteca("horas", { horas })}</span>
                      )}
                      {nota !== null && (
                        <span aria-label={tJogo("notaDe", { nota })}>
                          <span aria-hidden="true" className="text-amarelo">
                            ★
                          </span>{" "}
                          {nota}
                        </span>
                      )}
                    </span>
                  )}
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
