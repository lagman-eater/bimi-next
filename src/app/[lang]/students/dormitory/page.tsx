import { getDictionary } from "@/app/[lang]/dictionaries";
import AdditionalSectionPage from "@/components/ui/AdditionalSectionPage";

export default async function Page({
  params: { lang },
}: {
  params: { lang: "ru" | "en" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return (
    <AdditionalSectionPage
      lang={lang}
      data={messages.AuditPages["students/dormitory"]}
      photos={["/images/hostel2.jpg"]}
    />
  );
}
