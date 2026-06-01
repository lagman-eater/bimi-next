import Link from "next/link";
import {
  ArrowDownToLine,
  BookOpen,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Scale,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type AcademicQuestionsProps = {
  messages: any;
  lang: Lang;
};

type DocumentItem = {
  key: string;
  href: string;
  icon: typeof FileText;
};

type DocumentSection = {
  key: string;
  icon: typeof FileText;
  documents: DocumentItem[];
};

const brsMemo2025ByLang: Record<Lang, string> = {
  ru: "/pdf/Памятка студенту по БРС 2025  русский.pdf",
  en: "/pdf/Памятка студенту по БРС 2025  английский.pdf",
  kg: "/pdf/Памятка студенту по БРС 2025  русский.pdf",
};

const brsMemo2023ByLang: Record<Lang, string> = {
  ru: "/pdf/Памятка студенту по БРС 2023 русский.pdf",
  en: "/pdf/Памятка студенту по БРС -2023 английский.pdf",
  kg: "/pdf/Памятка студенту по БРС 2023 русский.pdf",
};

function getDocumentSections(lang: Lang): DocumentSection[] {
  return [
    {
      key: "RatingSystem",
      icon: Scale,
      documents: [
        {
          key: "BrsRegulation2025",
          href: "/pdf/Положение о БРС 2025 год.pdf",
          icon: FileText,
        },
        {
          key: "BrsMemo2025",
          href: brsMemo2025ByLang[lang],
          icon: ClipboardCheck,
        },
        {
          key: "BrsRegulation2023",
          href: "/pdf/Положение о Бально-рейтинговой системе 2023 года.pdf",
          icon: FileText,
        },
        {
          key: "BrsMemo2023",
          href: brsMemo2023ByLang[lang],
          icon: ClipboardCheck,
        },
      ],
    },
    {
      key: "EducationalProcess",
      icon: BookOpen,
      documents: [
        {
          key: "EctsRegulation",
          href: "/pdf/Положение об организации учебного процесса  на основе кредитной техн обуч  (ECTS).pdf",
          icon: FileText,
        },
      ],
    },
    {
      key: "FinalAttestation",
      icon: GraduationCap,
      documents: [
        {
          key: "IgaRegulation",
          href: "/pdf/Положение о ИГА.pdf",
          icon: FileText,
        },
        {
          key: "GakProgram2023",
          href: "/pdf/Программа ГАК 2023.pdf",
          icon: ClipboardCheck,
        },
      ],
    },
  ];
}

export default function AcademicQuestions({
  messages,
  lang,
}: AcademicQuestionsProps) {
  const dict = messages.Students.AcademicQuestions;
  const documentSections = getDocumentSections(lang);

  return (
    <div className="bg-gradient-to-b from-primary/5 via-background to-background">
      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

        <div className="container relative mx-auto">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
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
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 rounded-[2rem] bg-[#304C9C] p-6 text-white shadow-md shadow-[#304C9C]/20 md:p-8">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-white/15">
                <FileText className="h-8 w-8" />
              </div>

              <h2 className="mb-3 text-2xl font-bold tracking-tight md:text-3xl">
                {dict.Intro.Title}
              </h2>

              <p className="max-w-3xl text-base leading-8 text-white/85 md:text-lg">
                {dict.Intro.Description}
              </p>
            </div>

            <div className="space-y-8">
              {documentSections.map((section) => {
                const SectionIcon = section.icon;
                const sectionDict = dict.Sections[section.key];

                return (
                  <section
                    key={section.key}
                    className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8"
                  >
                    <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div className="flex items-start gap-4">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                          <SectionIcon className="h-7 w-7" />
                        </div>

                        <div>
                          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                            {sectionDict.Title}
                          </h2>

                          <p className="mt-2 max-w-3xl text-sm leading-7 text-muted-foreground md:text-base">
                            {sectionDict.Description}
                          </p>
                        </div>
                      </div>
                    </div>

                    {sectionDict.Groups && (
                      <div className="mb-6 grid gap-4 md:grid-cols-2">
                        {sectionDict.Groups.map(
                          (
                            group: {
                              Title: string;
                              Description: string;
                            },
                            index: number
                          ) => (
                            <div
                              key={index}
                              className="rounded-2xl bg-primary/5 p-5"
                            >
                              <p className="mb-2 text-sm font-bold text-primary">
                                {group.Title}
                              </p>

                              <p className="text-sm leading-7 text-muted-foreground">
                                {group.Description}
                              </p>
                            </div>
                          )
                        )}
                      </div>
                    )}

                    <div className="grid gap-5 md:grid-cols-2">
                      {section.documents.map((document) => {
                        const DocumentIcon = document.icon;
                        const item = sectionDict.Items[document.key];

                        return (
                          <Link
                            key={document.key}
                            href={document.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group rounded-[2rem] border border-border bg-background p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5 hover:shadow-md"
                          >
                            <div className="mb-5 flex items-start justify-between gap-4">
                              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                                <DocumentIcon className="h-7 w-7" />
                              </div>

                              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#304C9C] text-white shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5">
                                <ArrowDownToLine className="h-5 w-5" />
                              </div>
                            </div>

                            <h3 className="mb-3 text-xl font-bold tracking-tight text-foreground group-hover:text-primary">
                              {item.Title}
                            </h3>

                            <p className="mb-6 text-sm leading-7 text-muted-foreground">
                              {item.Description}
                            </p>

                            <div className="inline-flex items-center gap-2 rounded-2xl bg-[#304C9C] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 group-hover:bg-[#263f86]">
                              {dict.OpenButton}
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </div>

            <p className="mt-8 text-center text-sm leading-7 text-muted-foreground">
              {dict.Note}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}