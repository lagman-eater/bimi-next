import { getDictionary } from "@/app/[lang]/dictionaries";
import StudentLifePractices from "@/components/StudentLife/StudentLifePractices";

export default async function StudentLifePracticesPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <StudentLifePractices messages={messages} lang={lang} />;
}