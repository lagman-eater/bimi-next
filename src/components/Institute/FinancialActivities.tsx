import Link from "next/link";
import {
  ArrowRight,
  Clock,
  ExternalLink,
  FileText,
  WalletCards,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type FinancialActivitiesProps = {
  messages: any;
  lang: Lang;
};

type FinancialDocument = {
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  href?: string;
};

const documents: FinancialDocument[] = [
  {
    title: {
      ru: "Положение об оказании платных образовательных услуг",
      en: "Regulation on the Provision of Paid Educational Services",
      kg: "Акы төлөнүүчү билим берүү кызматтарын көрсөтүү жөнүндө жобо",
    },
    description: {
      ru: "Документ регулирует порядок оказания платных образовательных услуг.",
      en: "The document regulates the procedure for providing paid educational services.",
      kg: "Документ акы төлөнүүчү билим берүү кызматтарын көрсөтүү тартибин жөнгө салат.",
    },
    href: "/pdf/institute/financial-activities/Положение_об_оказании_платных_образовательных_услуг.pdf",
  },
  {
    title: {
      ru: "Декларация 2025 год",
      en: "Declaration 2025",
      kg: "2025-жыл үчүн декларация",
    },
    description: {
      ru: "Документ доступен для просмотра по внешней ссылке.",
      en: "The document is available for viewing via an external link.",
      kg: "Документ тышкы шилтеме аркылуу көрүү үчүн жеткиликтүү.",
    },
    href: "https://drive.google.com/file/d/1i4Dk90CvdbUVoLpPPMSTdNeK6Q4p45RP/view?usp=sharing",
  },
  {
    title: {
      ru: "Смета расходов и доходов 2023–2024 год",
      en: "Income and Expense Estimate 2023–2024",
      kg: "2023–2024-жылдар үчүн чыгымдар жана кирешелер сметасы",
    },
    description: {
      ru: "Документ доступен для просмотра по внешней ссылке.",
      en: "The document is available for viewing via an external link.",
      kg: "Документ тышкы шилтеме аркылуу көрүү үчүн жеткиликтүү.",
    },
    href: "https://drive.google.com/file/d/1icDjM1chd_HUw9kjj1ccRrV6ubqnuAKH/view?usp=sharing",
  },
  {
    title: {
      ru: "Смета расходов и доходов 2024–2025 год",
      en: "Income and Expense Estimate 2024–2025",
      kg: "2024–2025-жылдар үчүн чыгымдар жана кирешелер сметасы",
    },
    description: {
      ru: "Документ будет добавлен позже.",
      en: "The document will be added later.",
      kg: "Документ кийинчерээк кошулат.",
    },
    href: "https://drive.google.com/file/d/1RHYzs1F4IahkEV7gR_XWQgNywguF13nH/view?usp=sharing",
  },
  {
    title: {
      ru: "Программный бюджет",
      en: "Program Budget",
      kg: "Программалык бюджет",
    },
    description: {
      ru: "Документ доступен для просмотра по внешней ссылке.",
      en: "The document is available for viewing via an external link.",
      kg: "Документ тышкы шилтеме аркылуу көрүү үчүн жеткиликтүү.",
    },
    href: "https://drive.google.com/file/d/1fj-AWy8o8KrwVePvnNhjd5dw_couQ15T/view?usp=sharing",
  },
];

function resolveFileHref(href: string) {
  return encodeURI(href);
}

export default function FinancialActivities({
  messages,
  lang,
}: FinancialActivitiesProps) {
  const dict = messages.Institute.FinancialActivities;

  return (
    <div className="bg-gradient-to-b from-primary/5 via-background to-background">
      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

        <div className="container relative mx-auto">
          <div className="mx-auto max-w-5xl text-center">
            <p className="mb-5 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
              {dict.Hero.Eyebrow}
            </p>

            <h1 className="text-4xl font-extrabold tracking-tight text-foreground md:text-6xl">
              {dict.Hero.Title}
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
              {dict.Hero.Description}
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="container mx-auto">
          <div className="mx-auto mb-8 max-w-6xl rounded-[2rem] bg-[#304C9C] p-6 text-white shadow-lg shadow-[#304C9C]/20 md:p-8">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
              <WalletCards className="h-7 w-7" />
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight md:text-3xl">
              {dict.Section.Title}
            </h2>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/75 md:text-base">
              {dict.Section.Description}
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 xl:grid-cols-3">
            {documents.map((document, index) => {
              const isAvailable = Boolean(document.href);

              if (!isAvailable) {
                return (
                  <article
                    key={document.title.ru}
                    className="rounded-[2rem] border border-dashed border-border bg-muted/30 p-6 opacity-85 shadow-sm md:p-8"
                  >
                    <div className="mb-5 flex items-start justify-between gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <Clock className="h-7 w-7" />
                      </div>

                      <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                        {index + 1}
                      </span>
                    </div>

                    <h3 className="mb-3 text-xl font-bold leading-7 text-foreground">
                      {document.title[lang]}
                    </h3>

                    <p className="mb-6 text-sm leading-7 text-muted-foreground">
                      {document.description[lang]}
                    </p>

                    <div className="inline-flex items-center rounded-2xl bg-muted px-5 py-3 text-sm font-bold text-muted-foreground">
                      {dict.UnavailableButton}
                    </div>
                  </article>
                );
              }

              return (
                <Link
                  key={document.href}
                  href={resolveFileHref(document.href!)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col rounded-[2rem] border border-border bg-background p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5 hover:shadow-md md:p-8"
                >
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                      <FileText className="h-7 w-7" />
                    </div>

                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                      {index + 1}
                    </span>
                  </div>

                  <h3 className="mb-3 text-xl font-bold leading-7 text-foreground group-hover:text-primary">
                    {document.title[lang]}
                  </h3>

                  <p className="mb-6 flex-1 text-sm leading-7 text-muted-foreground">
                    {document.description[lang]}
                  </p>

                  <div className="inline-flex w-fit items-center gap-2 rounded-2xl bg-[#304C9C] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 group-hover:bg-[#263f86]">
                    {dict.OpenButton}
                    {document.href?.startsWith("http") ? (
                      <ExternalLink className="h-4 w-4" />
                    ) : (
                      <ArrowRight className="h-4 w-4" />
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
