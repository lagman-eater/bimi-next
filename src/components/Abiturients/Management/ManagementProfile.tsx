import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, BriefcaseBusiness, CheckCircle2, GraduationCap } from "lucide-react";
import type { Lang, ManagementContent, ManagementProfileSlug } from "@/data/management";
import DocumentPlaceholder from "./DocumentPlaceholder";

function ItemList({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-sm leading-7 text-slate-700 sm:text-base">
          <CheckCircle2 aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-[#304C9C]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ManagementProfile({
  lang,
  data,
  slug,
}: {
  lang: Lang;
  data: ManagementContent;
  slug: ManagementProfileSlug;
}) {
  const p = data.profiles[slug];
  const ui = data.ui;
  const base = `/${lang}/abiturients/programs`;

  return (
    <div className="min-w-0 bg-gradient-to-b from-[#F3F7FD] to-white pb-20">
      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#304C9C]">
          <Link href={base} className="hover:underline">{ui.backToPrograms}</Link>
          <span aria-hidden="true">/</span>
          <Link href={`${base}/management`} className="hover:underline">{ui.backToManagement}</Link>
        </div>
        <Link href={`${base}/management`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#304C9C] hover:underline">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" /> {ui.backToManagement}
        </Link>
      </div>

      <header className="mx-auto max-w-6xl px-4 pt-7 sm:px-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#10254D] to-[#426DAE] px-6 py-12 text-white sm:px-10 sm:py-16">
          <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold">{ui.program} · {ui.code}</span>
          <h1 className="mt-6 max-w-4xl text-3xl font-black tracking-tight sm:text-5xl">{p.title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/85 sm:text-xl">{p.tagline}</p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-7 px-4 pt-8 sm:px-6">
        <section className="rounded-[1.75rem] border border-[#DDE6F3] bg-white p-6 shadow-sm sm:p-9">
          <h2 className="text-2xl font-extrabold text-[#0F2149]">{ui.profileAbout}</h2>
          <p className="mt-5 text-base leading-8 text-slate-700">{p.about}</p>
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-[1.75rem] border border-[#DDE6F3] bg-white p-6 shadow-sm sm:p-9">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF0FA] text-[#304C9C]">
              <GraduationCap aria-hidden="true" className="h-6 w-6" />
            </div>
            <h2 className="text-2xl font-extrabold text-[#0F2149]">{ui.youWillLearn}</h2>
            <ItemList items={p.learn} />
          </section>
          <section className="rounded-[1.75rem] border border-[#DDE6F3] bg-white p-6 shadow-sm sm:p-9">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF0FA] text-[#304C9C]">
              <BookOpen aria-hidden="true" className="h-6 w-6" />
            </div>
            <h2 className="text-2xl font-extrabold text-[#0F2149]">{ui.youWillStudy}</h2>
            <ItemList items={p.study} />
          </section>
        </div>

        <section className="rounded-[1.75rem] border border-[#DDE6F3] bg-white p-6 shadow-sm sm:p-9">
          <h2 className="text-2xl font-extrabold text-[#0F2149]">{ui.practice}</h2>
          <p className="mt-5 text-base leading-8 text-slate-700">{p.practice}</p>
        </section>

        <section className="rounded-[1.75rem] border border-[#DDE6F3] bg-white p-6 shadow-sm sm:p-9">
          <div className="mb-4 flex items-center gap-3">
            <BriefcaseBusiness aria-hidden="true" className="h-7 w-7 text-[#304C9C]" />
            <h2 className="text-2xl font-extrabold text-[#0F2149]">{ui.career}</h2>
          </div>
          <div className="overflow-hidden rounded-xl border border-[#DDE6F3]">
            <div className="grid grid-cols-1 gap-1 bg-[#304C9C] px-5 py-4 text-sm font-bold text-white sm:grid-cols-2 sm:gap-5">
              <span>{ui.careerPlace}</span><span className="hidden sm:block">{ui.careerRole}</span>
            </div>
            {p.careers.map((career, index) => (
              <div key={index} className={`grid grid-cols-1 gap-2 px-5 py-5 text-sm leading-7 text-slate-700 sm:grid-cols-2 sm:gap-5 sm:text-base ${index % 2 === 0 ? "bg-[#F5F8FD]" : "bg-white"}`}>
                <div className="font-semibold text-[#0F2149]">{career.place}</div>
                <div>{career.role}</div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-extrabold text-[#0F2149]">{ui.profileDocuments}</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {data.profileDocuments.map((item) => (
              <DocumentPlaceholder key={item} label={item} status={ui.documentPlaceholder} />
            ))}
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[1.75rem] bg-[#0F2149] p-6 text-white sm:p-9">
          <p className="text-xl font-bold">{ui.contact}</p>
          <Link href={`/${lang}/abiturients/admission-office`} className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#304C9C] hover:bg-blue-50">
            {ui.contactButton} <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </main>
    </div>
  );
}
