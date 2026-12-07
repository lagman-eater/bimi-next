import { getDictionary } from "@/app/[lang]/dictionaries";
import TitleDocuments from "@/components/Institute/TitleDocuments";

export default async function TitleDocumentsPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <TitleDocuments messages={messages} lang={lang} />;
}