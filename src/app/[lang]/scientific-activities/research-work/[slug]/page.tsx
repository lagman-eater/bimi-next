import { getDictionary } from "@/app/[lang]/dictionaries";
import newsData from "../../../../../../data/news.json";
import NewsDetail from "@/components/News/NewsDetail";

type Lang = "en" | "ru" | "kg";

type LocalizedText = {
  en: string;
  ru: string;
  kg: string;
};

type LocalizedParagraphs = {
  en: string[];
  ru: string[];
  kg: string[];
};

interface NewsItem {
  id: string;
  title: LocalizedText;
  description?: LocalizedText;
  excerpt?: LocalizedText;
  content?: LocalizedParagraphs;
  date: string;
  imgSrc?: string;
  coverImage?: string;
  images?: string[];
}

interface NewsDetailPageProps {
  params: { lang: Lang; slug: string };
}

const typedNewsData = newsData as NewsItem[];

export async function generateStaticParams() {
  return typedNewsData.flatMap((item) => [
    { lang: "en", slug: item.id },
    { lang: "ru", slug: item.id },
    { lang: "kg", slug: item.id },
  ]);
}

export default async function ResearchWorkDetailPage({ params }: NewsDetailPageProps) {
  const { lang, slug } = params;
  const messages = await getDictionary(lang);

  const newsItem = typedNewsData.find((item) => item.id === slug);

  if (!newsItem) return null;

  return (
    <NewsDetail
      newsItem={newsItem}
      lang={lang}
      labelNews={messages.Header.HeaderList.List1.Item5}
      labelBIMI={messages.Header.HeaderList.List1.Item4}
    />
  );
}
