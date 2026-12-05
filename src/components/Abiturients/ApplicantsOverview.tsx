import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  FileText,
  Globe2,
  MapPin,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import ProgramsCatalog from "./ProgramsCatalog";

type Lang = "en" | "ru" | "kg";

export default function ApplicantsOverview({
  lang,
  messages,
}: {
  lang: Lang;
  messages: any;
}) {
  const data = messages.Abiturients.Rebuild;
  const base = `/${lang}/abiturients`;
  const quickLinks = [
    {
      icon: BookOpenCheck,
      label: data.Quick.Rules,
      href: `${base}/rules-for-docs`,
    },
    {
      icon: FileText,
      label: data.Quick.Documents,
      href: `${base}/documents-for-applying`,
    },
    { icon: ShieldCheck, label: data.Quick.Visa, href: `${base}/visa` },
    {
      icon: UsersRound,
      label: data.Quick.Admission,
      href: `${base}/admission-office`,
    },
  ];

  return (
    <div className="pb-20">
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#0F2149] via-[#1F3D7D] to-[#304C9C] px-5 py-20 text-white sm:px-8 lg:py-28">
        <div className="pointer-events-none absolute -right-32 -top-48 h-[520px] w-[520px] rounded-full border border-white/10 bg-white/[0.035]" />
        <div className="pointer-events-none absolute -bottom-48 right-20 h-[440px] w-[440px] rounded-full border border-white/10 bg-white/[0.025]" />
        <div className="relative mx-auto max-w-6xl">
          <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold tracking-wide text-white/90">
            {data.Hero.Eyebrow}
          </span>
          <h1 className="mt-7 max-w-4xl text-4xl font-extrabold leading-[1.13] tracking-tight sm:text-5xl lg:text-6xl">
            {data.Hero.Title}
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-white/80 sm:text-lg">
            {data.Hero.Description}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#programs"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#0F2149] transition-colors hover:bg-white/90"
            >
              {data.Hero.ProgramsButton}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href={`${base}/rules-for-docs`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/35 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
            >
              {data.Hero.RulesButton}
            </Link>
          </div>
          <p className="mt-9 max-w-3xl border-l-2 border-white/50 pl-4 text-sm font-medium leading-7 text-white/70 sm:text-base">
            {data.Hero.Tagline}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">
            {data.Audience.Eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F2149] sm:text-4xl">
            {data.Audience.Title}
          </h2>
          <p className="mt-4 text-base leading-8 text-slate-600">
            {data.Audience.Description}
          </p>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          <article className="flex flex-col rounded-[1.75rem] border border-[#DFE6F2] bg-white p-7 shadow-sm sm:p-9">
            <MapPin className="h-9 w-9 text-[#304C9C]" aria-hidden="true" />
            <h3 className="mt-5 text-2xl font-bold text-[#0F2149]">
              {data.Audience.Local.Title}
            </h3>
            <p className="mt-3 flex-1 text-base leading-8 text-slate-600">
              {data.Audience.Local.Description}
            </p>
            <Link
              href={`${base}/admission-office`}
              className="mt-6 inline-flex items-center gap-2 self-start font-bold text-[#304C9C] hover:underline"
            >
              {data.Audience.Local.Button}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>
          <article className="flex flex-col rounded-[1.75rem] border border-[#DFE6F2] bg-white p-7 shadow-sm sm:p-9">
            <Globe2 className="h-9 w-9 text-[#304C9C]" aria-hidden="true" />
            <h3 className="mt-5 text-2xl font-bold text-[#0F2149]">
              {data.Audience.Foreign.Title}
            </h3>
            <p className="mt-3 flex-1 text-base leading-8 text-slate-600">
              {data.Audience.Foreign.Description}
            </p>
            <Link
              href={`${base}/rules-for-docs`}
              className="mt-6 inline-flex items-center gap-2 self-start font-bold text-[#304C9C] hover:underline"
            >
              {data.Audience.Foreign.Button}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:py-20">
        <ProgramsCatalog lang={lang} data={data.Programs} />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <h2 className="text-3xl font-extrabold tracking-tight text-[#0F2149] sm:text-4xl">
          {data.Quick.Title}
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
          {data.Quick.Description}
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickLinks.map(({ icon: Icon, href, label }) => (
            <Link
              key={href}
              href={href}
              className="group flex min-h-[145px] flex-col justify-between rounded-2xl border border-[#DFE6F2] bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-[#304C9C]/40 hover:shadow-md"
            >
              <Icon className="h-7 w-7 text-[#304C9C]" aria-hidden="true" />
              <span className="flex items-center justify-between gap-3 text-sm font-bold text-[#0F2149] sm:text-base">
                {label}
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-4 rounded-[2rem] bg-[#304C9C] px-6 py-10 text-white sm:mx-6 sm:px-10 lg:mx-auto lg:max-w-7xl lg:px-14 lg:py-14">
        <h2 className="max-w-3xl text-2xl font-extrabold tracking-tight sm:text-4xl">
          {data.Contact.Title}
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-white/80">
          {data.Contact.Description}
        </p>
        <Link
          href={`${base}/admission-office`}
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#304C9C] hover:bg-white/90"
        >
          {data.Contact.Button}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
