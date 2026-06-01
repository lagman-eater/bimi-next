import { getDictionary } from "@/app/[lang]/dictionaries";
import PracticePrograms from "@/components/Students/Practice/PracticePrograms";

export default async function PracticeProgramsPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <PracticePrograms messages={messages} lang={lang} />;
}
