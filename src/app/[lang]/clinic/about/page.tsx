import { getDictionary } from "@/app/[lang]/dictionaries";
import ClinicAbout from "@/components/Clinic/ClinicAbout";

export default async function ClinicAboutPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <ClinicAbout messages={messages} lang={lang} />;
}