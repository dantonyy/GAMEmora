import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { obterSessao } from "@/lib/sessao";
import { montarUrlDeLogin, urlBase } from "@/lib/steam";

export async function GET() {
  const base = urlBase();
  const sessao = await obterSessao();

  if (!sessao) {
    return NextResponse.redirect(new URL("/entrar", base));
  }

  const estado = randomBytes(16).toString("hex");
  const retorno = `${base}/api/steam/retorno?estado=${estado}`;

  const resposta = NextResponse.redirect(montarUrlDeLogin(retorno, base));
  resposta.cookies.set("steam_estado", estado, {
    httpOnly: true,
    sameSite: "lax",
    secure: base.startsWith("https"),
    maxAge: 600,
    path: "/api/steam",
  });
  return resposta;
}
