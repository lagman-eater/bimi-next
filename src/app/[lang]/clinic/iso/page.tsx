import { getDictionary } from "@/app/[lang]/dictionaries";
import ClinicDocumentsPage from "@/components/Clinic/ClinicDocumentsPage";

export default async function ClinicIsoPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <ClinicDocumentsPage messages={messages} lang={lang} type="iso" />;
}
