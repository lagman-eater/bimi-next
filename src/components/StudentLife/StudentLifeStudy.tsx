"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Images,
  PlayCircle,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type StudentLifeStudyProps = {
  messages: any;
  lang: Lang;
};

type GalleryCategory =
  | "All"
  | "Classes"
  | "Laboratories"
  | "Library"
  | "Events";

type GalleryImage = {
  category: Exclude<GalleryCategory, "All">;
  src: string;
};

const INITIAL_ALL_LIMIT = 12;
const INITIAL_CATEGORY_LIMIT = 9;

const infoCards = [
  {
    key: "AcademicProcess",
    icon: BookOpen,
  },
  {
    key: "Schedule",
    icon: CalendarDays,
  },
  {
    key: "AcademicSupport",
    icon: GraduationCap,
  },
] as const;

const galleryImages: GalleryImage[] = [
  // Занятия
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/IMG_0688 6-118.JPG",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/IMG_0688 6-131.JPG",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/IMG_0688 6-262.JPG",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/IMG_0688 6-272.JPG",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/IMG_0688 6-274.JPG",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/IMG_0688 6-278.JPG",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/IMG_0688 6-279.JPG",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/IMG_1138.WEBP",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/IMG_2441.JPG",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/IMG_2461.JPG",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/IMG_2464.JPG",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/IMG_2473.JPG",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/IMG_2486.JPG",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/IMG_2497.JPG",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/IMG_2508.JPG",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/IMG_2521.JPG",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/IMG_8249.JPG",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/IMG_8262.JPG",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/IMG_8270.JPG",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/IMG_8312.JPG",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/WhatsApp Image 2025-11-18 at 15.02.56.jpeg",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/WhatsApp Image 2025-11-18 at 15.02.57 (1) (1).jpeg",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/WhatsApp Image 2025-11-18 at 15.02.58.jpeg",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/WhatsApp Image 2025-11-26 at 14.09.30.jpeg",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/WhatsApp Image 2025-12-03 at 14.14.11.jpeg",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/WhatsApp Image 2025-12-03 at 14.32.55 (1).jpeg",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/WhatsApp Image 2026-04-25 at 15.39.19.jpeg",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/WhatsApp Image 2026-04-26 at 21.31.23.jpeg",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/WhatsApp Image 2026-04-26 at 21.31.24.jpeg",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/WhatsApp Image 2026-04-26 at 21.43.54.jpeg",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/WhatsApp Image 2026-04-26 at 21.57.14 (1).jpeg",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/WhatsApp Image 2026-04-26 at 21.57.14 (3).jpeg",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/WhatsApp Image 2026-04-26 at 21.57.14 (5).jpeg",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/WhatsApp Image 2026-04-26 at 21.57.14.jpeg",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/WhatsApp Image 2026-04-29 at 11.53.16.jpeg",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/WhatsApp Image 2026-04-29 at 12.15.09.jpeg",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/Айбек.jpeg",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/группы 2.jpeg",
  },
  {
    category: "Classes",
    src: "/pdf/student-life/Занятия/Руслан.WEBP",
  },

  // Лаборатория
  {
    category: "Laboratories",
    src: "/pdf/student-life/Лаборатория/WhatsApp Image 2026-04-25 at 15.39.20.jpeg",
  },
  {
    category: "Laboratories",
    src: "/pdf/student-life/Лаборатория/_MG_0245.JPG",
  },
  {
    category: "Laboratories",
    src: "/pdf/student-life/Лаборатория/_MG_0253.JPG",
  },
  {
    category: "Laboratories",
    src: "/pdf/student-life/Лаборатория/_MG_0272.JPG",
  },
  {
    category: "Laboratories",
    src: "/pdf/student-life/Лаборатория/_MG_0290.JPG",
  },
  {
    category: "Laboratories",
    src: "/pdf/student-life/Лаборатория/_MG_0296.JPG",
  },
  {
    category: "Laboratories",
    src: "/pdf/student-life/Лаборатория/_MG_0299 (1).JPG",
  },
  {
    category: "Laboratories",
    src: "/pdf/student-life/Лаборатория/_MG_0300.JPG",
  },
  {
    category: "Laboratories",
    src: "/pdf/student-life/Лаборатория/_MG_0315.JPG",
  },
  {
    category: "Laboratories",
    src: "/pdf/student-life/Лаборатория/_MG_0319.JPG",
  },
  {
    category: "Laboratories",
    src: "/pdf/student-life/Лаборатория/_MG_0330.JPG",
  },
  {
    category: "Laboratories",
    src: "/pdf/student-life/Лаборатория/_MG_0415.JPG",
  },
  {
    category: "Laboratories",
    src: "/pdf/student-life/Лаборатория/_MG_0423.JPG",
  },
  {
    category: "Laboratories",
    src: "/pdf/student-life/Лаборатория/_MG_0430.JPG",
  },
  {
    category: "Laboratories",
    src: "/pdf/student-life/Лаборатория/_MG_0439.JPG",
  },
  {
    category: "Laboratories",
    src: "/pdf/student-life/Лаборатория/_MG_0442.JPG",
  },
  {
    category: "Laboratories",
    src: "/pdf/student-life/Лаборатория/_MG_0449.JPG",
  },
  {
    category: "Laboratories",
    src: "/pdf/student-life/Лаборатория/_MG_0456.JPG",
  },
  {
    category: "Laboratories",
    src: "/pdf/student-life/Лаборатория/_MG_0457.JPG",
  },
  {
    category: "Laboratories",
    src: "/pdf/student-life/Лаборатория/_MG_0467 (1).JPG",
  },
  {
    category: "Laboratories",
    src: "/pdf/student-life/Лаборатория/Руслан.WEBP",
  },

  // Библиотека
  {
    category: "Library",
    src: "/pdf/student-life/Библиотека/_MG_0368.JPG",
  },
  {
    category: "Library",
    src: "/pdf/student-life/Библиотека/_MG_0369.JPG",
  },
  {
    category: "Library",
    src: "/pdf/student-life/Библиотека/_MG_0371.JPG",
  },
  {
    category: "Library",
    src: "/pdf/student-life/Библиотека/_MG_0374.JPG",
  },
  {
    category: "Library",
    src: "/pdf/student-life/Библиотека/_MG_0376.JPG",
  },
  {
    category: "Library",
    src: "/pdf/student-life/Библиотека/_MG_0379.JPG",
  },
  {
    category: "Library",
    src: "/pdf/student-life/Библиотека/_MG_0380.JPG",
  },
  {
    category: "Library",
    src: "/pdf/student-life/Библиотека/_MG_0383.JPG",
  },
  {
    category: "Library",
    src: "/pdf/student-life/Библиотека/_MG_0386.JPG",
  },
  {
    category: "Library",
    src: "/pdf/student-life/Библиотека/_MG_0392.JPG",
  },
  {
    category: "Library",
    src: "/pdf/student-life/Библиотека/Студент в бибилотеке.png",
  },
  {
    category: "Library",
    src: "/pdf/student-life/Библиотека/СТУДЕНТЫ в библиотеке .png",
  },
  {
    category: "Library",
    src: "/pdf/student-life/Библиотека/Студентыы .png",
  },

  // Мероприятия
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/IMG_0688 6-15.JPG",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/IMG_0688 6-159.JPG",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/IMG_0688 6-17.JPG",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/IMG_0688 6-18.JPG",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/IMG_0688 6-239.JPG",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/IMG_0688 6-254.JPG",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/IMG_0688 6-298.JPG",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/IMG_0688 6-41.JPG",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/IMG_0688 6-74.JPG",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/IMG_1130.WEBP",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/IMG_1132.WEBP",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/IMG_1135.WEBP",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/IMG_3275.JPG",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/IMG_3293.JPG",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/IMG_3300.JPG",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/IMG_4082.JPG",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/IMG_8106.JPG",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/IMG_8283.JPG",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/IMG_8319.JPG",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/_MG_7464.jpg",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/_MG_7489.jpg",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/_MG_7532.jpg",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/_MG_7574.jpg",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/_MG_7589.jpg",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/_MG_7590.jpg",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/_MG_7604.jpg",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/_MG_7641.jpg",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/_MG_7751.jpg",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/_MG_7896.jpg",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/_MG_7942.jpg",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/_MG_7955.jpg",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/_MG_8072.jpg",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/_MG_8095.jpg",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/_MG_8100.jpg",
  },
  {
    category: "Events",
    src: "/pdf/student-life/Мероприятия/_MG_8123.jpg",
  },
];

