import { getDictionary } from "@/app/[lang]/dictionaries";
import AdmissionOffice from "@/components/Abiturients/AdmissionOffice";

export default async function AdmissionOfficePage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <AdmissionOffice messages={messages} lang={lang} />;
}