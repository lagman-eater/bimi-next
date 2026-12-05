import { AlertCircle, BookOpenCheck, CheckCircle2 } from "lucide-react";

export default function RulesForDocs({ messages }: { messages: any }) {
  const data = messages.Abiturients.Rules;

  return (
    <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="mb-10">
        <BookOpenCheck
          className="mb-5 h-10 w-10 text-[#304C9C]"
          aria-hidden="true"
        />
        <h1 className="text-3xl font-extrabold tracking-tight text-[#0F2149] sm:text-5xl">
          {data.Title}
        </h1>
      </div>

      <div className="rounded-[1.75rem] border border-[#DFE6F2] bg-white p-6 shadow-sm sm:p-9">
        <div className="space-y-5">
          {data.List1.map((text: string, index: number) => (
            <p key={index} className="text-base leading-8 text-slate-700">
              {text}
            </p>
          ))}
        </div>

        <ul className="mt-8 grid gap-3 sm:grid-cols-3">
          {data.List2.map((item: string, index: number) => (
            <li
              key={index}
              className="flex items-start gap-3 rounded-2xl bg-[#F5F7FC] p-4 text-sm font-semibold leading-7 text-[#0F2149]"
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

      <div className="mt-6 rounded-[1.75rem] border border-[#C9D9F2] bg-[#EAF0FA] p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <AlertCircle
            className="mt-1 h-6 w-6 shrink-0 text-[#304C9C]"
            aria-hidden="true"
          />
          <p className="text-base font-bold leading-8 text-[#0F2149]">
            {data.TextBlue}
          </p>
        </div>
        <ul className="mt-5 space-y-3 pl-9">
          {data.List3.map((text: string, index: number) => (
            <li key={index} className="text-base leading-8 text-slate-700">
              {text}
            </li>
          ))}
        </ul>
        <p className="mt-6 border-t border-[#304C9C]/15 pt-5 text-base font-bold leading-8 text-[#0F2149]">
          {data.TextBlack}
        </p>
      </div>
    </section>
  );
}
