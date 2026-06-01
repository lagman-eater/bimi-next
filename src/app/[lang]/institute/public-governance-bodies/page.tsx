import { getDictionary } from "@/app/[lang]/dictionaries";
import PublicGovernanceBodies from "@/components/Institute/PublicGovernanceBodies";

export default async function PublicGovernanceBodiesPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <PublicGovernanceBodies messages={messages} lang={lang} />;
}