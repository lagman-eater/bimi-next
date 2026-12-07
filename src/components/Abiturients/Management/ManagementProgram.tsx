"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Eye,
  HeartPulse,
  Layers,
  Megaphone,
  Target,
  WalletCards,
} from "lucide-react";
import DocumentPlaceholder from "./DocumentPlaceholder";
import { Lang, ManagementContent, ManagementProfileSlug } from "../../../../data/management";

const tabs = ["overview", "profiles", "documents", "resources"] as const;
type Tab = (typeof tabs)[number];
const detailSections = ["mission", "vision", "goals", "tasks", "competencies", "outcomes"] as const;
type DetailSection = (typeof detailSections)[number];

const detailsIcons = [Target, Eye, Award, ClipboardList, Layers, BookOpen] as const;
const profileCards: { key: ManagementProfileSlug; icon: typeof HeartPulse }[] = [
  { key: "healthcare", icon: HeartPulse },
  { key: "finance", icon: WalletCards },
  { key: "business", icon: BriefcaseBusiness },
  { key: "marketing", icon: Megaphone },
];

export default function ManagementProgram({
  lang,
  data,
}: {
  lang: Lang;
  data: ManagementContent;
}) {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [activeDetail, setActiveDetail] = useState<DetailSection>("mission");
  const [openTask, setOpenTask] = useState<number | null>(null);
  const ui = data.ui;
  const base = `/${lang}/abiturients/programs`;

  return (
    <div className="min-w-0 bg-gradient-to-b from-[#F3F7FD] to-white pb-20">
      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        <Link
          href={base}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#304C9C] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {ui.backToPrograms}
        </Link>
      </div>

      <header className="mx-auto max-w-6xl px-4 pt-7 sm:px-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#10254D] via-[#244B91] to-[#5B8FD3] p-7 text-white shadow-xl sm:p-10 lg:p-14">
          <div aria-hidden="true" className="pointer-events-none absolute -right-14 -top-16 h-72 w-72 rounded-full border-[32px] border-white/10" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 right-20 h-64 w-64 rounded-full bg-white/5 blur-2xl" />
          <div className="relative max-w-3xl">
            <p className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold tracking-wide text-white/95">
              {ui.code}
            </p>
            <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              {ui.title}
            </h1>
            <p className="mt-4 text-lg font-bold text-blue-100 sm:text-2xl">
              {ui.tagline}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
              {ui.summary}
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {ui.facts.map((fact) => (
            <div key={fact.label} className="rounded-2xl border border-[#DFE6F2] bg-white px-4 py-5 shadow-sm sm:px-6">
              <p className="text-sm text-slate-500">{fact.label}</p>
              <p className="mt-2 text-lg font-extrabold text-[#0F2149]">{fact.value}</p>
            </div>
          ))}
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div role="tablist" aria-label={ui.program} className="mt-9 flex gap-2 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              id={`management-tab-${tab}`}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              aria-controls="management-panel"
              onClick={() => setActiveTab(tab)}
              className={`shrink-0 rounded-xl border px-4 py-3 text-sm font-bold transition sm:px-6 ${
                activeTab === tab
                  ? "border-[#304C9C] bg-[#304C9C] text-white shadow-sm"
                  : "border-[#DDE6F3] bg-white text-[#304C9C] hover:bg-[#EAF0FA]"
              }`}
            >
              {ui.tabs[tab]}
            </button>
          ))}
        </div>

        <main
          id="management-panel"
          role="tabpanel"
          aria-labelledby={`management-tab-${activeTab}`}
          className="pt-9"
        >
          {activeTab === "overview" && (
            <div className="space-y-9">
              <section className="rounded-[1.75rem] border border-[#E0E7F2] bg-white p-6 shadow-sm sm:p-9">
                <h2 className="text-2xl font-extrabold text-[#0F2149] sm:text-3xl">{ui.introTitle}</h2>
                <div className="mt-5 space-y-4 text-base leading-8 text-slate-700">
                  {data.overview.intro.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="mb-5 text-2xl font-extrabold text-[#0F2149] sm:text-3xl">{ui.sectionSelect}</h2>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {detailSections.map((section, i) => {
                    const Icon = detailsIcons[i];
                    return (
                      <button
                        key={section}
                        type="button"
                        aria-pressed={activeDetail === section}
                        onClick={() => {
                          setActiveDetail(section);
                          setOpenTask(null);
                        }}
                        className={`group flex min-h-[104px] items-center gap-4 rounded-2xl border p-5 text-left transition ${
                          activeDetail === section
                            ? "border-[#304C9C] bg-[#EAF0FA] shadow-sm"
                            : "border-[#DDE6F3] bg-white hover:border-[#304C9C]/50 hover:shadow-md"
                        }`}
                      >
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#DDEBFA] text-[#304C9C]">
                          <Icon aria-hidden="true" className="h-6 w-6" />
                        </span>
                        <span className="min-w-0 flex-1 text-base font-bold text-[#0F2149]">{ui.sections[section]}</span>
                        <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-[#304C9C] transition group-hover:translate-x-0.5" />
                      </button>
                    );
                  })}
                </div>
                <div className="mt-5 rounded-[1.75rem] border border-[#DDE6F3] bg-white p-6 shadow-sm sm:p-9">
                  <h3 className="text-xl font-extrabold text-[#0F2149] sm:text-2xl">{ui.sections[activeDetail]}</h3>
                  {activeDetail === "mission" || activeDetail === "vision" ? (
                    <p className="mt-5 whitespace-pre-line text-base leading-8 text-slate-700">{data.overview[activeDetail]}</p>
                  ) : activeDetail === "goals" ? (
                    <div className="mt-5 space-y-4">
                      {data.overview.goals.map((goal, index) => (
                        <article key={index} className="flex gap-4 rounded-xl bg-[#F5F8FD] p-4 sm:p-5">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#304C9C] text-sm font-bold text-white">{index + 1}</span>
                          <p className="text-base leading-8 text-slate-700">{goal}</p>
                        </article>
                      ))}
                    </div>
                  ) : activeDetail === "tasks" ? (
                    <div className="mt-5">
                      <p className="mb-5 text-sm leading-7 text-slate-600">{ui.tasksDescription}</p>
                      <div className="space-y-2">
                        {data.overview.tasks.map((task, index) => {
                          const isOpen = openTask === index;
                          return (
                            <div key={index} className="overflow-hidden rounded-xl border border-[#DDE6F3] bg-[#F8FAFE]">
                              <button
                                type="button"
                                aria-expanded={isOpen}
                                aria-controls={`management-task-${index}`}
                                onClick={() => setOpenTask(isOpen ? null : index)}
                                className="flex w-full items-center gap-4 px-4 py-4 text-left hover:bg-[#EDF3FC] sm:px-5"
                              >
                                <span className="shrink-0 font-black tabular-nums text-[#304C9C]">{String(index + 1).padStart(2, "0")}</span>
                                <span className="flex-1 text-sm font-bold leading-6 text-[#0F2149] sm:text-base">{task.title}</span>
                                <ChevronDown aria-hidden="true" className={`h-5 w-5 shrink-0 text-[#304C9C] transition-transform ${isOpen ? "rotate-180" : ""}`} />
                              </button>
                              {isOpen && (
                                <div id={`management-task-${index}`} className="border-t border-[#DDE6F3] bg-white px-5 py-5 text-sm leading-8 text-slate-700 sm:px-7 sm:text-base">
                                  {task.body}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <p className="mt-5 text-base leading-8 text-slate-600">{ui.awaitingInformation}</p>
                  )}
                </div>
              </section>
            </div>
          )}

          {activeTab === "profiles" && (
            <section>
              <h2 className="max-w-3xl text-2xl font-extrabold text-[#0F2149] sm:text-3xl">{ui.profilesTitle}</h2>
              <div className="mt-7 grid gap-5 md:grid-cols-2">
                {profileCards.map(({ key, icon: Icon }, index) => (
                  <article key={key} className="flex flex-col justify-between rounded-[1.75rem] border border-[#DDE6F3] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-8">
                    <div>
                      <div className="mb-5 flex items-center justify-between">
                        <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#EAF0FA] text-[#304C9C]">
                          <Icon aria-hidden="true" className="h-7 w-7" />
                        </span>
                        <span className="text-4xl font-black text-[#D9E5F5]">0{index + 1}</span>
                      </div>
                      <h3 className="text-xl font-extrabold text-[#0F2149]">{data.profiles[key].title}</h3>
                      <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">{data.profiles[key].tagline}</p>
                    </div>
                    <Link href={`${base}/management/${key}`} className="mt-7 inline-flex items-center gap-2 self-start text-sm font-bold text-[#304C9C] hover:underline">
                      {ui.learnMore} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          )}

          {activeTab === "documents" && (
            <section>
              <h2 className="text-2xl font-extrabold text-[#0F2149] sm:text-3xl">{ui.tabs.documents}</h2>
              <p className="mt-3 max-w-4xl text-base leading-8 text-slate-600">{ui.documentsIntro}</p>
              <div className="mt-7 grid gap-4 md:grid-cols-2">
                {data.documents.map((item) => (
                  <DocumentPlaceholder key={item} label={item} status={ui.documentPlaceholder} />
                ))}
              </div>
            </section>
          )}

          {activeTab === "resources" && (
            <section>
              <h2 className="text-2xl font-extrabold text-[#0F2149] sm:text-3xl">{ui.tabs.resources}</h2>
              <p className="mt-3 max-w-4xl text-base leading-8 text-slate-600">{ui.resourcesIntro}</p>
              <div className="mt-7 grid gap-4 md:grid-cols-2">
                {data.resources.map((item) => (
                  <div key={item} className="flex min-h-[120px] items-start gap-4 rounded-2xl border border-[#DDE6F3] bg-white p-5 shadow-sm">
                    <CheckCircle2 aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-[#304C9C]" />
                    <div>
                      <h3 className="text-base font-bold text-[#0F2149]">{item}</h3>
                      <p className="mt-2 text-sm text-slate-500">{ui.resourcesPlaceholder}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-[1.75rem] bg-[#0F2149] p-6 text-white sm:p-9">
          <p className="text-xl font-bold">{ui.contact}</p>
          <Link href={`/${lang}/abiturients/admission-office`} className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#304C9C] hover:bg-blue-50">
            {ui.contactButton} <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