function resolveHref(href: string, lang: Lang) {
  if (!href || href === "#") return "#";
  if (/^(https?:|mailto:|tel:)/i.test(href)) return href;
  if (href.startsWith(`/${lang}/`)) return href;
  if (href.startsWith("/")) return `/${lang}${href}`;

  return href;
}

function isExternalHref(href: string) {
  return /^(https?:|mailto:|tel:)/i.test(href);
}

function getGalleryItemClassName(index: number) {
  if (index === 0) return "lg:col-span-2 lg:row-span-2";
  if (index % 11 === 0) return "lg:col-span-2";
  if (index % 17 === 0) return "lg:row-span-2";

  return "";
}

function getFallbackText(
  lang: Lang,
  key: "showMore" | "showLess" | "shown" | "of"
) {
  const fallback = {
    ru: {
      showMore: "Показать ещё",
      showLess: "Свернуть",
      shown: "Показано",
      of: "из",
    },
    en: {
      showMore: "Show more",
      showLess: "Show less",
      shown: "Showing",
      of: "of",
    },
    kg: {
      showMore: "Дагы көрсөтүү",
      showLess: "Жыйноо",
      shown: "Көрсөтүлдү",
      of: "ичинен",
    },
  };

  return fallback[lang][key];
}

export default function StudentLifeStudy({
  messages,
  lang,
}: StudentLifeStudyProps) {
  const dict = messages.StudentLife.Study;
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>("All");
  const [isExpanded, setIsExpanded] = useState(false);

  const filteredImages = useMemo(() => {
    if (activeFilter === "All") {
      return galleryImages;
    }

    return galleryImages.filter((image) => image.category === activeFilter);
  }, [activeFilter]);

  const visibleLimit =
    activeFilter === "All" ? INITIAL_ALL_LIMIT : INITIAL_CATEGORY_LIMIT;

  const visibleImages = isExpanded
    ? filteredImages
    : filteredImages.slice(0, visibleLimit);

  const hasMoreImages = visibleImages.length < filteredImages.length;

  const filterKeys = Object.keys(dict.Gallery.Filters) as GalleryCategory[];

  return (
    <div className="bg-gradient-to-b from-primary/5 via-background to-background">
      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

        <div className="container relative mx-auto">
          <div className="mx-auto max-w-5xl text-center">
            <p className="mb-5 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
              {dict.Hero.Eyebrow}
            </p>

            <h1 className="text-4xl font-extrabold tracking-tight text-foreground md:text-6xl">
              {dict.Hero.Title}
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
              {dict.Hero.Description}
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 pb-16">
        <div className="container mx-auto">
          <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
            {infoCards.map((card) => {
              const Icon = card.icon;
              const item = dict.Cards[card.key];
              const href = resolveHref(item.Href, lang);
              const external = isExternalHref(href);

              return (
                <Link
                  key={card.key}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group rounded-[2rem] border border-border bg-background p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5 hover:shadow-md"
                >
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-7 w-7" />
                    </div>

                    {external ? (
                      <ExternalLink className="h-5 w-5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary" />
                    ) : (
                      <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary" />
                    )}
                  </div>

                  <h3 className="mb-3 text-xl font-bold tracking-tight text-foreground group-hover:text-primary">
                    {item.Title}
                  </h3>

                  <p className="mb-6 text-sm leading-7 text-muted-foreground">
                    {item.Description}
                  </p>

                  <div className="inline-flex items-center gap-2 rounded-2xl bg-[#304C9C] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 group-hover:bg-[#263f86]">
                    {dict.MoreButton}
                    {external ? (
                      <ExternalLink className="h-4 w-4" />
                    ) : (
                      <ArrowRight className="h-4 w-4" />
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16">
        <div className="container mx-auto">
          <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-4 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
                {dict.Gallery.Eyebrow}
              </p>

              <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
                {dict.Gallery.Title}
              </h2>

              <p className="mt-3 text-sm font-medium text-muted-foreground">
                {dict.Gallery.PhotosShown || getFallbackText(lang, "shown")}{" "}
                {visibleImages.length}{" "}
                {dict.Gallery.PhotosOf || getFallbackText(lang, "of")}{" "}
                {filteredImages.length}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {filterKeys.map((filterKey) => (
                <button
                  key={filterKey}
                  type="button"
                  onClick={() => {
                    setActiveFilter(filterKey);
                    setIsExpanded(false);
                  }}
                  className={`rounded-2xl px-5 py-3 text-sm font-bold transition-all duration-200 ${
                    activeFilter === filterKey
                      ? "bg-[#304C9C] text-white shadow-md shadow-[#304C9C]/20"
                      : "border border-primary/20 bg-background text-primary hover:bg-primary/5"
                  }`}
                >
                  {dict.Gallery.Filters[filterKey]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visibleImages.map((image, index) => (
              <div
                key={image.src}
                className={`group relative overflow-hidden rounded-[2rem] border border-border bg-background shadow-sm ${getGalleryItemClassName(
                  index
                )}`}
              >
                <Image
                  src={image.src}
                  alt={`${dict.Gallery.Title} ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {(hasMoreImages || isExpanded) && (
              <button
                type="button"
                onClick={() => setIsExpanded((prev) => !prev)}
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-[#304C9C] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#263f86] hover:shadow-lg hover:shadow-[#304C9C]/25"
              >
                {isExpanded
                  ? dict.Gallery.ShowLessButton ||
                    getFallbackText(lang, "showLess")
                  : dict.Gallery.ShowMoreButton ||
                    getFallbackText(lang, "showMore")}
                <ArrowRight
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isExpanded
                      ? "rotate-[-90deg]"
                      : "group-hover:translate-x-0.5"
                  }`}
                />
              </button>
            )}

            {dict.Gallery.VideoHref !== "#" && (
              <Link
                href={resolveHref(dict.Gallery.VideoHref, lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-primary/20 bg-background px-6 py-3 text-sm font-bold text-primary shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/5 hover:shadow-md"
              >
                <PlayCircle className="h-4 w-4" />
                {dict.Gallery.VideoButton}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16">
        <div className="container mx-auto">
          <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-5">
            {dict.Stats.map((item: any) => (
              <div
                key={item.Label}
                className="rounded-[2rem] border border-border bg-background p-6 text-center shadow-sm"
              >
                <div className="text-3xl font-extrabold text-primary">
                  {item.Value}
                </div>

                <p className="mt-2 text-sm font-semibold leading-6 text-muted-foreground">
                  {item.Label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="container mx-auto">
          <div className="mx-auto max-w-6xl rounded-[2rem] bg-[#304C9C] p-8 text-white shadow-lg shadow-[#304C9C]/20 md:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                  <GraduationCap className="h-7 w-7" />
                </div>

                <h2 className="max-w-3xl text-2xl font-extrabold tracking-tight md:text-4xl">
                  {dict.Cta.Title}
                </h2>
              </div>

              <Link
                href={resolveHref(dict.Cta.Href, lang)}
                className="group inline-flex w-fit items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-bold text-[#304C9C] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
              >
                {dict.Cta.Button}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {dict.Cta.Items.map((item: string) => (
                <div key={item} className="flex gap-3 text-sm leading-6">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
