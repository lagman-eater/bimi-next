import { BookOpen, FileText, Landmark, Scale } from "lucide-react";
import InstituteDocumentCard from "@/components/Institute/shared/InstituteDocumentCard";

type Lang = "en" | "ru" | "kg";

type NormativeDocumentsProps = {
  messages: any;
  lang: Lang;
};

const normativeSections = [
  {
    key: "Laws",
    icon: Scale,
    documents: [
      {
        key: "EducationLaw",
        href: "https://drive.google.com/file/d/1i_0MrnYNM7_l8XBBft6jI4YNhdKh899k/view?usp=sharing",
      },
    ],
  },
  {
    key: "GovernmentDecrees",
    icon: Landmark,
    documents: [
      {
        key: "AcademicCreditsRegulation",
        // href: "/pdf/institute/normative-documents/Постановления правительства КР/Положение об организации учебного процесса в образовательных      организациях высшего профессионального образования с применением      академических кредитов (к постановлению Кабинета Министров КР от 27      сент.pdf",
        href: "https://drive.google.com/file/d/1jjOirQmOi-P3OoBQUNN0PVx--u1VvLLz/view?usp=sharing",
      },
      {
        key: "TransferDismissalRestorationRegulation",
        href: "https://drive.google.com/file/d/1B0SkmTPe2O3d7FDm4mVp_kv-PhrQmLh2/view?usp=sharing",
        // href: "/pdf/institute/normative-documents/Постановления правительства КР/Положение о порядке перевода, отчисления, восстановления и      предоставления академических отпусков обучающимся образовательных      организаций высшего профессионального образования Кыргызской Республики (к (2).pdf",
      },
      {
        key: "CurrentControlIntermediateAssessmentRegulation",
        href: "https://drive.google.com/file/d/1bkm4-yDRR3kv9KkqQI6_MuE-XOOrr47A/view?usp=sharing",
        // href: "/pdf/institute/normative-documents/Постановления правительства КР/Положение о проведении текущего контроля и промежуточной аттестации      обучающихся образовательных организаций высшего профессионального образования Кыргызской Республики (к постановлению Кабинета Министров КР о.pdf",
      },
    ],
  },
  {
    key: "MoESOrders",
    icon: BookOpen,
    documents: [
      {
        key: "GosVpoMedicine2026",
        href: "/pdf/institute/normative-documents/Приказы МОиН КР/ГОС  ВПО Лечебное дело 2026 г..pdf",
      },
      {
        key: "GosVpoMedicine2021",
        href: "/pdf/institute/normative-documents/Приказы МОиН КР/ГОС ВПО Лечебное дело 2021 г.pdf",
      },
    ],
  },
  // {
  //   key: "MoHOrders",
  //   icon: FileText,
  //   documents: [],
  // },
  // {
  //   key: "BimiRegulations",
  //   icon: FileText,
  //   documents: [],
  // },
] as const;

export default function NormativeDocuments({
  messages,
}: NormativeDocumentsProps) {
  const dict = messages.Institute.NewNormativeDocuments;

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
              <Scale className="h-8 w-8" />
            </div>

            <h2 className="mb-3 text-2xl font-bold tracking-tight md:text-3xl">
              {dict.Intro.Title}
            </h2>

            <p className="max-w-3xl text-base leading-8 text-white/85 md:text-lg">
              {dict.Intro.Description}
            </p>
          </div>

          <div className="mx-auto max-w-6xl space-y-8">
            {normativeSections.map((section) => {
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

                  {section.documents.length > 0 ? (
                    <div className="grid gap-5 md:grid-cols-2">
                      {section.documents.map((document) => {
                        const item = sectionDict.Items[document.key];

                        return (
                          <InstituteDocumentCard
                            key={document.key}
                            title={item.Title}
                            description={item.Description}
                            href={document.href}
                            buttonLabel={dict.OpenButton}
                            unavailableLabel={dict.Unavailable}
                          />
                        );
                      })}
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-dashed border-border bg-muted/30 p-6 text-sm leading-7 text-muted-foreground">
                      {dict.EmptySection}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

// OLD VERSION

// import Image from "next/image";

// export default function NormativeDocuments({
//   messages,
//   lang,
// }: {
//   messages: any;
//   lang: "en" | "ru" | "kg";
// }) {
//   const dict = messages.Institute;

//   const getDocImage = (index: number) => {
//     if (lang === "en") return `/images/normDocEn${index}.png`;
//     return `/images/normDocRu${index}.png`;
//   };

//   const docs = [
//     {
//       href: "/pdf/1.Устав.pdf",
//     },
//     {
//       href: "/pdf/Стратегия_развития_и_стратегический_план_БММИ_на_2024_2028_новый.pdf",
//     },
//     {
//       href: "/pdf/Лицензия.pdf",
//     },
//     {
//       href: "/pdf/Програмная аккредитация.pdf",
//     },
//     {
//       href: "/pdf/Институциональная аккредитация.pdf",
//     },
//     {
//       href: "/pdf/Акредитация 2026(3) (2).pdf",
//     },
//     {
//       href: "/pdf/iso-all.pdf",
//     },
//   ];

//   return (
//     <section className="w-full px-4 sm:px-10 py-12">
//       <div
//         className="mb-10"
//         data-aos="fade-down"
//         data-aos-duration="500"
//         data-aos-delay="300"
//       >
//         <h1 className="text-[35px] font-bold font-[PT_Serif] leading-[62px] text-bimi-blue">
//           {dict.Bread.Title1}
//         </h1>
//       </div>

//       <div
//         className="w-[90%] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-6 mb-24"
//         data-aos="fade-down"
//         data-aos-duration="500"
//         data-aos-delay="350"
//       >
//         {docs.map((doc, index) => (
//           <a
//             key={index}
//             href={doc.href}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="transition-opacity duration-300 hover:opacity-40"
//           >
//             <img
//               src={getDocImage(index + 1)}
//               alt={`Document ${index + 1}`}
//               className="w-full rounded-[25px]"
//             />
//           </a>
//         ))}
//       </div>
//     </section>
//   );
// }
