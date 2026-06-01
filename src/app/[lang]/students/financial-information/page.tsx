import { getDictionary } from "@/app/[lang]/dictionaries";
import FinancialInformation from "@/components/Students/FinancialInformation";

export default async function FinancialInformationPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <FinancialInformation messages={messages} lang={lang} />;
}