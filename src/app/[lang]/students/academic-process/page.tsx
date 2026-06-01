import { getDictionary } from "@/app/[lang]/dictionaries";
import AcademicProcess from "@/components/Students/AcademicProcess/AcademicProcess";

export default async function AcademicProcessPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <AcademicProcess messages={messages} lang={lang} />;
}