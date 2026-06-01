import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";

type Lang = "en" | "ru" | "kg";

interface NewsCardProps {
  id: string;
  title: string;
  description: string;
  date: string;
  imgSrc: string;
  lang: Lang;
  labelBIMI: string;
  more: string;
}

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

export default function NewsCard({
  id,
  title,
  description,
  date,
  imgSrc,
  lang,
  labelBIMI,
  more,
}: NewsCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-border bg-background shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-md">
      <Link href={`/${lang}/news/${id}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden bg-muted">
          <Image
            src={imgSrc}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex items-center gap-3 text-sm font-semibold text-primary">
          <span className="h-px flex-1 bg-primary/20" />
          <span>{labelBIMI}</span>
          <span className="h-px flex-1 bg-primary/20" />
        </div>

        <Link href={`/${lang}/news/${id}`}>
          <h2 className="text-xl font-extrabold leading-tight text-foreground transition-colors duration-200 group-hover:text-primary">
            {title}
          </h2>
        </Link>

        <p className="mt-4 line-clamp-4 flex-1 text-sm leading-7 text-muted-foreground">
          {description}
        </p>

        <div className="mt-6 flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            <CalendarDays className="h-4 w-4 text-primary" />
            <time dateTime={date}>{formatDate(date, lang)}</time>
          </div>

          <Link
            href={`/${lang}/news/${id}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-primary"
          >
            {more}
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
