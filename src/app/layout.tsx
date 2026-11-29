import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Cabecalho } from "@/components/Cabecalho";
import { BarraNavegacao } from "@/components/BarraNavegacao";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Memory Card",
  description: "Rede social para quem ama jogos",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="pb-24 md:pb-0 md:pl-28">
        <Cabecalho />
        {children}
        <BarraNavegacao />
      </body>
    </html>
  );
}
