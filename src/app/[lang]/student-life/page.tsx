import { getDictionary } from "@/app/[lang]/dictionaries";
import StudentLife from "@/components/StudentLife/StudentLife";

export default async function StudentLifePage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <StudentLife messages={messages} lang={lang} />;
}