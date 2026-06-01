import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ClipboardList,
  ExternalLink,
  FileText,
  FolderOpen,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type StructuralDivisionsProps = {
  messages: any;
  lang: Lang;
};

const divisions = [
  {
    title: "Кафедра общеобразовательных и медицинских дисциплин",
    documents: [
      {
        title: "Положение о кафедре",
        href: "https://drive.google.com/file/d/1nJeTOS5PR-39hHXyZfdA416kJdK2MRcC/view?usp=sharing",
      },
      {
        title: "План работы кафедры на 2024–2025 учебный год",
        href: "https://drive.google.com/file/d/1ra8WqQWZ6fot0Vrnoj0nEdDPqvYSoQV8/view?usp=sharing",
      },
      {
        title: "План работы кафедры на 2025–2026 учебный год",
        href: "https://drive.google.com/file/d/155TTmXYQ1yQucymXD_emGhVyge9SgUjz/view?usp=sharing",
      },
      {
        title: "Отчёт кафедры за 2024–2025 учебный год",
        href: "https://drive.google.com/file/d/1HD34qRCFTRibT6eykNj039Q5pdWAHPeC/view?usp=sharing",
      },
      {
        title: "Отчёт кафедры за 1-е полугодие 2025–2026 учебного года",
        href: "https://drive.google.com/file/d/1MoHjwSJ7FyyXPTuPcZLTcM1NKfpip_Oq/view?usp=sharing",
      },
    ],
  },
  {
    title: "Учебно-методический отдел",
    documents: [
      {
        title: "Положение об УМО",
        href: "https://drive.google.com/file/d/1Ra53ONTkMOaAKanLq-3hxFG3Hr0XY4Vc/view?usp=sharing",
      },
      {
        title: "План работы УМО на 2024–2025 учебный год",
        href: "https://drive.google.com/file/d/1Ma1Hu6nw7UZgNFkYm3Rv-f0blSPZvWSt/view?usp=sharing",
      },
      {
        title: "План работы УМО на 2025–2026 учебный год",
        href: "https://drive.google.com/file/d/1zlEsM2FXBvPLJygazyBJfVOuYxoK75SH/view?usp=sharing",
      },
      {
        title: "Отчёт УМО за 2024–2025 учебный год",
        href: "https://drive.google.com/file/d/1G8mk47ZLOEYTC6ieeGdeYjOMtEmyFqmf/view?usp=sharing",
      },
    ],
  },
  {
    title: "Деканат",
    documents: [
      {
        title: "Положение о деканате",
        href: "https://drive.google.com/file/d/1ttAKBVEd03_RxWjU55t2GhHAT_r8KgNc/view?usp=sharing",
      },
      {
        title: "План работы деканата на 2024–2025 учебный год",
        href: "https://drive.google.com/file/d/1sDNly5DDRQyeqp5JykkiZqjHxTaGZNKD/view?usp=sharing",
      },
      {
        title: "План работы деканата на 2025–2026 учебный год",
        href: "https://drive.google.com/file/d/1lvhdh3_dWZLr4hA_2wOC1ClqthyhiJzB/view?usp=sharing",
      },
      {
        title: "Отчёт деканата за 2024–2025 учебный год",
        href: "https://drive.google.com/file/d/1l8zy2B01SaOEQdxLYpHroZ5LHkZIBRsf/view?usp=sharing",
      },
    ],
  },
  {
    title: "Отдел международного сотрудничества",
    documents: [
      {
        title: "Положение об отделе",
        href: "https://drive.google.com/file/d/1IaILgkjxrwI-_n3ogwGO1URlvT5VqLww/view?usp=sharing",
      },
    ],
  },
  {
    title: "Центр карьеры, разработок и развития",
    documents: [
      {
        title: "Положение о ЦКРиР",
        href: "https://drive.google.com/file/d/1lTaMPpwarflR6SOqggvV8ca3S-PET8oQ/view?usp=sharing",
      },
      {
        title: "План работы ЦКРиР на 2024–2025 учебный год",
        href: "https://drive.google.com/file/d/1FlwUOmf17qG0JYyGWk2AiRWNrR713Is8/view?usp=sharing",
      },
      {
        title: "План работы ЦКРиР на 2025–2026 учебный год",
        href: "https://drive.google.com/file/d/1VOjKpnjdUmmkQeqdHpHv2_6XEUBqhgHn/view?usp=sharing",
      },
      {
        title: "Отчёт ЦКРиР за 2024–2025 учебный год",
        href: "https://drive.google.com/file/d/11B0DZzvluK4IP0S0RHnI7AA3x6KAnzWl/view?usp=sharing",
      },
    ],
  },
  {
    title: "Отдел развития человеческих ресурсов",
    documents: [
      {
        title: "Положение об отделе",
        href: "https://drive.google.com/file/d/1iscswd8ytxhPeTowtN6P_TzpJAPEBAtx/view?usp=sharing",
      },
      {
        title: "План работы на 2024–2025 учебный год",
        href: "https://drive.google.com/file/d/1dTB1KDpsvRSvP2HwAM0ucukA4-e51cbx/view?usp=sharing",
      },
      {
        title: "Отчёт за 2024–2025 учебный год",
        href: "https://drive.google.com/file/d/1yHtWnq9l0JMiRQKdNkgCCxkfiEtN2zhd/view?usp=sharing",
      },
    ],
  },
  {
    title: "Отдел менеджмента качества",
    documents: [
      {
        title: "Положение отдела",
        href: "https://drive.google.com/file/d/1wXfCYFs1L2GOs7mVyDR4Oj4g_Bm-QXHh/view?usp=sharing",
      },
      {
        title: "План работы ОМК за 2024–2025 учебный год",
        href: "https://drive.google.com/file/d/1C3KeJ_FWotuBH9wuBrz41psnyru8P1dz/view?usp=sharing",
      },
      {
        title: "План работы ОМК на 2025–2026 учебный год",
        href: "https://drive.google.com/file/d/11JF6jG5YG4PiL3013PbbiBnqa3hb6ReU/view?usp=sharing",
      },
      {
        title: "Отчёт ОМК за 2024–2025 учебный год",
        href: "https://drive.google.com/file/d/1_SIx2fw7qfcsGYC8jcBZLxff5zUYFQlt/view?usp=sharing",
      },
    ],
  },
  {
    title: "Отдел развития инфраструктуры",
    documents: [
      {
        title: "Положение об отделе",
        href: "https://drive.google.com/file/d/1T6xX3SGJH9fErJ0J1ZAescQEO0bSahEG/view?usp=sharing",
      },
    ],
  },
  {
    title: "Отдел науки и исследований",
    documents: [
      {
        title: "Положение об отделе",
        href: "https://drive.google.com/file/d/1Uobob1wyfFvNJwGxPoskmLu_j4raTzDb/view?usp=sharing",
      },
    ],
  },
  {
    title: "Отдел практики",
    documents: [
      {
        title: "Положение об отделе",
        href: "https://drive.google.com/file/d/1BBoooaYWtJJ8qME2MspwjTL4FIo-X0Uo/view?usp=sharing",
      },
    ],
  },
  {
    title: "Финансово-экономический отдел",
    documents: [
      {
        title: "Положение об отделе",
        href: "https://drive.google.com/file/d/1sKYw6FoHyxFahcnnp6XDpvdcwA80Ai7E/view?usp=sharing",
      },
    ],
  },
  {
    title: "Медицинский пункт",
    documents: [
      {
        title: "Положение о медпункте",
        href: "https://drive.google.com/file/d/1JylIQUl4VAWMKl4j066_HJVpCylDfgq2/view?usp=sharing",
      },
    ],
  },
];

