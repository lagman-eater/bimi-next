import { getDictionary } from "@/app/[lang]/dictionaries";
import EmploymentAnalysis from "@/components/Graduates/EmploymentAnalysis";

export default async function EmploymentAnalysisPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <EmploymentAnalysis messages={messages} lang={lang} />;
}