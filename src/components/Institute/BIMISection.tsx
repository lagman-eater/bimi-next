import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Globe2,
  GraduationCap,
  Laptop,
  Mountain,
  Stethoscope,
  Target,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

const programIcons = [Stethoscope, BriefcaseBusiness, Mountain, Laptop];

export default function BIMISection({
  messages,
  lang,
}: {
  messages: any;
  lang: Lang;
}) {
  const content = messages.Institute.BIU.About;

  const videoSrc =
    lang === "ru"
      ? "/videos/main/vid1RU.mp4"
      : lang === "kg"
      ? "/videos/main/vid1KG.mp4"
      : "/videos/main/vid1EN.mp4";

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#10254D] via-[#254C8F] to-[#426CB6] px-4 py-16 text-white sm:px-6 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-36 h-96 w-96 rounded-full border-[48px] border-white/5"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold">
              {content.Hero.Eyebrow}
            </p>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
              {content.Hero.Title}
            </h1>

            <p className="mt-6 text-xl font-bold leading-relaxed text-blue-100">
              {content.Hero.Tagline}
            </p>

            <p className="mt-5 text-base leading-8 text-white/85">
              {content.Hero.Description}
            </p>

            <Link
              href={`/${lang}/abiturients/programs/`}
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#254C8F] transition hover:bg-blue-50"
            >
              {content.Programs.Button}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-3 shadow-2xl">
            <video
              aria-label={content.Hero.VideoLabel}
              controls
              playsInline
              preload="metadata"
              className="aspect-video w-full rounded-2xl bg-black object-cover"
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      {/* Educational programs */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-extrabold text-[#10254D] md:text-4xl">
            {content.Programs.Title}
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            {content.Programs.Description}
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {content.Programs.Items.map((name: string, index: number) => {
            const Icon = programIcons[index] ?? BookOpen;

            return (
              <Link
                key={name}
                href={`/${lang}/abiturients/programs/`}
                className="group flex min-h-[138px] items-start justify-between gap-4 rounded-2xl border border-[#DCE5F2] bg-[#F7FAFF] p-6 transition hover:-translate-y-1 hover:border-[#304C9C]/40 hover:bg-[#EAF2FF] hover:shadow-md"
              >
                <div>
                  <Icon className="h-8 w-8 text-[#304C9C]" aria-hidden="true" />

                  <h3 className="mt-5 text-xl font-bold text-[#10254D]">
                    {name}
                  </h3>
                </div>

                <ArrowRight
                  className="h-5 w-5 shrink-0 text-[#304C9C] transition group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>

        <p className="mt-5 text-sm text-slate-500">{content.Programs.Note}</p>
      </section>

      {/* Vision and Mission */}
      <section className="bg-[#F3F7FD] px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-[#DCE5F2] bg-white p-7 shadow-sm md:p-10">
            <Globe2 className="h-9 w-9 text-[#304C9C]" aria-hidden="true" />

            <h2 className="mt-5 text-2xl font-extrabold text-[#10254D]">
              {content.Vision.Title}
            </h2>

            <p className="mt-5 whitespace-pre-line leading-8 text-slate-700">
              {content.Vision.Text}
            </p>
          </article>

          <article className="rounded-3xl bg-[#304C9C] p-7 text-white shadow-lg md:p-10">
            <GraduationCap
              className="h-9 w-9 text-blue-100"
              aria-hidden="true"
            />

            <h2 className="mt-5 text-2xl font-extrabold">
              {content.Mission.Title}
            </h2>

            <p className="mt-5 leading-8 text-white/90">
              {content.Mission.Text}
            </p>
          </article>
        </div>
      </section>

      {/* Strategic goals */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="flex items-start gap-4">
          <Target
            className="mt-1 h-8 w-8 shrink-0 text-[#304C9C]"
            aria-hidden="true"
          />

          <h2 className="text-3xl font-extrabold text-[#10254D] md:text-4xl">
            {content.Goals.Title}
          </h2>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {content.Goals.Items.map((goal: string, index: number) => (
            <article
              key={index}
              className="rounded-3xl border border-[#DCE5F2] bg-white p-6 shadow-sm md:p-8"
            >
              <span className="inline-flex items-center gap-3 text-sm font-bold text-[#304C9C]">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF3FC] text-lg">
                  {index + 1}
                </span>
                {content.Goals.ItemLabel} {index + 1}
              </span>

              <p className="mt-5 leading-8 text-slate-700">
                {goal.replace(/^\d+\.\s*/, "")}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Development */}
      <section className="bg-[#F3F7FD] px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-extrabold text-[#10254D] md:text-4xl">
            {content.Development.Title}
          </h2>

          <p className="mt-4 max-w-4xl leading-8 text-slate-600">
            {content.Development.Description}
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {content.Development.Items.map((item: string, index: number) => (
              <div
                key={item}
                className="rounded-2xl border border-[#DCE5F2] bg-white p-6 shadow-sm"
              >
                <div className="mb-4 text-xl font-extrabold text-[#304C9C]">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <h3 className="text-lg font-bold text-[#10254D]">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning outcomes */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="rounded-3xl border border-dashed border-[#B7C8E4] bg-[#F7FAFF] p-7 md:p-9">
          <h2 className="text-2xl font-extrabold text-[#10254D]">
            {content.Outcomes.Title}
          </h2>

          <p className="mt-3 max-w-4xl leading-8 text-slate-600">
            {content.Outcomes.Description}
          </p>

          <Link
            href={`/${lang}/abiturients/programs/`}
            className="mt-5 inline-flex items-center gap-2 font-bold text-[#304C9C] hover:underline"
          >
            {content.Outcomes.Button}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#10254D] px-4 py-16 text-white sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-extrabold">{content.CTA.Title}</h2>

            <p className="mt-3 text-white/80">{content.CTA.Description}</p>
          </div>

          <Link
            href={`/${lang}/abiturients/`}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-[#10254D] transition hover:bg-blue-50"
          >
            {content.CTA.Button}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
