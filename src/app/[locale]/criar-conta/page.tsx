import { getTranslations } from "next-intl/server";
import { FormularioCriarConta } from "@/components/FormularioCriarConta";

export default async function CriarContaPage() {
  const t = await getTranslations("CriarConta");

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-6 p-6">
      <h1 className="font-display text-3xl font-bold">{t("titulo")}</h1>
      <FormularioCriarConta />
    </main>
  );
}
