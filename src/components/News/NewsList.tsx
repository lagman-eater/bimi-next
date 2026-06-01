import Link from "next/link";
import NewsCard from "./NewsCard";
import newsData from "../../../data/news.json";

type Lang = "en" | "ru" | "kg";

type LocalizedText = {
  en: string;
  ru: string;
  kg: string;
};

interface NewsItem {
  id: string;
  title: LocalizedText;
  description?: LocalizedText;
  excerpt?: LocalizedText;
  date: string;
  imgSrc?: string;
  coverImage?: string;
  images?: string[];
}

interface NewsListProps {
  lang: Lang;
  labelBIMI: string;
  labelNews: string;
  more: string;
  limit?: number;
  withHero?: boolean;
  showViewAll?: boolean;
  viewAllLabel?: string;
}

const typedNewsData = newsData as NewsItem[];

const viewAllFallback = {
  ru: "Посмотреть все новости",
  en: "View all news",
  kg: "Бардык жаңылыктарды көрүү",
};

function getNewsCover(item: NewsItem) {
  return (
    item.coverImage || item.imgSrc || item.images?.[0] || "/images/car4.png"
  );
}

function getNewsExcerpt(item: NewsItem, lang: Lang) {
  return item.excerpt?.[lang] || item.description?.[lang] || "";
}

export default function NewsList({
  lang,
  labelBIMI,
  labelNews,
  more,
  limit,
  withHero = true,
  showViewAll = false,
  viewAllLabel,
}: NewsListProps) {
  const sortedNews = [...typedNewsData].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const visibleNews =
    typeof limit === "number" ? sortedNews.slice(0, limit) : sortedNews;

  return (
    <section className="bg-gradient-to-b from-primary/5 via-background to-background">
      {withHero && (
        <section className="relative overflow-hidden px-4 py-16 md:py-24">
          <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

          <div className="container relative mx-auto">
            <div className="mx-auto max-w-4xl text-center">
              <p className="mb-5 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
                {labelBIMI}
              </p>

              <h1 className="text-4xl font-extrabold tracking-tight text-foreground md:text-6xl">
                {labelNews}
              </h1>
            </div>
          </div>
        </section>
      )}

      <section className={withHero ? "px-4 pb-20" : "px-4 py-16 md:py-20"}>
        <div className="container mx-auto">
          {!withHero && (
            <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="mb-4 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
                  {labelBIMI}
                </p>

                <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
                  {labelNews}
                </h2>
              </div>

              {showViewAll && (
                <Link
                  href={`/${lang}/news`}
                  className="group inline-flex w-fit items-center justify-center gap-2 rounded-2xl bg-[#304C9C] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#263f86] hover:shadow-lg hover:shadow-[#304C9C]/25"
                >
                  {viewAllLabel || viewAllFallback[lang]}
                  <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                    →
                  </span>
                </Link>
              )}
            </div>
          )}

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visibleNews.map((item) => (
              <NewsCard
                key={item.id}
                id={item.id}
                title={item.title[lang]}
                description={getNewsExcerpt(item, lang)}
                date={item.date}
                imgSrc={getNewsCover(item)}
                lang={lang}
                labelBIMI={labelBIMI}
                more={more}
              />
            ))}
          </div>

          {withHero && showViewAll && (
            <div className="mt-10 flex justify-center">
              <Link
                href={`/${lang}/news`}
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-[#304C9C] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#263f86] hover:shadow-lg hover:shadow-[#304C9C]/25"
              >
                {viewAllLabel || viewAllFallback[lang]}
                <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            </div>
          )}
        </div>
      </section>
    </section>
  );
}
