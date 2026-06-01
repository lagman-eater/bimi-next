import { getDictionary } from "@/app/[lang]/dictionaries";
import StudentLifeEducationalGuidance from "@/components/StudentLife/StudentLifeEducationalGuidance";

export default async function StudentLifeEducationalGuidancePage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <StudentLifeEducationalGuidance messages={messages} lang={lang} />;
}