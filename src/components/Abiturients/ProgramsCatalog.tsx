import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BriefcaseBusiness,
  GraduationCap,
  Laptop2,
  Mountain,
  Stethoscope,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type ProgramKey = "Medicine" | "Management" | "Tourism" | "IT";

type ProgramContent = {
  Title: string;
  Description: string;
};

type ProgramsData = {
  Eyebrow: string;
  Title: string;
  Description: string;
  Details: string;
  Consult: string;
  ComingSoon: string;
  Footer: string;
  Medicine: ProgramContent;
  Management: ProgramContent;
  Tourism: ProgramContent;
  IT: ProgramContent;
};

const cards = [
  {
    key: "Medicine",
    icon: Stethoscope,
    tint: "bg-sky-50 text-sky-700",
    index: "01",
  },
  {
    key: "Management",
    icon: BriefcaseBusiness,
    tint: "bg-indigo-50 text-indigo-700",
    index: "02",
  },
  {
    key: "Tourism",
    icon: Mountain,
    tint: "bg-teal-50 text-teal-700",
    index: "03",
  },
  {
    key: "IT",
    icon: Laptop2,
    tint: "bg-slate-100 text-slate-600",
    index: "04",
  },
] as const;

export default function ProgramsCatalog({
  lang,
  data,
}: {
  lang: Lang;
  data: ProgramsData;
}) {
  return (
    <section id="programs" className="mx-auto max-w-7xl scroll-mt-40">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-primary">
        {data.Eyebrow}
      </p>
      <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-[#0F2149] sm:text-4xl lg:text-5xl">
        {data.Title}
      </h2>
      <p className="mt-5 max-w-4xl text-base leading-8 text-slate-600 sm:text-lg">
        {data.Description}
      </p>

      <div className="mt-9 grid gap-5 md:grid-cols-2">
        {cards.map(({ key, icon: Icon, tint, index }) => {
          const program = data[key as ProgramKey];
          const isPlanned = key === "IT";
          const href =
            key === "Medicine"
              ? `/${lang}/education/program`
              : key === "Management"
              ? `/${lang}/abiturients/programs/management`
              : `/${lang}/abiturients/admission-office`;

          return (
            <article
              key={key}
              className="group relative flex min-h-[225px] flex-col justify-between overflow-hidden rounded-[1.75rem] border border-[#DFE6F2] bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg sm:p-7"
            >
              <span className="pointer-events-none absolute -bottom-7 -right-6 select-none text-[9rem] font-black leading-none text-[#304C9C]/[0.035]">
                {index}
              </span>
              <div
                  data-program-cover
                  className={"relative mb-5 flex aspect-[16/7] items-center justify-center overflow-hidden rounded-2xl " + tint}
                >
                  {key === "Medicine" ? (
                    <Image
                      src={"/images/home-page/car1.png"}
                      alt={program.Title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  ) : (
                    <Icon
                      className="h-16 w-16 opacity-70"
                      aria-hidden="true"
                    />
                  )}
                </div>
  
                <div className="relative flex items-start gap-4">
                <span
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${tint}`}
                >
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-xl font-bold tracking-tight text-[#0F2149] sm:text-2xl">
                    {program.Title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600 sm:text-base">
                    {program.Description}
                  </p>
                </div>
              </div>
              <div className="relative mt-7 flex justify-end">
                {isPlanned ? (
                  <span className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-600">
                    {data.ComingSoon}
                  </span>
                ) : (
                  <Link
                    href={href}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#304C9C]/20 px-4 py-2.5 text-sm font-semibold text-[#304C9C] transition-colors hover:bg-[#304C9C] hover:text-white"
                  >
                    {key === "Medicine" || key === "Management"
                      ? data.Details
                      : data.Consult}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-6 flex items-center gap-3 rounded-2xl bg-[#EAF0FA] px-5 py-4 text-sm leading-7 text-[#304C9C] sm:text-base">
        <GraduationCap className="h-6 w-6 shrink-0" aria-hidden="true" />
        <p>{data.Footer}</p>
      </div>
    </section>
  );
}
