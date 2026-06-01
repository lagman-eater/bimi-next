import { getDictionary } from "@/app/[lang]/dictionaries";
import Schedule from "@/components/Students/Schedule";

export default async function SchedulePage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <Schedule messages={messages} />;
}
