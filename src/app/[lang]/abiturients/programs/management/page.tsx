import type { Metadata } from "next";
import ManagementProgram from "@/components/Abiturients/Management/ManagementProgram";
import { getManagementContent, Lang } from "../../../../../../data/management";

export function generateMetadata({ params }: { params: { lang: Lang } }): Metadata {
  const content = getManagementContent(params.lang);
  return {
    title: content.ui.title,
    description: content.ui.summary,
  };
}

export default function ManagementPage({ params: { lang } }: { params: { lang: Lang } }) {
  return <ManagementProgram lang={lang} data={getManagementContent(lang)} />;
}
