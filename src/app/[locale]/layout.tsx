import type { Metadata } from "next";
import { Inter, Pixelify_Sans, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Cabecalho } from "@/components/Cabecalho";
import { BarraNavegacao } from "@/components/BarraNavegacao";
import { SincronizarPreferencias } from "@/components/SincronizarPreferencias";
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const pixelifySans = Pixelify_Sans({
  subsets: ["latin"],
  variable: "--font-pixelify",
});

// Roda antes da página aparecer: aplica o tema salvo (ou o do sistema)
// para o site não piscar no tema errado.
const scriptTema = `(function(){try{var t=localStorage.getItem("tema");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})()`;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata");
  return {
    title: t("titulo"),
    description: t("descricao"),
  };
}

export default async function LocaleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${spaceGrotesk.variable} ${pixelifySans.variable}`}
      suppressHydrationWarning
    >
      <body className="pb-24 md:pb-0 md:pl-28">
        <Script
          id="script-tema"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: scriptTema }}
        />
        <NextIntlClientProvider>
          <SincronizarPreferencias />
          <Cabecalho />
          {children}
          <BarraNavegacao />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
