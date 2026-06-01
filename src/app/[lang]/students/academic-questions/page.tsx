import { getDictionary } from "@/app/[lang]/dictionaries";
import AcademicQuestions from "@/components/Students/AcademicQuestions";

export default async function AcademicQuestionsPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <AcademicQuestions messages={messages} lang={lang} />;
}