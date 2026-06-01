import { getDictionary } from "@/app/[lang]/dictionaries";
import ScientificActivitiesPublications from "@/components/ScientificActivities/ScientificActivitiesPublications";

export default async function ScientificActivitiesPublicationsPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <ScientificActivitiesPublications messages={messages} lang={lang} />;
}