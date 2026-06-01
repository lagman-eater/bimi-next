import { getDictionary } from "@/app/[lang]/dictionaries";
import TrustBox from "@/components/Students/TrustBox";

export default async function TrustBoxPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return <TrustBox messages={messages} lang={lang} />;
}

// OLD VERSION

// import { getDictionary } from "@/app/[lang]/dictionaries";
// import TrustBox from "@/components/Students/TrustBox";

// export default async function TrustBoxPage({
//   params: { lang },
// }: {
//   params: { lang: "en" | "ru" | "kg" };
// }) {
//   const messages = await getDictionary(lang);

//   return <TrustBox messages={messages} />;
// }
