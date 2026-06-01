import { getDictionary } from "@/app/[lang]/dictionaries";
import TrainingAndAssessmentProcedures from "@/components/Education/TrainingAndAssessmentProcedures";

export default async function TrainingAndAssessmentProceduresPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <TrainingAndAssessmentProcedures messages={messages} lang={lang} />;
}