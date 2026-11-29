import { getTranslations } from "next-intl/server";
import { FormularioEntrar } from "@/components/FormularioEntrar";

export default async function EntrarPage() {
  const t = await getTranslations("Entrar");

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-6 p-6">
      <h1 className="font-display text-3xl font-bold">{t("titulo")}</h1>
      <FormularioEntrar />
    </main>
  );
}
