import { getDictionary } from "@/app/[lang]/dictionaries";
import StudentLifeStudy from "@/components/StudentLife/StudentLifeStudy";

export default async function StudentLifeStudyPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <StudentLifeStudy messages={messages} lang={lang} />;
}