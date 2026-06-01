import { getDictionary } from "../../dictionaries";
import BIMISection from "@/components/Institute/BIMISection";

export default async function BIMIPage({
  params,
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const dict = await getDictionary(params.lang);
  return (
    <div>
      <BIMISection messages={dict} lang={params.lang}/>
    </div>
  );
}
