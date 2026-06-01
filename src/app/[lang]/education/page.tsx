import { getDictionary } from "@/app/[lang]/dictionaries";
import Education from "@/components/Education/Education";

export default async function EducationPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <Education messages={messages} lang={lang} />;
}