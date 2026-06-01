import { getDictionary } from "@/app/[lang]/dictionaries";
import Structure from "@/components/Institute/Structure";

export default async function StructurePage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <Structure messages={messages} lang={lang} />;
}