import { ViewTransition } from "react";

// Envolve o conteúdo de uma página: ao navegar, o conteúdo antigo some e o novo entra
// (as animações estão em globals.css, classes "pagina-sai" e "pagina-entra").
// Use em cada page.tsx; em layouts não dispara, porque o layout não é recriado.
export function TransicaoPagina({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="pagina-entra" exit="pagina-sai" default="none">
      {children}
    </ViewTransition>
  );
}
