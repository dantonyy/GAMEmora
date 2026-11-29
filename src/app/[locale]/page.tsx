import { getTranslations } from "next-intl/server";

export default async function Home() {
  const t = await getTranslations("Inicio");

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">{t("titulo")}</h1>
      <p>{t("subtitulo")}</p>
    </main>
  );
}
