import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export async function generateStaticParams() {
  return [{ lang: "en" }, { lang: "ru" }, { lang: "kg" }];
}

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  const { lang } = params;
  const t = await getTranslations({ locale: lang, namespace: "meta" });

  const baseUrl = "https://bimi.edu.kg";

  return {
    title: {
      default: t("title"),
      template: "%s | " + t("title"),
    },
    description: t("description"),
    keywords: t("keywords"),
    alternates: {
      canonical: `${baseUrl}/${lang}`,
      languages: {
        "en-US": `${baseUrl}/en`,
        "ru-RU": `${baseUrl}/ru`,
        "ky-KG": `${baseUrl}/kg`,
      },
    },
    openGraph: {
      type: "website",
      locale: lang === "en" ? "en_US" : lang === "ru" ? "ru_RU" : "ky_KG",
      siteName: t("title"),
      title: t("title"),
      description: t("description"),
      images: [
        {
          url: `${baseUrl}/images/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: t("title"),
        },
      ],
      url: `${baseUrl}/${lang}`,
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: [`${baseUrl}/images/og-image.jpg`],
    },
    robots: {
      index: true,
      follow: true,
    },
    icons: {
      icon: "/favicon.ico",
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: "en" | "ru" | "kg" };
}) {
  const { lang } = params;
  const supportedLangs = ["en", "ru", "kg"] as const;

  if (!supportedLangs.includes(lang)) notFound();

  let messages;
  try {
    messages = (await import(`../../../messages/${lang}/translation.json`))
      .default;
  } catch (error) {
    console.error(`Failed to load translations for lang: ${lang}`, error);
    notFound();
  }

  return (
    <>
      <Header messages={messages} />

      <main className="pt-16 lg:pt-20 header:pt-[161px]">{children}</main>

      <Footer messages={messages} />
    </>
  );
}
