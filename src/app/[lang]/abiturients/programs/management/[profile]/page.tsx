import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ManagementProfile from "@/components/Abiturients/Management/ManagementProfile";
import { getManagementContent, Lang, ManagementProfileSlug, managementProfileSlugs } from "../../../../../../../data/management";

type Params = { lang: Lang; profile: string };

export function generateStaticParams() {
  return managementProfileSlugs.map((profile) => ({ profile }));
}

function isProfile(slug: string): slug is ManagementProfileSlug {
  return managementProfileSlugs.some((profile) => profile === slug);
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  if (!isProfile(params.profile)) return {};
  const content = getManagementContent(params.lang);
  const profile = content.profiles[params.profile];
  return { title: profile.title, description: profile.tagline };
}

export default function ProfilePage({ params }: { params: Params }) {
  if (!isProfile(params.profile)) notFound();
  return (
    <ManagementProfile
      lang={params.lang}
      slug={params.profile}
      data={getManagementContent(params.lang)}
    />
  );
}
