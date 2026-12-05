import Link from "next/link";
import { ArrowRight, Wallet } from "lucide-react";
import { getDictionary } from "../../dictionaries";

export default async function TuitionFeesPage({
  params: { lang },
}: {
  params: { lang: "en" | "ru" | "kg" };
}) {
  const messages = await getDictionary(lang);
  const dict = messages.Abiturients.Rebuild.Tuition;

  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-24">
      <div className="rounded-[2rem] border border-[#DFE6F2] bg-white p-8 shadow-sm sm:p-12">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF0FA] text-[#304C9C]">
          <Wallet className="h-7 w-7" aria-hidden="true" />
        </span>
        <h1 className="mt-7 text-3xl font-extrabold text-[#0F2149] sm:text-5xl">
          {dict.Title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
          {dict.Description}
        </p>
        <Link
          href={`/${lang}/abiturients/admission-office`}
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#304C9C] px-6 py-3 text-sm font-bold text-white hover:bg-[#263f86]"
        >
          {dict.Button}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
