import { getDictionary } from "@/app/[lang]/dictionaries";
import Visa from "@/components/Abiturients/Visa";

export default async function VisaPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <Visa messages={messages} lang={lang} />;
}