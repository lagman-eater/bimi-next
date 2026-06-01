import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  BriefcaseMedical,
  FlaskConical,
  PartyPopper,
  Trophy,
  UsersRound,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type StudentLifeProps = {
  messages: any;
  lang: Lang;
};

const sectionCards = [
  {
    key: "Study",
    href: "study",
    icon: BookOpen,
  },
  {
    key: "Practices",
    href: "practices",
    icon: BriefcaseMedical,
  },
  {
    key: "Research",
    href: "student-research-project",
    icon: FlaskConical,
  },
  {
    key: "Sport",
    href: "sport",
    icon: Trophy,
  },
  {
    key: "CulturalEvents",
    href: "cultural-events",
    icon: PartyPopper,
  },
  {
    key: "StudentSenate",
    href: "student-senate",
    icon: UsersRound,
  },
] as const;

const heroImages = [
  {
    src: "/pdf/student-life/Занятия/IMG_2441.JPG",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/pdf/student-life/Лаборатория/_MG_0245.JPG",
    className: "",
  },
  {
    src: "/pdf/student-life/Библиотека/_MG_0368.JPG",
    className: "",
  },
  {
    src: "/pdf/student-life/Мероприятия/IMG_3275.JPG",
    className: "md:col-span-2",
  },
] as const;

export default function StudentLife({ messages, lang }: StudentLifeProps) {
  const dict = messages.StudentLife.Main;

  return (
    <div className="bg-gradient-to-b from-primary/5 via-background to-background">
      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

        <div className="container relative mx-auto">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <p className="mb-5 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
                {dict.Hero.Eyebrow}
              </p>

              <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-foreground md:text-6xl">
                {dict.Hero.Title}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
                {dict.Hero.Description}
              </p>

              <div className="mt-8">
                <Link
                  href="#student-life-sections"
                  className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-[#304C9C] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#263f86] hover:shadow-lg hover:shadow-[#304C9C]/25"
                >
                  {dict.Hero.Button}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            <div className="grid auto-rows-[130px] grid-cols-2 gap-3 md:auto-rows-[150px] md:grid-cols-4">
              {heroImages.map((image, index) => (
                <div
                  key={image.src}
                  className={`group relative overflow-hidden rounded-[2rem] border border-border bg-background shadow-sm ${image.className}`}
                >
                  <Image
                    src={image.src}
                    alt={dict.Hero.Title}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="student-life-sections" className="px-4 pb-16 pt-10 md:pt-14">
        <div className="container mx-auto">
          <div className="mx-auto max-w-5xl text-center">
            <p className="mb-4 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
              {dict.SectionsTitle}
            </p>

            <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
              {dict.SectionsHeading}
            </h2>
          </div>
        </div>
      </section>

      <section className="px-4 pb-16">
        <div className="container mx-auto">
          <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 xl:grid-cols-3">
            {sectionCards.map((card) => {
              const Icon = card.icon;
              const item = dict.Sections[card.key];

              return (
                <Link
                  key={card.key}
                  href={`/${lang}/student-life/${card.href}`}
                  className="group rounded-[2rem] border border-border bg-background p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5 hover:shadow-md"
                >
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-7 w-7" />
                    </div>

                    <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary" />
                  </div>

                  <h3 className="mb-3 text-xl font-bold tracking-tight text-foreground group-hover:text-primary">
                    {item.Title}
                  </h3>

                  <p className="mb-6 text-sm leading-7 text-muted-foreground">
                    {item.Description}
                  </p>

                  <div className="inline-flex items-center gap-2 rounded-2xl bg-[#304C9C] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 group-hover:bg-[#263f86]">
                    {dict.MoreButton}
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </Link>
              );
            })}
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
              <h2 className="max-w-3xl text-2xl font-extrabold tracking-tight md:text-4xl">
                {dict.Cta.Title}
              </h2>

              <Link
                href={`/${lang}${dict.Cta.Href}`}
                className="group inline-flex w-fit items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-bold text-[#304C9C] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
              >
                {dict.Cta.Button}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
