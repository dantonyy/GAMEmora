import { getTranslations } from "next-intl/server";
import { FormularioPerfil } from "@/components/FormularioPerfil";

export default async function ConfiguracoesPage() {
  const t = await getTranslations("Configuracoes");

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-6 p-6">
      <h1 className="font-display text-3xl font-bold">{t("titulo")}</h1>
      <h2 className="font-display text-xl font-semibold">{t("perfil")}</h2>
      <FormularioPerfil />
    </main>
  );
}
