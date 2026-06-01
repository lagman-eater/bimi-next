import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowLeft,
  CheckCircle2,
  FileText,
  ShieldCheck,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type ClinicDocumentsPageProps = {
  messages: any;
  lang: Lang;
  type: "licenses" | "iso";
};

const documents = {
  licenses: {
    href: "/pdf/clinic/Лицензии.pdf",
    icon: ShieldCheck,
  },
  iso: {
    href: "/pdf/clinic/ISO КЛИНИКА.pdf",
    icon: CheckCircle2,
  },
} as const;

export default function ClinicDocumentsPage({
  messages,
  lang,
  type,
}: ClinicDocumentsPageProps) {
  const dict = messages.Clinic.Documents[type];
  const document = documents[type];
  const Icon = document.icon;

  return (
    <div className="bg-gradient-to-b from-primary/5 via-background to-background">
      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

        <div className="container relative mx-auto">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href={`/${lang}/clinic/about`}
              className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur transition-all duration-200 hover:bg-primary/5"
            >
              <ArrowLeft className="h-4 w-4" />
              {dict.BackButton}
            </Link>

            <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <Link
                href={`/${lang}`}
                className="transition-colors hover:text-primary"
              >
                {dict.Breadcrumbs.Home}
              </Link>
              <span>/</span>
              <Link
                href={`/${lang}/clinic/about`}
                className="transition-colors hover:text-primary"
              >
                {dict.Breadcrumbs.Clinic}
              </Link>
              <span>/</span>
              <span className="font-semibold text-primary">
                {dict.Breadcrumbs.Current}
              </span>
            </div>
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
      </section>

      <section className="px-4 pb-20">
        <div className="container mx-auto">
          <div className="mx-auto max-w-4xl rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-primary/10 text-primary">
                <Icon className="h-8 w-8" />
              </div>

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#304C9C] text-white shadow-sm">
                <ArrowDownToLine className="h-6 w-6" />
              </div>
            </div>

            <h2 className="mb-4 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              {dict.Card.Title}
            </h2>

            <p className="mb-8 text-base leading-8 text-muted-foreground md:text-lg">
              {dict.Card.Description}
            </p>

            <Link
              href={document.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#304C9C] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#263f86] hover:shadow-lg"
            >
              {dict.Card.Button}
              <FileText className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
