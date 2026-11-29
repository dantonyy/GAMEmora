"use client";

// Script inline que não gera o aviso do React 19:
// no servidor é um script normal (roda ao carregar a página);
// no navegador vira "text/plain", e o React não o trata como script novo.
export function ScriptInline({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
