import { getDictionary } from "@/app/[lang]/dictionaries";
import QualityAssurancePolicy from "@/components/Institute/QualityAssurancePolicy";

export default async function QualityAssurancePolicyPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <QualityAssurancePolicy messages={messages} lang={lang} />;
}