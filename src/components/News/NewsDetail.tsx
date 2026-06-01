import Link from "next/link";
import { ArrowLeft, CalendarDays } from "lucide-react";
import NewsImageGallery from "./NewsImageGallery";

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

type NewsDetailProps = {
  newsItem: NewsItem;
  lang: Lang;
  labelNews: string;
  labelBIMI: string;
};

const backLabels = {
  ru: "Назад к новостям",
  en: "Back to news",
  kg: "Жаңылыктарга кайтуу",
};

function formatDate(date: string, lang: Lang) {
  return new Intl.DateTimeFormat(
    lang === "ru" ? "ru-RU" : lang === "kg" ? "ky-KG" : "en-GB",
    {
      day: "2-digit",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }
  ).format(new Date(`${date}T00:00:00Z`));
}

function getNewsImages(item: NewsItem) {
  const images = item.images?.length
    ? item.images
    : [item.coverImage || item.imgSrc].filter(Boolean);

  return images as string[];
}

function getNewsParagraphs(item: NewsItem, lang: Lang) {
  if (item.content?.[lang]?.length) {
    return item.content[lang];
  }

  const fallbackText = item.description?.[lang] || item.excerpt?.[lang] || "";

  return fallbackText ? [fallbackText] : [];
}

export default function NewsDetail({
  newsItem,
  lang,
  labelNews,
  labelBIMI,
}: NewsDetailProps) {
  const title = newsItem.title[lang];
  const images = getNewsImages(newsItem);
  const paragraphs = getNewsParagraphs(newsItem, lang);

  return (
    <main className="bg-gradient-to-b from-primary/5 via-background to-background">
      <section className="relative overflow-hidden px-4 py-14 md:py-20">
        <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

        <div className="container relative mx-auto">
          <div className="mx-auto max-w-5xl">
            <Link
              href={`/${lang}/news`}
              className="mb-8 inline-flex items-center gap-2 rounded-2xl border border-primary/20 bg-background px-5 py-3 text-sm font-bold text-primary shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/5 hover:shadow-md"
            >
              <ArrowLeft className="h-4 w-4" />
              {backLabels[lang]}
            </Link>

            <p className="mb-5 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
              {labelBIMI} / {labelNews}
            </p>

            <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight text-foreground md:text-6xl">
              {title}
            </h1>

            <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
              <CalendarDays className="h-4 w-4 text-primary" />
              <time dateTime={newsItem.date}>
                {formatDate(newsItem.date, lang)}
              </time>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-10">
        <div className="container mx-auto">
          <div className="mx-auto max-w-5xl">
            <NewsImageGallery images={images} title={title} />
          </div>
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="container mx-auto">
          <article className="mx-auto max-w-4xl rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-10">
            <div className="space-y-6">
              {paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-8 text-muted-foreground md:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
