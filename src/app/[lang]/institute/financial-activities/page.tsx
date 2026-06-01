import { getDictionary } from "@/app/[lang]/dictionaries";
import FinancialActivities from "@/components/Institute/FinancialActivities";

export default async function FinancialActivitiesPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <FinancialActivities messages={messages} lang={lang} />;
}
