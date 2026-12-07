import {
  Award,
  BadgeCheck,
  Building2,
  FileCheck2,
  FileText,
  ShieldCheck,
} from "lucide-react";
import InstituteDocumentCard from "@/components/Institute/shared/InstituteDocumentCard";

type Lang = "en" | "ru" | "kg";

type TitleDocumentsProps = {
  messages: any;
  lang: Lang;
};

const titleDocumentFiles = [
  {
    key: "Charter",
    href: undefined,
    icon: FileText,
  },
  {
    key: "RegistrationCertificate",
    href: undefined,
    icon: FileCheck2,
  },
  {
    key: "EducationalLicense",
    href: "/pdf/institute/title-documents/Лицензия на право ведения образовательной деятельностью.pdf",
    icon: ShieldCheck,
  },
  {
    key: "ManagementLicense",
    href: undefined,
    icon: ShieldCheck,
  },
  {
    key: "TourismLicense",
    href: undefined,
    icon: ShieldCheck,
  },
  {
    key: "ClinicLicense",
    href: "/pdf/institute/title-documents/Лицензия клиники БММИ.pdf",
    icon: Building2,
  },
  {
    key: "NationalAccreditation2022",
    href: "/pdf/institute/title-documents/Сертификаты аккредитации/Сертификаты национальной институциональной аккредитации 2022 г/Национальная институциональная аккредитация, 2022 г. , сертификат ААEPO.pdf",
    icon: Award,
  },
  {
    key: "InternationalAccreditation2023Program",
    href: "/pdf/institute/title-documents/Сертификаты аккредитации/Сертификаты аккредитации 2023 г/сертификат международная программная аккредитация, 2023 г.pdf",
    icon: Award,
  },
  {
    key: "InternationalAccreditation2023Institutional",
    href: "/pdf/institute/title-documents/Сертификаты аккредитации/Сертификаты аккредитации 2023 г/сертификат международной институциональной аккредитаци 2023 г..pdf",
    icon: Award,
  },
  {
    key: "InternationalAccreditation2026EnInstitutional",
    href: "/pdf/institute/title-documents/Сертификаты аккредитации/Сертификаты  аккредитации 2026 г/Акредитация  институциональная 2026 англ.pdf",
    icon: BadgeCheck,
  },
  {
    key: "InternationalAccreditation2026EnProgram",
    href: "/pdf/institute/title-documents/Сертификаты аккредитации/Сертификаты  аккредитации 2026 г/Акредитация программная 2026 Г англ.pdf",
    icon: BadgeCheck,
  },
  {
    key: "IsoCertificates",
    href: "/pdf/institute/title-documents/Сертификаты ISO/Сертификаты ISO.pdf",
    icon: ShieldCheck,
  },
] as const;

// const titleDocumentFiles = [
//   {
//     key: "Charter",
//     href: "/pdf/institute/title-documents/Устав.pdf",
//     icon: FileText,
//   },
//   {
//     key: "RegistrationCertificate",
//     href: "/pdf/institute/title-documents/Свидетельство  о перерегистрации.pdf",
//     icon: FileCheck2,
//   },
//   {
//     key: "EducationalLicense",
//     href: "/pdf/institute/title-documents/Лицензия на право ведения образовательной деятельностью.pdf",
//     icon: ShieldCheck,
//   },
//   {
//     key: "ClinicLicense",
//     href: "/pdf/institute/title-documents/Лицензия клиники БММИ.pdf",
//     icon: Building2,
//   },
//   {
//     key: "NationalAccreditation2022",
//     href: "/pdf/institute/title-documents/Сертификаты аккредитации/Сертификаты национальной институциональной аккредитации 2022 г/Национальная институциональная аккредитация, 2022 г. , сертификат ААEPO.pdf",
//     icon: Award,
//   },
//   {
//     key: "InternationalAccreditation2023Program",
//     href: "/pdf/institute/title-documents/Сертификаты аккредитации/Сертификаты аккредитации 2023 г/сертификат международная программная аккредитация, 2023 г.pdf",
//     icon: Award,
//   },
//   {
//     key: "InternationalAccreditation2023Institutional",
//     href: "/pdf/institute/title-documents/Сертификаты аккредитации/Сертификаты аккредитации 2023 г/сертификат международной институциональной аккредитаци 2023 г..pdf",
//     icon: Award,
//   },
//   // {
//   //   key: "InternationalAccreditation2026RuKg",
//   //   href: "/pdf/institute/title-documents/Сертификаты аккредитации/Сертификаты  аккредитации 2026 г/Акредитация  все сертификаты на русс и кырг языках 2026(3).pdf",
//   //   icon: BadgeCheck,
//   // },
//   {
//     key: "InternationalAccreditation2026EnInstitutional",
//     href: "/pdf/institute/title-documents/Сертификаты аккредитации/Сертификаты  аккредитации 2026 г/Акредитация  институциональная 2026 англ.pdf",
//     icon: BadgeCheck,
//   },
//   {
//     key: "InternationalAccreditation2026EnProgram",
//     href: "/pdf/institute/title-documents/Сертификаты аккредитации/Сертификаты  аккредитации 2026 г/Акредитация программная 2026 Г англ.pdf",
//     icon: BadgeCheck,
//   },
//   {
//     key: "IsoCertificates",
//     href: "/pdf/institute/title-documents/Сертификаты ISO/Сертификаты ISO.pdf",
//     icon: ShieldCheck,
//   },
// ] as const;

export default function TitleDocuments({ messages }: TitleDocumentsProps) {
  const dict = messages.Institute.TitleDocuments;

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
          <div className="mx-auto mb-8 max-w-6xl rounded-[2rem] bg-[#304C9C] p-6 text-white shadow-md shadow-[#304C9C]/20 md:p-8">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-white/15">
              <FileCheck2 className="h-8 w-8" />
            </div>

            <h2 className="mb-3 text-2xl font-bold tracking-tight md:text-3xl">
              {dict.Intro.Title}
            </h2>

            <p className="max-w-3xl text-base leading-8 text-white/85 md:text-lg">
              {dict.Intro.Description}
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 xl:grid-cols-3">
            {titleDocumentFiles.map((document) => {
              const Icon = document.icon;
              const item = dict.Items[document.key];

              return (
                <InstituteDocumentCard
                  key={document.key}
                  title={item.Title}
                  description={item.Description}
                  href={document.href}
                  buttonLabel={dict.OpenButton}
                  unavailableLabel={dict.Unavailable}
                  icon={<Icon className="h-7 w-7" />}
                />
              );
            })}
          </div>

          <p className="mx-auto mt-8 max-w-4xl text-center text-sm leading-7 text-muted-foreground">
            {dict.Note}
          </p>
        </div>
      </section>
    </div>
  );
}
