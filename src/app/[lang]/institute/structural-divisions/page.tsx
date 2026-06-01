import { getDictionary } from "@/app/[lang]/dictionaries";
import StructuralDivisions from "@/components/Institute/StructuralDivisions";

export default async function StructuralDivisionsPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <StructuralDivisions messages={messages} lang={lang} />;
}
