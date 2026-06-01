"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Trophy as Chess,
  HeartPulse,
  Languages,
  Activity as MonitorHeart,
  Stethoscope,
  User,
  X,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type AdditionalEducationProps = {
  messages: any;
  lang: Lang;
};

type CourseKey =
  | "EmergencyCare"
  | "Pediatrics"
  | "Ecg"
  | "MedicalEnglish"
  | "InternalMedicine"
  | "Chess";

type CourseConfig = {
  key: CourseKey;
  icon: typeof BookOpen;
  image?: {
    ru: string;
    en: string;
    kg: string;
  };
};

const applyHref = "https://forms.gle/NP8zAnpXn7p5Sjm98";

const courseConfigs: CourseConfig[] = [
  {
    key: "EmergencyCare",
    icon: HeartPulse,
    image: {
      ru: "/images/Неотложная медицинская помощь  МЭЭРИМ РУССКИЙ.png",
      en: "/images/Неотложная медицинская помощь  МЭЭРИМ   АНГЛИЙСКИЙ.png",
      kg: "/images/Неотложная медицинская помощь  МЭЭРИМ РУССКИЙ.png",
    },
  },
  {
    key: "Pediatrics",
    icon: Brain,
    image: {
      ru: "/images/Педиатрия ЮН.png",
      en: "/images/Педиатрия Юн английский.png",
      kg: "/images/Педиатрия ЮН.png",
    },
  },
  {
    key: "Ecg",
    icon: MonitorHeart,
    image: {
      ru: "/images/ЭКГ Закиров   РУССКИЙ .png",
      en: "/images/ЭКГ Закиров   АНГЛИЙСКИЙ .png",
      kg: "/images/ЭКГ Закиров   РУССКИЙ .png",
    },
  },
  {
    key: "MedicalEnglish",
    icon: Languages,
    image: {
      ru: "/images/Медицинский английский Айбек РУССКИЙ.png",
      en: "/images/Медицинский английский Айбек АНГЛИЙСКИЙ.png",
      kg: "/images/Медицинский английский Айбек РУССКИЙ.png",
    },
  },
  {
    key: "InternalMedicine",
    icon: Stethoscope,
    image: {
      ru: "/images/Терапия  Абдылдаев РУССКИЙ.png",
      en: "/images/Терапия  Абдылдаев АНГЛИЙСКИЙ .png",
      kg: "/images/Терапия  Абдылдаев РУССКИЙ.png",
    },
  },
  {
    key: "Chess",
    icon: Chess,
  },
];

export default function AdditionalEducation({
  messages,
  lang,
}: AdditionalEducationProps) {
  const dict = messages.Students.AdditionalEducation;
  const [activeImage, setActiveImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  return (
    <div className="bg-gradient-to-b from-primary/5 via-background to-background">
      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

        <div className="container relative mx-auto">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
              {dict.Hero.Eyebrow}
            </p>

            <h1 className="text-4xl font-extrabold tracking-tight text-foreground md:text-6xl">
              {dict.Hero.Title}
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
              {dict.Hero.Description}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {dict.Hero.Features.map((item: string, index: number) => (
                <div
                  key={index}
                  className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="container mx-auto">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 rounded-[2rem] bg-[#304C9C] p-6 text-white shadow-md shadow-[#304C9C]/20 md:p-8">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-white/15">
                <BookOpen className="h-8 w-8" />
              </div>

              <h2 className="mb-3 text-2xl font-bold tracking-tight md:text-3xl">
                {dict.Intro.Title}
              </h2>

              <p className="max-w-3xl text-base leading-8 text-white/85 md:text-lg">
                {dict.Intro.Description}
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {courseConfigs.map((course) => {
                const Icon = course.icon;
                const item = dict.Courses[course.key];
                const imageSrc = course.image?.[lang];

                return (
                  <article
                    key={course.key}
                    className="group rounded-[2rem] border border-border bg-background p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5 hover:shadow-md"
                  >
                    <div className="mb-5 flex items-start justify-between gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="h-7 w-7" />
                      </div>

                      <div className="rounded-full bg-[#304C9C]/10 px-3 py-1 text-xs font-bold text-[#304C9C]">
                        {dict.CourseLabel}
                      </div>
                    </div>

                    <h3 className="mb-3 text-xl font-bold tracking-tight text-foreground group-hover:text-primary">
                      {item.Title}
                    </h3>

                    <p className="mb-5 text-sm leading-7 text-muted-foreground">
                      {item.Description}
                    </p>

                    <div className="mb-6 flex items-center gap-3 rounded-2xl bg-muted/40 p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <User className="h-5 w-5" />
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                          {dict.InstructorLabel}
                        </p>
                        <p className="text-sm font-bold text-foreground">
                          {item.Instructor}
                        </p>
                      </div>
                    </div>

                    {item.Period && (
                      <p className="mb-5 rounded-2xl bg-primary/5 px-4 py-3 text-sm font-semibold text-primary">
                        {item.Period}
                      </p>
                    )}

                    {imageSrc ? (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveImage({
                            src: imageSrc,
                            alt: item.Title,
                          })
                        }
                        className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#304C9C] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#263f86] hover:shadow-lg"
                      >
                        {dict.ViewProgramButton}
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    ) : (
                      <div className="rounded-2xl border border-dashed border-primary/25 bg-primary/5 px-5 py-3 text-center text-sm font-bold text-primary">
                        {dict.NoProgramImage}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
                <h2 className="mb-5 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                  {dict.Conditions.Title}
                </h2>

                <ul className="space-y-4">
                  {dict.Conditions.Items.map((item: string, index: number) => (
                    <li
                      key={index}
                      className="flex gap-3 text-sm leading-7 text-muted-foreground md:text-base"
                    >
                      <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[2rem] bg-[#304C9C] p-6 text-white shadow-md shadow-[#304C9C]/20 md:p-8">
                <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">
                  {dict.Apply.Title}
                </h2>

                <p className="mb-6 text-base leading-8 text-white/85 md:text-lg">
                  {dict.Apply.Description}
                </p>

                <Link
                  href={applyHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-bold text-[#304C9C] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  {dict.Apply.Button}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {activeImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-[2rem] bg-background shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveImage(null)}
              className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-background/90 text-foreground shadow-md transition-colors duration-200 hover:bg-background"
              aria-label={dict.CloseModal}
            >
              <X className="h-5 w-5" />
            </button>

            <div className="max-h-[92vh] overflow-auto p-3 md:p-5">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                width={1200}
                height={1700}
                className="mx-auto h-auto w-full rounded-2xl object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
