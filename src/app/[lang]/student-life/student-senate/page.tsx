import { getDictionary } from "@/app/[lang]/dictionaries";
import StudentLifeStudentSenate from "@/components/StudentLife/StudentLifeStudentSenate";

export default async function StudentLifeStudentSenatePage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <StudentLifeStudentSenate messages={messages} lang={lang} />;
}