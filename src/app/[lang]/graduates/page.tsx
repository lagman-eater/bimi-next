import { getDictionary } from "@/app/[lang]/dictionaries";
import Graduates from "@/components/Graduates/Graduates";

export default async function GraduatesPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <Graduates messages={messages} lang={lang} />;
}