// src/components/Students/AcademicProcess/AcademicProcessBreadcrumbs.tsx

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

type Lang = "en" | "ru" | "kg";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type AcademicProcessBreadcrumbsProps = {
  lang: Lang;
  items: BreadcrumbItem[];
};

const homeLabels = {
  ru: "Главная",
  en: "Home",
  kg: "Башкы бет",
};

export default function AcademicProcessBreadcrumbs({
  lang,
  items,
}: AcademicProcessBreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-8 flex justify-center lg:justify-start"
    >
      <ol className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-full border border-primary/15 bg-background/85 px-3 py-2 text-sm font-semibold text-muted-foreground shadow-sm backdrop-blur">
        <li>
          <Link
            href={`/${lang}`}
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-primary transition-colors duration-200 hover:bg-primary/5"
          >
            <Home className="h-4 w-4" />
            <span>{homeLabels[lang]}</span>
          </Link>
        </li>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={`${item.label}-${index}`} className="flex items-center">
              <ChevronRight className="h-4 w-4 text-muted-foreground/50" />

              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="rounded-full px-2.5 py-1.5 text-primary transition-colors duration-200 hover:bg-primary/5"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  className="max-w-[180px] truncate rounded-full px-2.5 py-1.5 text-foreground sm:max-w-[260px] md:max-w-[360px] lg:max-w-none lg:whitespace-normal"
                  aria-current="page"
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
