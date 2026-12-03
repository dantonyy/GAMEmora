import { headers } from "next/headers";
import { auth } from "./auth";

// Quem está logado, lido no servidor.
// Só use em componentes dentro de <Suspense>: lê os cookies da requisição.
export async function obterSessao() {
  return auth.api.getSession({ headers: await headers() });
}
