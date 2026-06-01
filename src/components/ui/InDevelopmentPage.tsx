// src/components/Common/InDevelopmentPage.tsx

import Link from "next/link";
import { ArrowLeft, Clock, Construction } from "lucide-react";

type Lang = "en" | "ru" | "kg";

type InDevelopmentPageProps = {
  lang?: Lang;
  title?: string;
  description?: string;
};

const content = {
  ru: {
    badge: "Скоро будет доступно",
    title: "Страница в разработке",
    description:
      "Этот раздел сайта пока находится в процессе наполнения. Мы уже работаем над тем, чтобы информация появилась здесь в ближайшее время.",
    hint: "Пожалуйста, вернитесь позже или перейдите на главную страницу сайта.",
    backHome: "Вернуться на главную",
  },
  en: {
    badge: "Coming soon",
    title: "Page under development",
    description:
      "This section of the website is currently being prepared. We are working on adding the necessary information soon.",
    hint: "Please check back later or return to the homepage.",
    backHome: "Back to home",
  },
  kg: {
    badge: "Жакында жеткиликтүү болот",
    title: "Баракча иштелип жатат",
    description:
      "Сайттын бул бөлүмү учурда даярдалууда. Керектүү маалымат жакын арада кошулат.",
    hint: "Сураныч, кийинчерээк кайрылыңыз же башкы бетке өтүңүз.",
    backHome: "Башкы бетке кайтуу",
  },
};

export default function InDevelopmentPage({
  lang = "ru",
  title,
  description,
}: InDevelopmentPageProps) {
  const dict = content[lang] ?? content.ru;

  return (
    <section className="relative min-h-[60vh] overflow-hidden bg-gradient-to-b from-background via-background to-primary/5 px-4 py-16 md:py-24">
      <div className="pointer-events-none absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-60 w-60 rounded-full bg-primary/10 blur-3xl" />

      <div className="container relative mx-auto">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-border/70 bg-background/85 p-6 text-center shadow-xl backdrop-blur md:p-12">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-primary/10 text-primary shadow-sm">
            <Construction className="h-10 w-10" />
          </div>

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-semibold text-primary">
            <Clock className="h-4 w-4" />
            {dict.badge}
          </div>

          <h1 className="mx-auto mb-5 max-w-3xl text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
            {title || dict.title}
          </h1>

          <p className="mx-auto mb-4 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
            {description || dict.description}
          </p>

          <p className="mx-auto mb-9 max-w-xl text-sm leading-7 text-muted-foreground">
            {dict.hint}
          </p>

          <Link
            href={`/${lang}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-bold text-primary-foreground shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 hover:shadow-lg"
          >
            <ArrowLeft className="h-4 w-4" />
            {dict.backHome}
          </Link>
        </div>
      </div>
    </section>
  );
}
