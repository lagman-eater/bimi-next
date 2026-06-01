import { getDictionary } from "@/app/[lang]/dictionaries";
import ScientificActivitiesClubs from "@/components/ScientificActivities/ScientificActivitiesClubs";

export default async function ScientificActivitiesClubsPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <ScientificActivitiesClubs messages={messages} lang={lang} />;
}