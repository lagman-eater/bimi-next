import { getDictionary } from "@/app/[lang]/dictionaries";
import PracticeAgreements from "@/components/Students/Practice/PracticeAgreements";

export default async function PracticeAgreementsPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <PracticeAgreements messages={messages} lang={lang} />;
}