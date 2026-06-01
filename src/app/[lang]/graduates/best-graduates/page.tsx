import { getDictionary } from "@/app/[lang]/dictionaries";
import BestGraduates from "@/components/Graduates/BestGraduates";

export default async function BestGraduatesPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <BestGraduates messages={messages} lang={lang} />;
}