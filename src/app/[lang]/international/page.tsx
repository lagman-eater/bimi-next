import { getDictionary } from "@/app/[lang]/dictionaries";
import International from "@/components/International/International";

export default async function InternationalPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <International messages={messages} lang={lang} />;
}
