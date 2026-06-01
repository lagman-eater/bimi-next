import { getDictionary } from "@/app/[lang]/dictionaries";
import NewsList from "@/components/News/NewsList";

type Lang = "en" | "ru" | "kg";

interface NewsPageProps {
  params: { lang: Lang };
}

export async function generateStaticParams() {
  return ["en", "ru", "kg"].map((lang) => ({
    lang,
  }));
}

export default async function NewsPage({ params }: NewsPageProps) {
  const { lang } = params;
  const messages = await getDictionary(lang);

  return (
    <NewsList
      lang={lang}
      labelNews={messages.Header.HeaderList.List1.Item5}
      labelBIMI={messages.Header.HeaderList.List1.Item4}
      more={messages.Institute.News.ListMain.More}
    />
  );
}
