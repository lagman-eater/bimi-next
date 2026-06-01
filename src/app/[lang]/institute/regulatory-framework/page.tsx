import { getDictionary } from "@/app/[lang]/dictionaries";
import RegulatoryFramework from "@/components/Institute/RegulatoryFramework";

export default async function RegulatoryFrameworkPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <RegulatoryFramework messages={messages} lang={lang} />;
}