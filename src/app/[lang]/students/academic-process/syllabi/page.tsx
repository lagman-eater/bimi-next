import { getDictionary } from "@/app/[lang]/dictionaries";
  import SemesterDocuments from "@/components/Students/AcademicProcess/SemesterDocuments";
  
  export default async function Page({
    params: { lang },
  }: {
    params: { lang: "en" | "ru" | "kg" };
  }) {
    const messages = await getDictionary(lang);
  
    return (
      <SemesterDocuments
        messages={messages}
        lang={lang}
        kind="syllabi"
      />
    );
  }
  