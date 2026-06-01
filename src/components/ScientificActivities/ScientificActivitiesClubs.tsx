import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  CircleDot,
  GraduationCap,
  Trophy,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type ScientificActivitiesClubsProps = {
  messages: any;
  lang: Lang;
};

const internalChessImages = [
  "/images/news/bmmi-chess-tournament-2026/cover.png",
  "/images/news/bmmi-chess-tournament-2026/01.png",
  "/images/news/bmmi-chess-tournament-2026/02.png",
  "/images/news/bmmi-chess-tournament-2026/03.png",
  "/images/news/bmmi-chess-tournament-2026/04.png",
  "/images/news/bmmi-chess-tournament-2026/05.png",
  "/images/news/bmmi-chess-tournament-2026/06.png",
  "/images/news/bmmi-chess-tournament-2026/07.png",
  "/images/news/bmmi-chess-tournament-2026/08.png",
  "/images/news/bmmi-chess-tournament-2026/09.png",
  "/images/news/bmmi-chess-tournament-2026/10.png",
];

const pakistanChessImages = [
  "/images/news/pakistan-embassy-chess-tournament-2026/cover.png",
  "/images/news/pakistan-embassy-chess-tournament-2026/01.png",
  "/images/news/pakistan-embassy-chess-tournament-2026/02.png",
  "/images/news/pakistan-embassy-chess-tournament-2026/03.png",
];

function getGalleryClassName(index: number) {
  if (index === 0) return "lg:col-span-2 lg:row-span-2";
  if (index === 5) return "lg:col-span-2";
  if (index === 8) return "lg:row-span-2";

  return "";
}

function GalleryBlock({
  title,
  description,
  images,
  newsHref,
  newsButton,
  lang,
}: {
  title: string;
  description: string;
  images: string[];
  newsHref: string;
  newsButton: string;
  lang: Lang;
}) {
  return (
    <section className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
      <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Trophy className="h-7 w-7" />
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
            {title}
          </h2>

          <p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground">
            {description}
          </p>
        </div>

        <Link
          href={`/${lang}/news/${newsHref}`}
          className="group inline-flex w-fit items-center justify-center gap-2 rounded-2xl bg-[#304C9C] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#263f86] hover:shadow-lg"
        >
          {newsButton}
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[260px] lg:grid-cols-4">
        {images.map((image, index) => (
          <div
            key={image}
            className={`group relative overflow-hidden rounded-[2rem] border border-border bg-primary/5 shadow-sm ${getGalleryClassName(
              index
            )}`}
          >
            <Image
              src={image}
              alt={`${title} ${index + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default function ScientificActivitiesClubs({
  messages,
  lang,
}: ScientificActivitiesClubsProps) {
  const dict = messages.ScientificActivities.Clubs;

  return (
    <div className="bg-gradient-to-b from-primary/5 via-background to-background">
      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

        <div className="container relative mx-auto">
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="mb-5 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
                {dict.Hero.Eyebrow}
              </p>

              <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight text-foreground md:text-6xl">
                {dict.Hero.Title}
              </h1>

              <p className="mt-6 max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
                {dict.Hero.Description}
              </p>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-border bg-background p-3 shadow-sm">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem]">
                <Image
                  src="/images/news/bmmi-chess-tournament-2026/cover.png"
                  alt={dict.Hero.Title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-12">
        <div className="container mx-auto">
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.42fr_0.58fr]">
            <aside className="rounded-[2rem] bg-[#304C9C] p-6 text-white shadow-lg shadow-[#304C9C]/20 md:p-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                <Brain className="h-7 w-7" />
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight">
                {dict.Goal.Title}
              </h2>

              <p className="mt-5 text-sm leading-7 text-white/75 md:text-base">
                {dict.Goal.Description}
              </p>
            </aside>

            <section className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <GraduationCap className="h-7 w-7" />
              </div>

              <h2 className="mb-5 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                {dict.Tasks.Title}
              </h2>

              <div className="grid gap-3 md:grid-cols-2">
                {dict.Tasks.Items.map((item: string) => (
                  <div
                    key={item}
                    className="flex min-w-0 gap-3 rounded-2xl bg-primary/5 p-4 text-sm leading-6 text-muted-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="min-w-0 break-words [overflow-wrap:anywhere]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>

      <section className="px-4 pb-12">
        <div className="container mx-auto">
          <div className="mx-auto max-w-6xl rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <CircleDot className="h-7 w-7" />
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              {dict.Directions.Title}
            </h2>

            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {dict.Directions.Items.map((item: string) => (
                <div
                  key={item}
                  className="flex min-w-0 gap-3 rounded-2xl bg-primary/5 p-4 text-sm leading-6 text-muted-foreground"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="min-w-0 break-words [overflow-wrap:anywhere]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="container mx-auto">
          <div className="mx-auto space-y-8 max-w-6xl">
            <GalleryBlock
              lang={lang}
              title={dict.Events.Internal.Title}
              description={dict.Events.Internal.Description}
              images={internalChessImages}
              newsHref="bmmi-chess-tournament-2026"
              newsButton={dict.Events.NewsButton}
            />

            <GalleryBlock
              lang={lang}
              title={dict.Events.Pakistan.Title}
              description={dict.Events.Pakistan.Description}
              images={pakistanChessImages}
              newsHref="pakistan-embassy-chess-tournament-2026"
              newsButton={dict.Events.NewsButton}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
