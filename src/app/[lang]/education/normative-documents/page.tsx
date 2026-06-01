import { getDictionary } from "@/app/[lang]/dictionaries";
import EducationNormativeDocuments from "@/components/Education/EducationNormativeDocuments";

export default async function EducationNormativeDocumentsPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <EducationNormativeDocuments messages={messages} lang={lang} />;
}