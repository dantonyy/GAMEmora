import { headers } from "next/headers";
import { connection } from "next/server";
import { auth } from "./auth";

// Quem está logado, lido no servidor.
// Só use em componentes dentro de <Suspense>: lê os cookies da requisição.
export async function obterSessao() {
  // Avisa ao Next que isto roda a cada requisição (não pré-renderiza).
  // Sem isso, o new Date() usado ao validar a sessão vira erro "Blocking Route".
  await connection();
  return auth.api.getSession({ headers: await headers() });
}
