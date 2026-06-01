import {
  BookOpenCheck,
  ClipboardList,
  FileText,
  Scale,
  ShieldCheck,
  Users,
  ScrollText,
} from "lucide-react";
import InstituteDocumentCard from "@/components/Institute/shared/InstituteDocumentCard";

type Lang = "en" | "ru" | "kg";

type PublicGovernanceBodiesProps = {
  messages: any;
  lang: Lang;
};

const governanceSections = [
  {
    key: "AcademicCouncil",
    icon: Scale,
    documents: [
      {
        key: "Regulation",
        href: "/pdf/institute/public-governance-bodies/Ученый Совет/положение об ученом совете (1).pdf",
        icon: FileText,
      },
      {
        key: "Composition",
        href: "https://drive.google.com/drive/folders/1qpION2uUyt09kvnTMJgsZ4ifLlaN5U--?usp=sharing",
        icon: Users,
      },
      {
        key: "Plan2023",
        href: "https://drive.google.com/file/d/18IUMvExC7dRalIQOPs9KQ4qSeZ8vxGWT/view?usp=sharing",
        icon: ClipboardList,
      },
      {
        key: "Plan2024",
        href: "https://drive.google.com/file/d/1XHBSUCrolLM-9EbQxiFIrv8NQTwW7Kib/view?usp=sharing",
        icon: ClipboardList,
      },
      {
        key: "Plan2025",
        href: "https://drive.google.com/file/d/1ian91PlO94b71ITfM86iy3c_RYZh-MwM/view?usp=sharing",
        icon: ClipboardList,
      },
    ],
  },
  {
    key: "QualityCouncil",
    icon: ShieldCheck,
    documents: [
      {
        key: "Regulation",
        href: "/pdf/institute/public-governance-bodies/Совет по качеству/положение о совете по качеству.pdf",
        icon: FileText,
      },
      {
        key: "Composition",
        href: "https://drive.google.com/drive/folders/1Us4VgApqsK41nZRod14yeFFLKkffwhrV?usp=sharing",
        icon: Users,
      },
      // {
      //   key: "Plan2023",
      //   href: undefined,
      //   icon: ClipboardList,
      // },
      {
        key: "Plan2024",
        href: "https://drive.google.com/file/d/18hxBHRzy7uRVxpOkPbg8_c85hdThdzu1/view?usp=sharing",
        icon: ClipboardList,
      },
      {
        key: "Plan2025",
        href: "https://drive.google.com/file/d/1h8AyRfjkMAEnd0QVsZx88vBKSW1o4Uzh/view?usp=sharing ",
        icon: ClipboardList,
      },
      // {
      //   key: "Report2023",
      //   href: undefined,
      //   icon: BookOpenCheck,
      // },
      // {
      //   key: "Report2024",
      //   href: undefined,
      //   icon: BookOpenCheck,
      // },
      {
        key: "Report2025",
        href: undefined,
        icon: BookOpenCheck,
      },
    ],
  },
  {
    key: "EducationalMethodologicalCouncil",
    icon: BookOpenCheck,
    documents: [
      {
        key: "Regulation",
        href: "/pdf/institute/public-governance-bodies/Учебно-методич Совет/положение об УМС (2).pdf",
        icon: FileText,
      },
      {
        key: "Composition",
        href: "/pdf/institute/public-governance-bodies/Учебно-методич Совет/ВЫписка из приказа о составе УМС.pdf",
        icon: Users,
      },
      {
        key: "Order2023",
        href: "https://drive.google.com/file/d/1VKi-Wp7w8FGQIS7juM-PSMmky13PukCz/view?usp=sharing",
        icon: ScrollText,
      },
      {
        key: "Order2024",
        href: "https://drive.google.com/file/d/1hJnIHXZeL1zamN2xmKsNhoIsFaK9q7I0/view?usp=sharing",
        icon: ScrollText,
      },
      // {
      //   key: "Plan2023",
      //   href: undefined,
      //   icon: ClipboardList,
      // },
      {
        key: "Plan2024",
        href: "https://drive.google.com/file/d/1HCK-CeyYWYoQgNdMMoWiYftVNQC6LuCt/view?usp=sharing",
        // href: "/pdf/institute/public-governance-bodies/Учебно-методич Совет/Планы работы УМС (пустая пока)/план работы УМС на 2024-2025 учебный год.pdf",
        icon: ClipboardList,
      },
      {
        key: "Plan2025",
        href: "https://drive.google.com/file/d/1bMmktMrIs84fJ9k6elj16VnX9e9V4E-x/view?usp=sharing",
        // href: "/pdf/institute/public-governance-bodies/Учебно-методич Совет/Планы работы УМС (пустая пока)/план работы УМС на 2025-2026 учебный год.pdf",
        icon: ClipboardList,
      },
    ],
  },
] as const;

export default function PublicGovernanceBodies({
  messages,
}: PublicGovernanceBodiesProps) {
  const dict = messages.Institute.PublicGovernanceBodies;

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
              <Users className="h-8 w-8" />
            </div>

            <h2 className="mb-3 text-2xl font-bold tracking-tight md:text-3xl">
              {dict.Intro.Title}
            </h2>

            <p className="max-w-3xl text-base leading-8 text-white/85 md:text-lg">
              {dict.Intro.Description}
            </p>
          </div>

          <div className="mx-auto max-w-6xl space-y-8">
            {governanceSections.map((section) => {
              const SectionIcon = section.icon;
              const sectionDict = dict.Sections[section.key];

              return (
                <section
                  key={section.key}
                  className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8"
                >
                  <div className="mb-6 flex items-start gap-4">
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

                  <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {section.documents.map((document) => {
                      const DocumentIcon = document.icon;
                      const item = sectionDict.Items[document.key];

                      return (
                        <InstituteDocumentCard
                          key={document.key}
                          title={item.Title}
                          description={item.Description}
                          href={document.href}
                          buttonLabel={dict.OpenButton}
                          unavailableLabel={dict.Unavailable}
                          icon={<DocumentIcon className="h-7 w-7" />}
                        />
                      );
                    })}
                  </div>
                </section>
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
