import { getDictionary } from "@/app/[lang]/dictionaries";
import ExpectedResults from "@/components/Education/ExpectedResults";

export default async function ExpectedResultsPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <ExpectedResults messages={messages} lang={lang} />;
}