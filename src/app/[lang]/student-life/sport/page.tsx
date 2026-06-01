import { getDictionary } from "@/app/[lang]/dictionaries";
import StudentLifeSport from "@/components/StudentLife/StudentLifeSport";

export default async function StudentLifeSportPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <StudentLifeSport messages={messages} lang={lang} />;
}