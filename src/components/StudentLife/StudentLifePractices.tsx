import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseMedical,
  Camera,
  GraduationCap,
  PlayCircle,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type StudentLifePracticesProps = {
  messages: any;
  lang: Lang;
};

const practiceVideos = [
  "/pdf/student-life/Практика/Видео/WhatsApp Video 2025-11-06 at 14.31.01 (1).mp4",
  "/pdf/student-life/Практика/Видео/WhatsApp Video 2025-11-06 at 14.31.01 (2).mp4",
  "/pdf/student-life/Практика/Видео/WhatsApp Video 2025-11-06 at 14.31.01.mp4",
  "/pdf/student-life/Практика/Видео/WhatsApp Video 2025-11-17 at 11.37.00.mp4",
  "/pdf/student-life/Практика/Видео/WhatsApp Video 2025-11-17 at 11.37.12 (1).mp4",
  "/pdf/student-life/Практика/Видео/WhatsApp Video 2025-11-17 at 11.37.12.mp4",
  "/pdf/student-life/Практика/Видео/WhatsApp Video 2025-11-17 at 11.46.33 (1).mp4",
  "/pdf/student-life/Практика/Видео/WhatsApp Video 2025-11-17 at 11.46.40.mp4",
];

const practicePhotos = [
  "/pdf/student-life/Практика/Фото/IMG_1136.JPG.jpeg",
  "/pdf/student-life/Практика/Фото/IMG_2732.JPG",
  "/pdf/student-life/Практика/Фото/IMG_2753.JPG",
  "/pdf/student-life/Практика/Фото/IMG_2760 (1).JPG",
  "/pdf/student-life/Практика/Фото/IMG_2778 (1).JPG",
  "/pdf/student-life/Практика/Фото/IMG_2836.JPG",
  "/pdf/student-life/Практика/Фото/IMG_3897 (1).JPG",
  "/pdf/student-life/Практика/Фото/IMG_3899 (1).JPG",
  "/pdf/student-life/Практика/Фото/IMG_3900 (1).JPG",
  "/pdf/student-life/Практика/Фото/IMG_3902 (1).JPG",
  "/pdf/student-life/Практика/Фото/IMG_8378.JPG",
  "/pdf/student-life/Практика/Фото/WhatsApp Image 2025-11-04 at 23.44.02.jpeg",
  "/pdf/student-life/Практика/Фото/WhatsApp Image 2025-11-04 at 23.44.03 (1).jpeg",
  "/pdf/student-life/Практика/Фото/WhatsApp Image 2025-11-04 at 23.44.03.jpeg",
  "/pdf/student-life/Практика/Фото/WhatsApp Image 2025-11-04 at 23.44.04 (1).jpeg",
  "/pdf/student-life/Практика/Фото/WhatsApp Image 2025-11-04 at 23.44.46 (1).jpeg",
  "/pdf/student-life/Практика/Фото/WhatsApp Image 2025-11-04 at 23.44.46 (2).jpeg",
  "/pdf/student-life/Практика/Фото/WhatsApp Image 2025-11-04 at 23.44.46.jpeg",
  "/pdf/student-life/Практика/Фото/WhatsApp Image 2025-11-06 at 14.30.57.jpeg",
  "/pdf/student-life/Практика/Фото/WhatsApp Image 2025-11-17 at 11.46.32.jpeg",
  "/pdf/student-life/Практика/Фото/WhatsApp Image 2025-11-17 at 19.57.41 (1) (1).jpeg",
  "/pdf/student-life/Практика/Фото/WhatsApp Image 2025-11-17 at 19.57.41 (2).jpeg",
  "/pdf/student-life/Практика/Фото/_MG_1202 (1).JPG",
  "/pdf/student-life/Практика/Фото/_MG_1211.JPG",
  "/pdf/student-life/Практика/Фото/_MG_1282 (1).JPG",
  "/pdf/student-life/Практика/Фото/_MG_1362.JPG",
];

function safeSrc(src: string) {
  return encodeURI(src);
}

function getPhotoClassName(index: number) {
  if (index === 0) return "lg:col-span-2 lg:row-span-2";
  if (index % 9 === 0) return "lg:col-span-2";
  if (index % 13 === 0) return "lg:row-span-2";

  return "";
}

export default function StudentLifePractices({
  messages,
  lang,
}: StudentLifePracticesProps) {
  const dict = messages.StudentLife.Practices;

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

              <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-foreground md:text-6xl">
                {dict.Hero.Title}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
                {dict.Hero.Description}
              </p>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] border border-border bg-background p-3 shadow-sm">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem]">
                <Image
                  src={practicePhotos[0]}
                  alt={dict.Hero.Title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>

              <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-background/90 p-4 shadow-sm backdrop-blur">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <BriefcaseMedical className="h-5 w-5" />
                  </div>

                  <p className="text-sm font-semibold leading-6 text-foreground">
                    {dict.Hero.CardText}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-16">
        <div className="container mx-auto">
          <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-4 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
                {dict.Videos.Eyebrow}
              </p>

              <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
                {dict.Videos.Title}
              </h2>

              <p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground">
                {dict.Videos.Description}
              </p>
            </div>

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <PlayCircle className="h-7 w-7" />
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {practiceVideos.map((video, index) => (
              <div
                key={video}
                className="overflow-hidden rounded-[2rem] border border-border bg-background p-3 shadow-sm"
              >
                <video
                  controls
                  preload="metadata"
                  className="aspect-[9/14] w-full rounded-[1.5rem] bg-black object-cover"
                >
                  <source src={safeSrc(video)} type="video/mp4" />
                </video>

                {/* <p className="px-2 py-3 text-sm font-semibold text-muted-foreground">
                  {dict.Videos.ItemLabel} {index + 1}
                </p> */}
              </div>
            ))}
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
              <Camera className="h-7 w-7" />
            </div>
          </div>

          <div className="grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {practicePhotos.map((photo, index) => (
              <div
                key={photo}
                className={`group relative overflow-hidden rounded-[2rem] border border-border bg-background shadow-sm ${getPhotoClassName(
                  index
                )}`}
              >
                <Image
                  src={photo}
                  alt={`${dict.Gallery.Title} ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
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
                  <GraduationCap className="h-7 w-7" />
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
          </div>
        </div>
      </section>
    </div>
  );
}