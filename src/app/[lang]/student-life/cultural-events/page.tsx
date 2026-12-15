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
      data={messages.AuditPages["student-life/cultural-events"]}
      photos={["/pdf/student-life/Мероприятия/IMG_3275.JPG","/pdf/student-life/Мероприятия/IMG_3293.JPG","/pdf/student-life/Мероприятия/IMG_4082.JPG","/pdf/student-life/Праздники/WhatsApp Image 2026-05-04 at 00.22.09 (2).jpeg"]}
    />
  );
}
