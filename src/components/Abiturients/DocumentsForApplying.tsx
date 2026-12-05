import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText, Info } from "lucide-react";

type Lang = "en" | "ru" | "kg";

export default function DocumentsForApplying({
  messages,
  lang,
}: {
  messages: any;
  lang: Lang;
}) {
  const data = messages.Abiturients.Docs;
  const contacts = messages.Abiturients.Rebuild.Office;
  const firstItems = Object.values(data.Upper.List) as string[];

  return (
    <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="mb-10">
        <FileText
          className="mb-5 h-10 w-10 text-[#304C9C]"
          aria-hidden="true"
        />
        <h1 className="text-3xl font-extrabold tracking-tight text-[#0F2149] sm:text-5xl">
          {data.Upper.Title}
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600">
          {data.Upper.Text}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[1.75rem] border border-[#DFE6F2] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="mb-6 text-xl font-bold text-[#0F2149]">
            {messages.Abiturients.Tabs.Documents}
          </h2>
          <ul className="space-y-5">
            {firstItems.map((item, index) => (
              <li
                key={index}
                className="flex items-start gap-3 text-base leading-8 text-slate-700"
              >
                <CheckCircle2
                  className="mt-1 h-5 w-5 shrink-0 text-[#304C9C]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[1.75rem] border border-[#DFE6F2] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="mb-6 text-xl font-bold leading-8 text-[#0F2149]">
            {data.Middle.Title}
          </h2>
          <ul className="space-y-5">
            {data.Middle.List.map((item: string, index: number) => (
              <li
                key={index}
                className="flex items-start gap-3 text-base leading-8 text-slate-700"
              >
                <CheckCircle2
                  className="mt-1 h-5 w-5 shrink-0 text-[#304C9C]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#C9D9F2] bg-[#EAF0FA] p-6">
        <Info
          className="mt-1 h-5 w-5 shrink-0 text-[#304C9C]"
          aria-hidden="true"
        />
        <p className="text-base font-semibold leading-8 text-[#0F2149]">
          {data.Middle.TextBlack}
        </p>
      </div>

      <div className="mt-10 rounded-[1.75rem] bg-[#304C9C] p-7 text-white sm:p-10">
        <h2 className="text-2xl font-extrabold">{contacts.ContactTitle}</h2>
        <p className="mt-3 text-base leading-8 text-white/80">
          {contacts.ContactText}
        </p>
        <Link
          href={`/${lang}/contacts`}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#304C9C] hover:bg-white/90"
        >
          {contacts.ContactButton}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
