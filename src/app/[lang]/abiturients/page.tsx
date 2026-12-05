import { getDictionary } from "../dictionaries";
import ApplicantsOverview from "@/components/Abiturients/ApplicantsOverview";

export default async function ApplicantsPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);
  return <ApplicantsOverview lang={lang} messages={messages} />;
}
