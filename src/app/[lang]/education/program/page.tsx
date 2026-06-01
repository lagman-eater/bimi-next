import { getDictionary } from "@/app/[lang]/dictionaries";
import EducationProgram from "@/components/Education/EducationProgram";

export default async function EducationProgramPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <EducationProgram messages={messages} lang={lang} />;
}