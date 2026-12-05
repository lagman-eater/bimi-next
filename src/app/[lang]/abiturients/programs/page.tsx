import { getDictionary } from "../../dictionaries";
import ProgramsCatalog from "@/components/Abiturients/ProgramsCatalog";

export default async function ApplicantsProgramsPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return (
    <div className="px-4 py-10 sm:px-6 lg:py-16">
      <ProgramsCatalog lang={lang} data={messages.Abiturients.Rebuild.Programs} />
    </div>
  );
}
