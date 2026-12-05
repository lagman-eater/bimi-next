import { getDictionary } from "../../dictionaries";
import BIMISection from "@/components/Institute/BIMISection";

type Lang = "en" | "ru" | "kg";

export default async function UniversityAboutPage({
  params,
}: {
  params: { lang: Lang };
}) {
  const dict = await getDictionary(params.lang);

  return <BIMISection messages={dict} lang={params.lang} />;
}
