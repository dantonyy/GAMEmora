import { getTranslations } from "next-intl/server";
import { CampoBusca } from "./CampoBusca";
import { IconePixel } from "./IconePixel";
import { MenuUsuario } from "./MenuUsuario";
import { Saudacao } from "./Saudacao";
import { SeletorIdioma } from "./SeletorIdioma";
import { ToggleTema } from "./ToggleTema";

export async function Cabecalho() {
  const t = await getTranslations("Topo");

  return (
    <header className="flex flex-wrap items-center gap-x-3 gap-y-3 px-4 py-3 md:flex-nowrap md:gap-4 md:px-6 md:pt-5">
      {/* Logo: só no celular (no desktop o ícone já está na barra lateral) */}
      <div className="order-1 flex items-center gap-2 md:hidden">
        <span
          aria-hidden="true"
          className="caixa-pixel flex size-[34px] items-center justify-center bg-primaria text-sobre-primaria"
        >
          <IconePixel nome="jogos" tamanho={22} />
        </span>
        <span className="hidden font-display text-[22px] font-bold tracking-tight sm:inline">
          Memory<span className="text-primaria-clara">Card</span>
        </span>
      </div>

      {/* Controles: no celular ficam na primeira linha; no desktop, à direita */}
      <div className="order-2 ml-auto flex items-center gap-2 md:order-3">
        <SeletorIdioma />
        <ToggleTema />
        <button
          type="button"
          aria-label={t("notificacoes")}
          className="flex size-10 items-center justify-center rounded-full bg-cartao text-texto shadow-suave"
        >
          <IconePixel nome="sino" tamanho={20} />
        </button>
        <MenuUsuario />
      </div>

      <div className="order-3 w-full md:order-1 md:w-auto">
        <Saudacao />
      </div>

      <div className="order-4 w-full md:order-2 md:w-80">
        <CampoBusca />
      </div>
    </header>
  );
}
