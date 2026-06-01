import { getDictionary } from "@/app/[lang]/dictionaries";
import PartnerUniversities from "@/components/International/PartnerUniversities";

export default async function PartnerUniversitiesPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <PartnerUniversities messages={messages} lang={lang} />;
}
