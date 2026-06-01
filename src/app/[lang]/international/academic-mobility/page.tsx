import { getDictionary } from "@/app/[lang]/dictionaries";
import AcademicMobility from "@/components/International/AcademicMobility";

export default async function AcademicMobilityPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <AcademicMobility messages={messages} lang={lang} />;
}