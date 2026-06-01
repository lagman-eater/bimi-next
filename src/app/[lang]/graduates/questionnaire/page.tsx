import { getDictionary } from "@/app/[lang]/dictionaries";
import GraduatesQuestionnaire from "@/components/Graduates/GraduatesQuestionnaire";

export default async function GraduatesQuestionnairePage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <GraduatesQuestionnaire messages={messages} lang={lang} />;
}