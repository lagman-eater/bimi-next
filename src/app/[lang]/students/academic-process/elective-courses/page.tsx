import { getDictionary } from "@/app/[lang]/dictionaries";
import ElectiveCourses from "@/components/Students/AcademicProcess/ElectiveCourses";

export default async function ElectiveCoursesPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <ElectiveCourses messages={messages} lang={lang} />;
}