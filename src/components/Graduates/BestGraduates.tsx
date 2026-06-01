"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  GraduationCap,
  Images,
  Medal,
  UserRound,
  X,
  ZoomIn,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type BestGraduatesProps = {
  messages: any;
  lang: Lang;
};

export default function BestGraduates({ messages, lang }: BestGraduatesProps) {
  const dict = messages.Graduates.BestGraduates;

  // Общие фото выпускников / коллаж
  const galleryImagesRaw = [
    "/images/graduates/_MG_7489.jpg",
    "/images/graduates/_MG_7574.jpg",
    "/images/graduates/_MG_7620.jpg",
    "/images/graduates/_MG_7641.jpg",
    "/images/graduates/_MG_7753.jpg",
    "/images/graduates/_MG_7755.jpg",
    "/images/graduates/_MG_7782.jpg",
    "/images/graduates/_MG_7931.jpg",
    "/images/graduates/_MG_7950.jpg",
    "/images/graduates/_MG_7953.jpg",
    "/images/graduates/_MG_7962.jpg",
    "/images/graduates/_MG_7969.jpg",
    "/images/graduates/_MG_8038.jpg",
    "/images/graduates/_MG_8061.jpg",
  ];

  // Фото отдельных выпускников
  const graduatesRaw = [
    {
      name: "Dr. Shruti",
      description: "167",
      image: "/images/graduates/WhatsApp Image 2026-05-05 at 12.26.36.jpeg",
    },
    {
      name: "Akash Singh",
      description: "172",
      image: "/images/graduates/WhatsApp Image 2026-05-05 at 12.26.36 (1).jpeg",
    },
    {
      name: "Dr. Yukta Meghwal",
      description: "185",
      image: "/images/graduates/WhatsApp Image 2026-05-05 at 12.26.36 (2).jpeg",
    },
    {
      name: "Dr. Keshav Trivedi",
      description: "187",
      image: "/images/graduates/WhatsApp Image 2026-05-05 at 12.26.36 (3).jpeg",
    },
    {
      name: "Riya Chaudhary",
      description: "151",
      image: "/images/graduates/WhatsApp Image 2026-05-05 at 12.26.36 (4).jpeg",
    },
    {
      name: "Dr. Kuldeep",
      description: "196",
      image: "/images/graduates/WhatsApp Image 2026-05-05 at 12.26.36 (5).jpeg",
    },
    {
      name: "Dr. Rashi Singh",
      description: "183",
      image: "/images/graduates/WhatsApp Image 2026-05-05 at 12.26.36 (6).jpeg",
    },
    {
      name: "Dr. Shakil Hosen",
      description: "-",
      image: "/images/graduates/WhatsApp Image 2026-05-05 at 12.26.36 (7).jpeg",
    },
    // {
    //   name: "BMMI Graduate",
    //   description: "не указаны",
    //   image: "/images/graduates/WhatsApp Image 2026-05-05 at 12.26.36 (8).jpeg",
    // },
    {
      name: "Ganeshank",
      description: "162",
      image: "/images/graduates/WhatsApp Image 2026-05-05 at 09.42.06.jpeg",
    },
    {
      name: "Gulam Moiuddin",
      description: "158",
      image: "/images/graduates/ВЫПУСК1.png",
    },
    // {
    //   name: "Dr. Akash Singh",
    //   description: "не указаны",
    //   image: "/images/graduates/WhatsApp Image 2026-05-05 at 09.40.49 (1).jpeg",
    // },
    // {
    //   name: "Dr. Abhishek Sharma",
    //   description: "не указаны",
    //   image: "/images/graduates/WhatsApp Image 2026-05-05 at 09.40.49 (2).jpeg",
    // },
    {
      name: "Anil Kumar Samota",
      description: "162",
      image: "/images/graduates/WhatsApp Image 2026-05-05 at 09.40.49 (3).jpeg",
    },
    // {
    //   name: "Kiran Kumar",
    //   description: "не указаны",
    //   image: "/images/graduates/WhatsApp Image 2026-05-05 at 09.40.49.jpeg",
    // },
    {
      name: "Aditya Kumar",
      description: "223",
      image: "/images/graduates/WhatsApp Image 2026-05-05 at 09.40.50 (1).jpeg",
    },
    {
      name: "Harsh Gautam",
      description: "210",
      image: "/images/graduates/WhatsApp Image 2026-05-05 at 09.40.50 (2).jpeg",
    },
    // {
    //   name: "Shakil Hosen",
    //   description: "-",
    //   image: "/images/graduates/WhatsApp Image 2026-05-05 at 09.40.50 (3).jpeg",
    // },
    {
      name: "Aashish",
      description: "156",
      image: "/images/graduates/WhatsApp Image 2026-05-05 at 09.40.50 (4).jpeg",
    },
    {
      name: "Ritvik Jain",
      description: "164",
      image: "/images/graduates/WhatsApp Image 2026-05-05 at 09.40.50 (5).jpeg",
    },
    {
      name: "Madireddy Pooja Sri",
      description: "161",
      image: "/images/graduates/WhatsApp Image 2026-05-05 at 09.40.50.jpeg",
    },
    {
      name: "Dr. Ujjawal Kumar",
      description: "161",
      image: "/images/graduates/WhatsApp Image 2026-05-05 at 09.41.49.jpeg",
    },
  ];

  const graduates = graduatesRaw.map((graduate, index) => ({
    id: index + 1,
    image: encodeURI(graduate.image),
    name: graduate.name,
    description: dict.Cards.Mark + ' ' + graduate.description,
  }));

  const galleryImages = galleryImagesRaw.map((src) => encodeURI(src));

  const [activeGraduate, setActiveGraduate] = useState<
    (typeof graduates)[number] | null
  >(null);

  return (
    <div className="bg-gradient-to-b from-primary/5 via-background to-background">
      {/* HERO */}
      <section className="relative overflow-hidden px-4 py-14 md:py-20">
        <div className="pointer-events-none absolute left-0 top-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />

        <div className="container mx-auto max-w-7xl">
          {/* Breadcrumbs / back */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href={`/${lang}/graduates`}
              className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur transition-all duration-200 hover:bg-primary/5"
            >
              <ArrowLeft className="h-4 w-4" />
              {dict.BackButton}
            </Link>

            <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <Link
                href={`/${lang}`}
                className="transition-colors hover:text-primary"
              >
                {dict.Breadcrumbs.Home}
              </Link>
              <span>/</span>
              <Link
                href={`/${lang}/graduates`}
                className="transition-colors hover:text-primary"
              >
                {dict.Breadcrumbs.Graduates}
              </Link>
              <span>/</span>
              <span className="font-semibold text-primary">
                {dict.Breadcrumbs.Current}
              </span>
            </div>
          </div>

          <div className="grid items-stretch gap-8 lg:grid-cols-[1fr_1.1fr]">
            <div className="flex flex-col justify-center rounded-[2rem] bg-[#0F2149] px-8 py-10 text-white shadow-xl md:px-10 md:py-12">
              <p className="mb-5 inline-flex w-fit rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold tracking-wide text-white/90">
                {dict.Hero.Eyebrow}
              </p>

              <h1 className="max-w-2xl text-4xl font-extrabold leading-tight md:text-6xl">
                {dict.Hero.Title}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-8 text-white/85 md:text-lg">
                {dict.Hero.Description}
              </p>
            </div>

            <div className="relative min-h-[320px] overflow-hidden rounded-[2rem] border border-border bg-background shadow-xl">
              <Image
                src="/images/graduates/_MG_8102.jpg"
                alt={dict.Hero.ImageAlt}
                fill
                priority
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0F2149]/20 via-[#0F2149]/5 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* BLUE STATEMENT */}
      <section className="px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="rounded-[2rem] bg-[#0E46C7] px-6 py-8 text-center text-white shadow-lg">
            <h2 className="text-2xl font-extrabold leading-snug md:text-4xl">
              {dict.Statement.Title}
            </h2>
            <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-white/70" />
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="px-4 py-14">
        <div className="container mx-auto max-w-5xl text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-sm">
            <GraduationCap className="h-8 w-8" />
          </div>

          <div className="space-y-6 text-base leading-8 text-muted-foreground md:text-lg">
            {dict.Intro.Paragraphs.map((paragraph: string, index: number) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <p className="mt-8 text-xl font-bold text-primary md:text-2xl">
            {dict.Intro.Highlight}
          </p>
        </div>
      </section>

      {/* GALLERY */}
      <section className="px-4 pb-16">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Images className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                {dict.Gallery.Title}
              </h2>
              <p className="text-sm text-muted-foreground md:text-base">
                {dict.Gallery.Description}
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {galleryImages.map((src, index) => (
              <div
                key={src}
                className="group relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-border bg-primary/5 shadow-sm"
              >
                <Image
                  src={src}
                  alt={`${dict.Gallery.ImageAlt} ${index + 1}`}
                  fill
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BEST GRADUATES CARDS */}
      <section className="px-4 pb-20">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Medal className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                {dict.Cards.Title}
              </h2>
              <p className="text-sm text-muted-foreground md:text-base">
                {dict.Cards.Description}
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {graduates.map((graduate) => (
              <button
                key={graduate.id}
                type="button"
                onClick={() => setActiveGraduate(graduate)}
                className="group rounded-[1.75rem] border border-border bg-background p-6 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5 hover:shadow-md"
              >
                <div className="mb-5 flex justify-center">
                  <div className="relative h-28 w-28 overflow-hidden rounded-full border-4 border-primary/10 bg-primary/5 shadow-sm">
                    <Image
                      src={graduate.image}
                      alt={graduate.name}
                      fill
                      className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </div>

                <h3 className="text-lg font-bold text-foreground group-hover:text-primary">
                  {graduate.name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {graduate.description}
                </p>

                <div className="mt-5 inline-flex items-center justify-center gap-2 rounded-2xl bg-primary/10 px-4 py-2 text-sm font-bold text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                  <ZoomIn className="h-4 w-4" />
                  {dict.Cards.ViewButton || "View"}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
      {activeGraduate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-6 backdrop-blur-sm"
          onClick={() => setActiveGraduate(null)}
        >
          <div
            className="relative w-full max-w-6xl overflow-hidden rounded-[2rem] bg-background p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveGraduate(null)}
              className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-background/90 text-foreground shadow-md transition-colors duration-200 hover:bg-primary hover:text-primary-foreground"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative flex max-h-[86vh] min-h-[320px] items-center justify-center rounded-[1.5rem] bg-primary/5">
              <Image
                src={activeGraduate.image}
                alt={activeGraduate.name}
                width={1400}
                height={1000}
                className="max-h-[86vh] w-auto max-w-full rounded-[1.5rem] object-contain"
              />
            </div>

            <div className="px-4 py-4 text-center">
              <h3 className="text-xl font-extrabold text-foreground md:text-2xl">
                {activeGraduate.name}
              </h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
