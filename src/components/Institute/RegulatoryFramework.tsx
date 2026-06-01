import Link from "next/link";
import { ArrowRight, ExternalLink, FileText, ShieldCheck } from "lucide-react";

type Lang = "en" | "ru" | "kg";

type RegulatoryFrameworkProps = {
  messages: any;
  lang: Lang;
};

const documents = [
  {
    title: "Инструкция о контрольно-пропускном режиме",
    href: "https://drive.google.com/file/d/1CtgvQNN5F9KbBsEfJ2msfCGfQkYFKI7x/view?usp=sharing",
  },
  {
    title:
      "Инструкция по учету лиц, допущенных к работе с персональными данными",
    href: "https://drive.google.com/file/d/1Uq8f86NdHEyE-1SGLtCkRJFIxKSEeH0s/view?usp=sharing",
  },
  {
    title: "Инструкция при пожаре и ЧС",
    href: "https://drive.google.com/file/d/1fdGorU65m_EqhKjiEGPdIGWkAro-FFmN/view?usp=sharing",
  },
  {
    title: "Перечень информационных систем персональных данных",
    href: "https://drive.google.com/file/d/1ikJnPTivI08f7yQZ8sSfHrv8bjebTz6K/view?usp=sharing",
  },
  {
    title: "Политика в отношении персональных данных",
    href: "https://drive.google.com/file/d/1pPydeopkM96_HqJoWrkrzl1g4nh5dDrY/view?usp=sharing",
  },
  {
    title: "Положение о ГО, антитерроризм",
    href: "https://drive.google.com/file/d/1m_2RX_0G4lgkzjYu8lIJYiswR_SzgYBa/view?usp=sharing",
  },
  {
    title: "Положение о противодействии коррупции",
    href: "https://drive.google.com/file/d/1yPFvTqrxxQq_VIQgJ5xPMbvRiWqIasCa/view?usp=sharing",
  },
  {
    title: "Положение о ящике доверия",
    href: "https://drive.google.com/file/d/1nXiUUIUtWPLhumLeOBjLL7dZDugI2G53/view?usp=sharing",
  },
  {
    title: "Положение об академической мобильности",
    href: "https://drive.google.com/file/d/114zmhe-ldq9qG-J-PgVk8n0HrCdfcidW/view?usp=sharing",
  },
  {
    title: "Положение об анкетировании",
    href: "https://drive.google.com/file/d/1vhnAXKJuGH7LTz-lat6gdArYiI1HoKns/view?usp=sharing",
  },
  {
    title: "Положение об аттестации рабочих мест по условиям труда",
    href: "https://drive.google.com/file/d/11K0KyjNMRxlXwX__vkkFsVSKRnv7pffB/view?usp=sharing",
  },
  {
    title: "Положение об информационной политике",
    href: "https://drive.google.com/file/d/1fy_vNToDn2bE8zdA-oEiu--jJeUv7Zqx/view?usp=sharing",
  },
  {
    title: "Положение об УМК 2025 год",
    href: "https://drive.google.com/file/d/10dpwwgYxABSHLLIwtjXCC3-B6sgla_24/view?usp=sharing",
  },
  {
    title: "Порядок доступа в помещение персональных данных",
    href: "https://drive.google.com/file/d/1uDrdYQo52Yw326jVqe5TEWJuN0dovyFR/view?usp=sharing",
  },
  {
    title: "Правила внутреннего распорядка БММИ",
    href: "https://drive.google.com/file/d/1mDIvv632WMmK4K2k529E5WPX24SqQzYI/view?usp=sharing",
  },
  {
    title: "Правила для студентов",
    href: "https://drive.google.com/file/d/1nxHrXntqWFADplZ9OIPjxDNqyUb06Qbu/view?usp=sharing",
  },
  {
    title:
      "Приказ на состав рабочей группы для написания самоотчета к международной аккредитации",
    href: "https://drive.google.com/file/d/1Rcb_TAEQewZZy1OZ0Ggfb8pSTrJvjaiw/view?usp=sharing",
  },
  {
    title: "Приказ о создании аттестационной комиссии по ОТ и ТБ",
    href: "https://drive.google.com/file/d/1xpxjDiL4sO8_bRm2ThNl06rSYkkYt9fw/view?usp=sharing",
  },
  {
    title: "Политика обеспечения качества образования 2025 г.",
    href: "https://drive.google.com/file/d/1shISEEGg12x0neJTKqziOCw4CEZxMu58/view?usp=sharing",
  },
  {
    title: "Положение о KPI",
    href: "https://drive.google.com/file/d/1XdwyAbGa13R89nQaLFbWX0bbJ5Z6VvUv/view?usp=sharing",
  },
  {
    title: "Положение о введении элементов ОСКЕ в экзаменационную деятельность",
    href: "https://drive.google.com/file/d/1QPOE52ZEcbhaVSByvyYcmS_oIcbgbvSG/view?usp=sharing",
  },
  {
    title: "Положение о фирменном стиле БММИ",
    href: "https://drive.google.com/file/d/11Q9BoXEkzTGrT-ELm5AqEt6LvqPhEsXT/view?usp=sharing",
  },
  {
    title: "Цели и результаты обучения",
    href: "https://drive.google.com/file/d/1li05DkxE4oiEF9GTarZQZtmg01IC3YrU/view?usp=sharing",
  },
  {
    title: "Проект аттестации рабочего места по условиям труда",
    href: "https://drive.google.com/file/d/1NWakGILqDw8cOc975zrjNVI_JtgP8jRX/view?usp=sharing",
  },
  {
    title: "Акт обобщенного обследования учебных и вспомогательных помещений БММИ с целью утверждения паспортов кабинетов",
    href: "https://drive.google.com/file/d/1Y6bu8DZA_-oivm66AZSoTa7h42mNKi2u/view?usp=sharing",
  },
  {
    title: "Положение о применении и индикации результатов научной исследовательской работы в клиническом и образовательном процессах.",
    href: "https://drive.google.com/file/d/1Rgn5TVlR1lMH2Wk_ckW3TMlUDKe_gX6B/view?usp=sharing",
  },
];

export default function RegulatoryFramework({
  messages,
}: RegulatoryFrameworkProps) {
  const dict = messages.Institute.RegulatoryFramework;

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
              <ShieldCheck className="h-7 w-7" />
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight md:text-3xl">
              {dict.Section.Title}
            </h2>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/75 md:text-base">
              {dict.Section.Description}
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 xl:grid-cols-3">
            {documents.map((document, index) => (
              <Link
                key={document.href}
                href={document.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-[2rem] border border-border bg-background p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5 hover:shadow-md"
              >
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                    <FileText className="h-7 w-7" />
                  </div>

                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                    {index + 1}
                  </span>
                </div>

                <h3 className="mb-6 flex-1 text-lg font-bold leading-7 text-foreground group-hover:text-primary">
                  {document.title}
                </h3>

                <div className="inline-flex w-fit items-center gap-2 rounded-2xl bg-[#304C9C] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 group-hover:bg-[#263f86]">
                  {dict.OpenButton}
                  <ExternalLink className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
