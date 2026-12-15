import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server"; // Add getTranslations
import type { Metadata } from "next";
import HomePageMain from "../../components/HomePageMain/HomePageMain";
import { NextPage } from "next";
import { getDictionary } from "./dictionaries";

interface PageProps {
  params: { lang: "en" | "ru" | "kg" };
}

// Homepage-specific localized metadata (overrides layout)
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = params;
  const t = await getTranslations({ locale: lang, namespace: "meta-home" });

  const baseUrl = "https://bimi.edu.kg"; // Your domain

  return {
    title: t("title"),
    description: t("description"),
    keywords: t("keywords"),
    alternates: {
      canonical: `${baseUrl}/${lang}`,
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: `${baseUrl}/${lang}`,
      images: [`${baseUrl}/images/home-page/car2.png`],
    },
    twitter: {
      title: t("title"),
      description: t("description"),
      images: [`${baseUrl}/images/home-page/car2.png`],
    },
  };
}

const Home: NextPage<PageProps> = async ({ params }) => {
  const { lang } = params;

  const supportedLangs = ["en", "ru", "kg"] as const;
  if (!supportedLangs.includes(lang)) {
    notFound();
  }

  const dict = await getDictionary(lang);
  return (
    <div>
      <HomePageMain messages={dict} lang={lang} />
    </div>
  );
};

export default Home;
