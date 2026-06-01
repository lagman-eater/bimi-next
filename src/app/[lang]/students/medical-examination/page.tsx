import { getDictionary } from "@/app/[lang]/dictionaries";
import MedicalExamination from "@/components/Students/MedicalExamination";

export default async function MedicalExaminationPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <MedicalExamination messages={messages} lang={lang} />;
}