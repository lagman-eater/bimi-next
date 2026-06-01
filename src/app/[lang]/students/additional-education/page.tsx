import { getDictionary } from "@/app/[lang]/dictionaries";
import AdditionalEducation from "@/components/Students/AdditionalEducation";

export default async function AdditionalEducationPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <AdditionalEducation messages={messages} lang={lang} />;
}