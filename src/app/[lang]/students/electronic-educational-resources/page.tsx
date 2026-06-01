import { getDictionary } from "@/app/[lang]/dictionaries";
import ElectronicEducationalResources from "@/components/Students/ElectronicEducationalResources";

export default async function ElectronicEducationalResourcesPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <ElectronicEducationalResources messages={messages} lang={lang} />;
}