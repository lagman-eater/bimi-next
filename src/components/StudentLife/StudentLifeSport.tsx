import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Dumbbell,
  MapPin,
  Medal,
  Trophy,
  UsersRound,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type StudentLifeSportProps = {
  messages: any;
  lang: Lang;
};

const sportImages = [
  {
    src: "/images/student-life/sport/pic1.png",
    fit: "contain",
    className: "lg:col-span-1 lg:row-span-2",
  },
  {
    src: "/images/student-life/sport/pic2.png",
    fit: "cover",
    className: "lg:col-span-2",
  },
  {
    src: "/images/student-life/sport/pic3.png",
    fit: "cover",
    className: "",
  },
  {
    src: "/images/student-life/sport/pic4.png",
    fit: "cover",
    className: "lg:row-span-2",
  },
  {
    src: "/images/student-life/sport/pic5.png",
    fit: "cover",
    className: "lg:col-span-2",
  },
  {
    src: "/images/student-life/sport/pic6.png",
    fit: "cover",
    className: "",
  },
  {
    src: "/images/student-life/sport/pic7.png",
    fit: "contain",
    className: "",
  },
  {
    src: "/images/student-life/sport/pic8.png",
    fit: "contain",
    className: "",
  },
  {
    src: "/images/student-life/sport/pic9.png",
    fit: "contain",
    className: "",
  },
] as const;

const heroImages = [
  "/images/student-life/sport/pic2.png",
  "/images/student-life/sport/pic5.png",
  "/images/student-life/sport/pic6.png",
] as const;

export default function StudentLifeSport({
  messages,
  lang,
}: StudentLifeSportProps) {
  const dict = messages.StudentLife.Sport;

  return (
    <div className="bg-gradient-to-b from-primary/5 via-background to-background">
      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

        <div className="container relative mx-auto">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <Link
                href={`/${lang}/student-life`}
                className="mb-8 inline-flex items-center gap-2 rounded-2xl border border-primary/20 bg-background px-5 py-3 text-sm font-bold text-primary shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/5 hover:shadow-md"
              >
                <ArrowLeft className="h-4 w-4" />
                {dict.BackButton}
              </Link>

              <p className="mb-5 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
                {dict.Hero.Eyebrow}
              </p>

              <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-foreground md:text-6xl">
                {dict.Hero.Title}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
                {dict.Hero.Description}
              </p>
            </div>

            <div className="grid auto-rows-[130px] grid-cols-2 gap-3 md:auto-rows-[160px] md:grid-cols-4">
              <div className="group relative overflow-hidden rounded-[2rem] border border-border bg-background shadow-sm md:col-span-2 md:row-span-2">
                <Image
                  src={heroImages[0]}
                  alt={dict.Hero.Title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {heroImages.slice(1).map((image) => (
                <div
                  key={image}
                  className="group relative overflow-hidden rounded-[2rem] border border-border bg-background shadow-sm md:col-span-2"
                >
                  <Image
                    src={image}
                    alt={dict.Hero.Title}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-12">
        <div className="container mx-auto">
          <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
            {dict.Stats.map((item: any, index: number) => {
              const icons = [
                CalendarDays,
                MapPin,
                Trophy,
              ] as const;

              const Icon = icons[index] || Trophy;

              return (
                <div
                  key={item.Label}
                  className="rounded-[2rem] border border-border bg-background p-6 text-center shadow-sm"
                >
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="h-7 w-7" />
                  </div>

                  <div className="text-2xl font-extrabold text-primary">
                    {item.Value}
                  </div>

                  <p className="mt-2 text-sm font-semibold leading-6 text-muted-foreground">
                    {item.Label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 pb-12">
        <div className="container mx-auto">
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.42fr_0.58fr]">
            <aside className="rounded-[2rem] bg-[#304C9C] p-6 text-white shadow-lg shadow-[#304C9C]/20 md:p-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                <Dumbbell className="h-7 w-7" />
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight">
                {dict.Tournament.Title}
              </h2>

              <p className="mt-5 text-sm leading-7 text-white/75 md:text-base">
                {dict.Tournament.Description}
              </p>
            </aside>

            <section className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <UsersRound className="h-7 w-7" />
              </div>

              <h3 className="mb-5 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                {dict.Team.Title}
              </h3>

              <div className="grid gap-3 md:grid-cols-2">
                {dict.Team.Players.map((player: string, index: number) => (
                  <div
                    key={player}
                    className="flex min-w-0 gap-3 rounded-2xl bg-primary/5 p-4 text-sm leading-6 text-muted-foreground"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                      {index + 1}
                    </span>
                    <span className="min-w-0 break-words [overflow-wrap:anywhere]">
                      {player}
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
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Medal className="h-7 w-7" />
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              {dict.Result.Title}
            </h2>

            <div className="mt-6 grid gap-3 md:grid-cols-3">
              {dict.Result.Items.map((item: string) => (
                <div
                  key={item}
                  className="flex gap-3 rounded-2xl bg-primary/5 p-4 text-sm leading-7 text-muted-foreground"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="container mx-auto">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8">
              <p className="mb-4 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
                {dict.Gallery.Eyebrow}
              </p>

              <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
                {dict.Gallery.Title}
              </h2>
            </div>

            <div className="grid auto-rows-[260px] grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[300px] lg:grid-cols-4">
              {sportImages.map((image, index) => (
                <div
                  key={image.src}
                  className={`group relative overflow-hidden rounded-[2rem] border border-border bg-primary/5 shadow-sm ${image.className}`}
                >
                  <Image
                    src={image.src}
                    alt={`${dict.Gallery.Title} ${index + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className={`object-center transition-transform duration-500 group-hover:scale-[1.02] ${
                      image.fit === "contain" ? "object-contain p-3" : "object-cover"
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}