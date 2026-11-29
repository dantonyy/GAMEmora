import { MenuUsuario } from "./MenuUsuario";
import { SeletorIdioma } from "./SeletorIdioma";
import { ToggleTema } from "./ToggleTema";

export function Cabecalho() {
  return (
    <header className="flex h-14 items-center justify-between px-4">
      <div className="font-display text-[22px] font-bold tracking-tight">
        Memory<span className="text-primaria-clara">Card</span>
      </div>

      <div className="flex items-center gap-2">
        <SeletorIdioma />
        <ToggleTema />
        <MenuUsuario />
      </div>
    </header>
  );
}
