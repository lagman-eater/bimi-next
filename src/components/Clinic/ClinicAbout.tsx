import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  GraduationCap,
  HeartPulse,
  Hospital,
  MapPin,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type ClinicAboutProps = {
  messages: any;
  lang: Lang;
};

const clinicFacts = {
  ru: [
    {
      label: "Койки",
      value: "26",
      description: "15 стационар · 5 ПИТ · 6 дневной",
    },
    {
      label: "Направления",
      value: "9",
      description: "медицинских профилей",
    },
    {
      label: "Лицензия",
      value: "№ НГМУ 4402",
      description: "от 08.12.2023 г. · бессрочная",
    },
    {
      label: "Система качества",
      value: "ISO",
      description: "ISO 9001:2015 · ISO 7101:2023",
    },
  ],
  en: [
    {
      label: "Beds",
      value: "26",
      description: "15 inpatient · 5 ICU · 6 day-care",
    },
    {
      label: "Departments",
      value: "9",
      description: "medical profiles",
    },
    {
      label: "License",
      value: "№ НГМУ 4402",
      description: "dated 08.12.2023 · unlimited",
    },
    {
      label: "Quality system",
      value: "ISO",
      description: "ISO 9001:2015 · ISO 7101:2023",
    },
  ],
  kg: [
    {
      label: "Койкалар",
      value: "26",
      description: "15 стационар · 5 ПИТ · 6 күндүзгү",
    },
    {
      label: "Багыттар",
      value: "9",
      description: "медициналык профиль",
    },
    {
      label: "Лицензия",
      value: "№ НГМУ 4402",
      description: "08.12.2023-ж. · мөөнөтсүз",
    },
    {
      label: "Сапат системасы",
      value: "ISO",
      description: "ISO 9001:2015 · ISO 7101:2023",
    },
  ],
};

export default function ClinicAbout({ messages, lang }: ClinicAboutProps) {
  const dict = messages.Clinic.About;
  const facts = clinicFacts[lang];

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background">
      <div className="pointer-events-none absolute left-1/2 top-20 z-0 h-[420px] w-[min(92vw,900px)] -translate-x-1/2 opacity-[0.035] md:top-32 md:h-[520px]">
        <Image
          src="/images/bimi-clinic.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-contain"
        />
      </div>

      <section className="relative z-10 overflow-hidden px-4 py-16 md:py-24">
        <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

        <div className="container relative mx-auto">
          <div className="overflow-hidden rounded-[2rem] border border-border bg-[#0F2149] shadow-lg shadow-primary/10">
            <div className="grid items-stretch lg:grid-cols-[1.05fr_0.95fr]">
              <div className="p-6 text-white md:p-10 lg:p-12">
                <p className="mb-5 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white/90 shadow-sm backdrop-blur">
                  {dict.Hero.Eyebrow}
                </p>

                <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight md:text-6xl">
                  {dict.Hero.Title}
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
                  {dict.Hero.Description}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link
                    href={`/${lang}/clinic/licenses`}
                    className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-bold text-[#304C9C] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    {dict.Hero.LicensesButton}
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>

                  <Link
                    href={`/${lang}/clinic/iso`}
                    className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-bold text-white shadow-sm backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/15 hover:shadow-md"
                  >
                    {dict.Hero.IsoButton}
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              <div className="relative flex min-h-[280px] items-center justify-center bg-white/5 p-6 md:min-h-[360px] md:p-10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.16),transparent_60%)]" />

                <div className="relative w-full max-w-xl rounded-[2rem] border border-white/15 bg-white p-6 shadow-2xl md:p-8">
                  <div className="relative aspect-[16/9]">
                    <Image
                      src="/images/bimi-clinic.png"
                      alt={dict.Hero.Title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 520px"
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {facts.map((fact) => (
                <div key={fact.label} className="bg-white/[0.04] p-5 md:p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/55">
                    {fact.label}
                  </p>

                  <div className="mt-3 text-3xl font-extrabold text-white">
                    {fact.value}
                  </div>

                  <p className="mt-2 text-sm leading-6 text-white/65">
                    {fact.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 px-4 pb-20">
        <div className="container mx-auto">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <section className="rounded-[2rem] border border-border bg-background/90 p-6 shadow-sm backdrop-blur md:p-8">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-primary/10 text-primary">
                <HeartPulse className="h-8 w-8" />
              </div>

              <h2 className="mb-5 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                {dict.MedicalCare.Title}
              </h2>

              <ul className="grid gap-3 sm:grid-cols-2">
                {dict.MedicalCare.Items.map((item: string, index: number) => (
                  <li
                    key={index}
                    className="flex min-w-0 gap-3 rounded-2xl bg-primary/5 p-4 text-sm leading-6 text-muted-foreground md:text-base"
                  >
                    <Stethoscope className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="min-w-0 break-words [overflow-wrap:anywhere]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-[2rem] border border-border bg-background/90 p-6 shadow-sm backdrop-blur md:p-8">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-primary/10 text-primary">
                <GraduationCap className="h-8 w-8" />
              </div>

              <h2 className="mb-5 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                {dict.Education.Title}
              </h2>

              <ul className="space-y-4">
                {dict.Education.Items.map((item: string, index: number) => (
                  <li
                    key={index}
                    className="flex gap-3 text-sm leading-7 text-muted-foreground md:text-base"
                  >
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="mx-auto mt-8 grid max-w-6xl gap-5 md:grid-cols-2">
            <Link
              href={`/${lang}/clinic/licenses`}
              className="group rounded-[2rem] border border-border bg-background/90 p-6 shadow-sm backdrop-blur transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5 hover:shadow-md md:p-8"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                <ShieldCheck className="h-7 w-7" />
              </div>

              <h3 className="mb-3 text-2xl font-bold tracking-tight text-foreground group-hover:text-primary">
                {dict.BottomCards.Licenses.Title}
              </h3>

              <p className="mb-6 text-sm leading-7 text-muted-foreground md:text-base">
                {dict.BottomCards.Licenses.Description}
              </p>

              <div className="inline-flex items-center gap-2 rounded-2xl bg-[#304C9C] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 group-hover:bg-[#263f86]">
                {dict.BottomCards.Licenses.Button}
                <ArrowRight className="h-4 w-4" />
              </div>
            </Link>

            <Link
              href={`/${lang}/clinic/iso`}
              className="group rounded-[2rem] border border-border bg-background/90 p-6 shadow-sm backdrop-blur transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5 hover:shadow-md md:p-8"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                <CheckCircle2 className="h-7 w-7" />
              </div>

              <h3 className="mb-3 text-2xl font-bold tracking-tight text-foreground group-hover:text-primary">
                {dict.BottomCards.Iso.Title}
              </h3>

              <p className="mb-6 text-sm leading-7 text-muted-foreground md:text-base">
                {dict.BottomCards.Iso.Description}
              </p>

              <div className="inline-flex items-center gap-2 rounded-2xl bg-[#304C9C] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 group-hover:bg-[#263f86]">
                {dict.BottomCards.Iso.Button}
                <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
