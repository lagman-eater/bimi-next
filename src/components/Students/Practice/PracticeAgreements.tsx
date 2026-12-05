import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowLeft,
  Building2,
  FileText,
  Handshake,
  Hospital,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type PracticeAgreementsProps = {
  messages: any;
  lang: Lang;
};

const agreementFiles = [
  {
    key: "Ncomid",
    href: "/pdf/Договор  о сотрудничестве с НЦОМиД.pdf",
    icon: Hospital,
  },
  {
    key: "Csm6",
    href: "/pdf/Договор  ЦСМ 6 новый.pdf",
    icon: Building2,
  },
  {
    key: "BIUClinic",
    href: "/pdf/Договор БММИ и Клиники.pdf",
    icon: Hospital,
  },
  {
    key: "ForensicCenter",
    href: "/pdf/Договор о единовременной помощи РЦСМЭ.pdf",
    icon: FileText,
  },
  {
    key: "UmutUyu",
    href: "/pdf/Договор о сотрудничестве - Умут Уйу.pdf",
    icon: Building2,
  },
  {
    key: "EmergencyCenter",
    href: "/pdf/Договор о сотрудничестве с ЦЭМ.pdf",
    icon: Hospital,
  },
  {
    key: "RatinovCenter",
    href: "/pdf/Договор с мед центром вертебрологии и реабилитации доктора Ратинова.pdf",
    icon: Building2,
  },
  {
    key: "MusaevaCenter",
    href: "/pdf/Договор с Мусаевой Т.Э..pdf",
    icon: Building2,
  },
  {
    key: "PsychiatryCenter",
    href: "/pdf/Договор с психиатрией 25г..pdf",
    icon: Hospital,
  },
  {
    key: "MotherhoodInstitute",
    href: "/pdf/Договор с Рахимидиновой (Институт материнства).pdf",
    icon: Hospital,
  },
  {
    key: "InfectiousHospital",
    href: "/pdf/Договор с РКИБ 25г..pdf",
    icon: Hospital,
  },
  {
    key: "TuberculosisCenter",
    href: "/pdf/Договор с туберкулезным центром 25г..pdf",
    icon: Hospital,
  },
  {
    key: "ExpertClinic",
    href: "/pdf/Договор с Эксперт.pdf",
    icon: Building2,
  },
] as const;

export default function PracticeAgreements({
  messages,
  lang,
}: PracticeAgreementsProps) {
  const dict = messages.Students.Practice.PracticeAgreements;

  const missingKeys = agreementFiles
    .map((agreement) => agreement.key)
    .filter((key) => !dict.Items?.[key]);

  if (missingKeys.length > 0) {
    throw new Error(
      `[PracticeAgreements] Missing translations for ${lang}: ${missingKeys.join(
        ", "
      )}`
    );
  }

  return (
    <div className="bg-gradient-to-b from-primary/5 via-background to-background">
      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

        <div className="container relative mx-auto">
          <div className="mx-auto max-w-5xl">
            <div className="mb-8 flex justify-center lg:justify-start">
              <Link
                href={`/${lang}/students/practice`}
                className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur transition-all duration-200 hover:bg-primary/5"
              >
                <ArrowLeft className="h-4 w-4" />
                {dict.BackButton}
              </Link>
            </div>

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
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="container mx-auto">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 rounded-[2rem] bg-[#304C9C] p-6 text-white shadow-md shadow-[#304C9C]/20 md:p-8">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-white/15">
                <Handshake className="h-8 w-8" />
              </div>

              <h2 className="mb-3 text-2xl font-bold tracking-tight md:text-3xl">
                {dict.Intro.Title}
              </h2>

              <p className="max-w-3xl text-base leading-8 text-white/85 md:text-lg">
                {dict.Intro.Description}
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {agreementFiles.map((agreement) => {
                const Icon = agreement.icon;
                const item = dict.Items[agreement.key];

                if (!item) {
                  throw new Error(
                    `[PracticeAgreements] Missing translation: ${lang} → Students.Practice.PracticeAgreements.Items.${agreement.key}`
                  );
                }

                return (
                  <Link
                    key={agreement.key}
                    href={agreement.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-[2rem] border border-border bg-background p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5 hover:shadow-md"
                  >
                    <div className="mb-5 flex items-start justify-between gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="h-7 w-7" />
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
                      {dict.DownloadButton}
                    </div>
                  </Link>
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
