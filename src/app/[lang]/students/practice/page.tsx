import { getDictionary } from "@/app/[lang]/dictionaries";
import Practice from "@/components/Students/Practice/Practice";

export default async function PracticePage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <Practice messages={messages} lang={lang} />;
}