export default function StructuralDivisions({
  messages,
}: StructuralDivisionsProps) {
  const dict = messages.Institute.StructuralDivisions;

  const documentsCount = divisions.reduce(
    (count, division) => count + division.documents.length,
    0
  );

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

      <section className="px-4 pb-10">
        <div className="container mx-auto">
          <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
            <div className="rounded-[2rem] border border-border bg-background p-6 text-center shadow-sm">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Building2 className="h-7 w-7" />
              </div>

              <div className="text-4xl font-extrabold text-primary">
                {divisions.length}
              </div>

              <p className="mt-2 text-sm font-semibold leading-6 text-muted-foreground">
                {dict.Stats.Divisions}
              </p>
            </div>

            <div className="rounded-[2rem] border border-border bg-background p-6 text-center shadow-sm">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <FileText className="h-7 w-7" />
              </div>

              <div className="text-4xl font-extrabold text-primary">
                {documentsCount}
              </div>

              <p className="mt-2 text-sm font-semibold leading-6 text-muted-foreground">
                {dict.Stats.Documents}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="container mx-auto">
          <div className="mx-auto mb-8 max-w-6xl rounded-[2rem] bg-[#304C9C] p-6 text-white shadow-lg shadow-[#304C9C]/20 md:p-8">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
              <FolderOpen className="h-7 w-7" />
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight md:text-3xl">
              {dict.Section.Title}
            </h2>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/75 md:text-base">
              {dict.Section.Description}
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
            {divisions.map((division, index) => (
              <article
                key={division.title}
                className="overflow-hidden rounded-[2rem] border border-border bg-background shadow-sm"
              >
                <div className="bg-primary/5 p-6 md:p-7">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <ClipboardList className="h-7 w-7" />
                    </div>

                    <span className="rounded-full bg-background px-3 py-1 text-xs font-bold text-primary shadow-sm">
                      {index + 1}
                    </span>
                  </div>

                  <h3 className="text-2xl font-extrabold tracking-tight text-foreground">
                    {division.title}
                  </h3>

                  <p className="mt-3 text-sm font-semibold text-muted-foreground">
                    {division.documents.length} {dict.DocumentsCountLabel}
                  </p>
                </div>

                <div className="grid gap-3 p-6 md:p-7">
                  {division.documents.map((document) => (
                    <Link
                      key={document.href}
                      href={document.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-w-0 items-center justify-between gap-4 rounded-2xl border border-border bg-background p-4 transition-all duration-200 hover:border-primary/30 hover:bg-primary/5"
                    >
                      <div className="flex min-w-0 gap-3">
                        <FileText className="mt-0.5 h-5 w-5 shrink-0 text-primary" />

                        <span className="min-w-0 break-words text-sm font-semibold leading-6 text-muted-foreground [overflow-wrap:anywhere] group-hover:text-primary">
                          {document.title}
                        </span>
                      </div>

                      <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground transition-colors duration-200 group-hover:text-primary" />
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
