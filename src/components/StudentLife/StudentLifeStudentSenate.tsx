import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type StudentLifeStudentSenateProps = {
  messages: any;
  lang: Lang;
};

const leaders = [
  {
    key: "President",
    src: "/pdf/student-life/Сенат/President bimi.jpg.jpeg",
  },
  {
    key: "VicePresident",
    src: "/pdf/student-life/Сенат/Vice president.jpg.jpeg",
  },
] as const;

const senatePhotos = [
  "/pdf/student-life/Сенат/1000524225.jpg.jpeg",
  "/pdf/student-life/Сенат/1000524227.jpg.jpeg",
  "/pdf/student-life/Сенат/1000524228.png",
  "/pdf/student-life/Сенат/1000524229.jpg.jpeg",
  "/pdf/student-life/Сенат/1000524231.jpg.jpeg",
  "/pdf/student-life/Сенат/1000524232.jpg.jpeg",
  "/pdf/student-life/Сенат/1000524234.jpg.jpeg",
  "/pdf/student-life/Сенат/1000524247.jpg.jpeg",
  "/pdf/student-life/Сенат/1000524278.jpg.jpeg",
  "/pdf/student-life/Сенат/1000524284.jpg.jpeg",
  "/pdf/student-life/Сенат/Deepesh.jpg.jpeg",
  "/pdf/student-life/Сенат/It and social.jpg.jpeg",
  "/pdf/student-life/Сенат/Kapindra.png",
  "/pdf/student-life/Сенат/WhatsApp Image 2026-05-06 at 10.47.11 (1).jpeg",
];

function getPhotoClassName(index: number) {
  if (index === 0) return "lg:col-span-2 lg:row-span-2";
  if (index === 5) return "lg:col-span-2";
  if (index === 10) return "lg:row-span-2";

  return "";
}

export default function StudentLifeStudentSenate({
  messages,
  lang,
}: StudentLifeStudentSenateProps) {
  const dict = messages.StudentLife.StudentSenate;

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
          <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-4 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
                {dict.Leaders.Eyebrow}
              </p>

              <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
                {dict.Leaders.Title}
              </h2>
            </div>

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <ShieldCheck className="h-7 w-7" />
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {leaders.map((leader) => {
              const item = dict.Leaders.Items[leader.key];

              return (
                <div
                  key={leader.key}
                  className="overflow-hidden rounded-[2rem] border border-border bg-background shadow-sm"
                >
                  <div className="relative aspect-[3/4] bg-primary/5 md:aspect-[4/5]">
                    <Image
                      src={leader.src}
                      alt={item.Title}
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-contain object-center p-3"
                    />
                  </div>

                  <div className="p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <BadgeCheck className="h-6 w-6" />
                    </div>

                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                      {item.Role}
                    </p>

                    <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground">
                      {item.Title}
                    </h3>

                    {/* <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {item.Description}
                    </p> */}
                  </div>
                </div>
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

              <p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground">
                {dict.Gallery.Description}
              </p>
            </div>

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <UsersRound className="h-7 w-7" />
            </div>
          </div>

          <div className="grid auto-rows-[360px] grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[420px] lg:grid-cols-4">
            {senatePhotos.map((photo, index) => (
              <div
                key={photo}
                className={`group relative overflow-hidden rounded-[2rem] border border-border bg-primary/5 shadow-sm ${getPhotoClassName(
                  index
                )}`}
              >
                <Image
                  src={photo}
                  alt={`${dict.Gallery.Title} ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-contain object-center p-3 transition-transform duration-500 group-hover:scale-[1.02]"
                />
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
                  <Sparkles className="h-7 w-7" />
                </div>

                <h2 className="max-w-3xl text-2xl font-extrabold tracking-tight md:text-4xl">
                  {dict.Cta.Title}
                </h2>
              </div>

              <Link
                href={`/${lang}${dict.Cta.Href}`}
                className="group inline-flex w-fit items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-bold text-[#304C9C] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
              >
                {dict.Cta.Button}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {dict.Cta.Items.map((item: string) => (
                <div key={item} className="flex gap-3 text-sm leading-6">
                  <GraduationCap className="mt-0.5 h-5 w-5 shrink-0" />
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
