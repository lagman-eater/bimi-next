import {
  BookOpenCheck,
  FileText,
  GraduationCap,
  LibraryBig,
  Send,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type Props = {
  messages: any;
  lang: Lang;
};

type Publication = {
  text: string;
  database: "Scopus" | "БД РИНЦ";
};

type PublicationGroup = {
  key: string;
  icon: any;
  count: number;
  publications: Publication[];
};

const publicationGroups: PublicationGroup[] = [
  {
    key: "Year2023",
    icon: BookOpenCheck,
    count: 7,
    publications: [
      {
        text: "Айталиев М. С. Непосредственные и отдаленные результаты расширенных хирургических вмешательств при проксимальном раке желудка // Современные проблемы здравоохранения и медицинской статистики. — 2023. — № 3. — С. 48–64.",
        database: "БД РИНЦ",
      },
      {
        text: "Айталиев М. С. Лечебная эффективность расширенной лимфодиссекции в радикальной хирургии рака проксимального желудка // Современные проблемы здравоохранения и медицинской статистики. — 2023. — № 3. — С. 32–47.",
        database: "БД РИНЦ",
      },
      {
        text: "Гумбатова Р. Р. Современные интерпретации тенгрианства в построении этнокультурной идентичности кыргызов // Электронная библиотека. — 2023. — № 1 (24). — С. 103–109.",
        database: "БД РИНЦ",
      },
      {
        text: "Таштанова Ж. М. Цифровизация в образовании: использование цифровых технологий в преподавании // Вестник Международного медицинского университета. — 2023. — № 3.",
        database: "БД РИНЦ",
      },
      {
        text: "Кулбачаев Д. К. Тилди эне тили жана экинчи тил катары окутуунун мазмунуна коюлган соңку талаптар // Известия вузов Кыргызстана. — 2023. — № 4. — С. 249–252.",
        database: "БД РИНЦ",
      },
      {
        text: "Гумбатова Р. Р. Роль Корана в формировании языкового анималистического кода // Международный журнал гуманитарных и естественных наук. — 2024. — № 2–2 (89). — С. 205–211.",
        database: "Scopus",
      },
      {
        text: "Gumbatova R., Apezova D., Maimirova G., Esenbek U. B. Influence of Tengrian philosophy on the Kyrgyz people’s ethnocultural code // Synesis. — 2024. — Vol. 16, No. 1. — P. 554–562.",
        database: "Scopus",
      },
    ],
  },
  {
    key: "Year2024",
    icon: GraduationCap,
    count: 7,
    publications: [
      {
        text: "Таштанова Ж. М. Роль и место подгруппы азота в школьном курсе химии // Общество. — 2024. — № 1–3 (32). — С. 93–99.",
        database: "БД РИНЦ",
      },
      {
        text: "Samigullina A., Apezova D., Maimirova G., Isakeeva E., Aibek U. M. Influence of gender stereotypes on labor mobility and wages // Relacoes Internacionais no Mundo Atual. — 2024. — Vol. 2, No. 44. — P. 290–305.",
        database: "Scopus",
      },
      {
        text: "Samigullina A., Apezova D., Maimirova G., Tabaldieva N., Samatova Zh. Economic aspects of the foreign policy of Kyrgyzstan: analysis of modern trends // REICE. — 2024. — Vol. 12, No. 23. — P. 271–287.",
        database: "Scopus",
      },
      {
        text: "Samigullina A., Apezova D., Maimirova G., Japarova E., Bayalieva A. Assessment of transportation and logistics potential of the territory of the Southern Federal District of Russia — Kyrgyz Republic // Revista Gestão & Tecnologia. — 2024. — Vol. 24, No. 4. — P. 243–254.",
        database: "Scopus",
      },
      {
        text: "Samigullina A., Abdyldaev R., Tagaeva D., Yun E., Palamarchuk D. Digital transformation of adaptation processes among foreign students obtaining medical education in the Kyrgyz Republic // Journal on Innovation and Sustainability. — 2024. — Vol. 15, No. 4. — P. 164–171.",
        database: "Scopus",
      },
      {
        text: "Айдарбекова Ч. и другие. Коммуникация между культурами — неотъемлемая часть обучения медицинского персонала // Вестник Центрально-Азиатского международного медицинского университета. — 2024. — № 1 (8). — С. 141–145.",
        database: "БД РИНЦ",
      },
      {
        text: "Самигуллина А. Э., Аширбекова М. И., Осмоналиева Н. А., Юн Е. А., Максутали уулу А. От истории до современных тенденций в методах диагностики микробиоты влагалища // Известия вузов Кыргызстана. — 2024. — № 6. — С. 47–52.",
        database: "БД РИНЦ",
      },
    ],
  },
  {
    key: "Year2025",
    icon: LibraryBig,
    count: 10,
    publications: [
      {
        text: "Zakirov U. et al. Infection control measures at Osh City Perinatal Centre // Polish Annals of Medicine. — 2025. — Vol. 32, No. 1. — P. 26–34.",
        database: "Scopus",
      },
      {
        text: "Zakirov U. et al. Secondary Prevention Medications in 17 Countries Grouped by Income Level (PURE): A Prospective Cohort Study // Journal of the American College of Cardiology. — 2025. — Vol. 85, No. 5. — P. 436–447.",
        database: "Scopus",
      },
      {
        text: "Askerov A. et al. A systematic, standard-based, participatory assessment of a Continuous Quality Improvement project in Kyrgyzstan and Tajikistan: results for maternal care // Global Health. — 2025. — Vol. 15. — P. 1–12.",
        database: "Scopus",
      },
      {
        text: "Осмоналиева Н. А. Актуальность и частота травматизма у пожилых людей в XXI веке, закрытые повреждения грудной клетки у пожилых людей // Научно-информационный центр «Вестник науки». Сборник научных конференций. — 2025. — Часть 2. — С. 60–75.",
        database: "БД РИНЦ",
      },
      {
        text: "Самигуллина А. Э., Аширбекова М. И., Аманатов Б. К., Муратбекова Б. М., Тагаева Д. Б. Эндогенная микрофлора влагалища // Наука, новые технологии и инновации Кыргызстана. — 2025. — № 1. — С. 78–83.",
        database: "БД РИНЦ",
      },
      {
        text: "Askerov A. et al. Advancing the quality of maternal, newborn, and child healthcare: insights from pilot hospitals in the Kyrgyz Republic // Global Health. — 2025. — Vol. 15. — P. 1–13.",
        database: "Scopus",
      },
      {
        text: "Самигуллина А. Э., Аширбекова М. И., Джанузакова Н. Э., Закиров У. А., Сманалиева А. М. Актуальные аспекты изучения микробного пейзажа влагалища // Известия вузов Кыргызстана. — 2025. — № 4.",
        database: "БД РИНЦ",
      },
      {
        text: "Гумбатова Р., Баялиева А., Муратбекова Б., Юн Е., Омаралиев А. Влияние языкового кода на современное искусство Кыргызстана // Конрадо. — 2025. — Т. 21, № 104. — С. 45–52.",
        database: "Scopus",
      },
      {
        text: "Самигуллина А., Ибраимова Д., Ибраимова А., Мамбетов М. Factors increasing survival of patients with cervical cancer in the Kyrgyz Republic // Health Risk Analysis. — 2025. — Vol. 51, No. 4. — P. 165–172.",
        database: "Scopus",
      },
      {
        text: "Арыстамбекова М., Самигуллина А., Кушубекова А., Бектемир кызы З., Вишвакарма Капиндра. Современные представления о роли синдрома вагинальной инфекции в развитии преждевременных родов (обзор литературы) // Наука, новые технологии и инновации Кыргызстана. — 2025. — № 10. — С. 36–41.",
        database: "БД РИНЦ",
      },
    ],
  },
  {
    key: "Submitted",
    icon: Send,
    count: 2,
    publications: [
      {
        text: "Самигуллина А., Адырбек кызы А., Апезова Д., Абзалбекова А., Патидар Гаятри. Послеродовый эндометрит в современном акушерстве (обзор литературы) // Известия вузов Кыргызстана. — Направлена на рецензирование.",
        database: "БД РИНЦ",
      },
      {
        text: "Адырбек кызы А., Самигуллина А., Апезова Д., Абзалбекова А., Чоудхари Манджит. Современные тенденции в профилактике и клинической картине послеродового эндометрита (обзор литературы) // Известия вузов Кыргызстана. — Направлена на рецензирование.",
        database: "БД РИНЦ",
      },
    ],
  },
];

function PublicationCard({
  publication,
  index,
  numberLabel,
}: {
  publication: Publication;
  index: number;
  numberLabel: string;
}) {
  const isScopus = publication.database === "Scopus";

  return (
    <article className="rounded-[2rem] border border-border bg-background p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5 hover:shadow-md">
      <div className="mb-4 flex items-start justify-between gap-4">
        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
          {numberLabel} {index + 1}
        </span>

        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            isScopus
              ? "bg-[#304C9C] text-white"
              : "bg-muted text-muted-foreground"
          }`}
        >
          {publication.database}
        </span>
      </div>

      <p className="text-sm leading-7 text-muted-foreground">
        {publication.text}
      </p>
    </article>
  );
}

export default function ScientificActivitiesPublications({ messages }: Props) {
  const dict = messages.ScientificActivities.Publications;

  const totalPublications = publicationGroups.reduce(
    (sum, group) => sum + group.count,
    0
  );

  const scopusCount = publicationGroups.reduce(
    (sum, group) =>
      sum +
      group.publications.filter((item) => item.database === "Scopus").length,
    0
  );

  const rincCount = publicationGroups.reduce(
    (sum, group) =>
      sum +
      group.publications.filter((item) => item.database === "БД РИНЦ").length,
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

      <section className="px-4 pb-12">
        <div className="container mx-auto">
          <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
            <div className="rounded-[2rem] border border-border bg-background p-6 text-center shadow-sm">
              <div className="text-4xl font-extrabold text-primary">
                {totalPublications}
              </div>
              <p className="mt-2 text-sm font-semibold text-muted-foreground">
                {dict.Stats.Total}
              </p>
            </div>

            <div className="rounded-[2rem] border border-border bg-background p-6 text-center shadow-sm">
              <div className="text-4xl font-extrabold text-primary">
                {scopusCount}
              </div>
              <p className="mt-2 text-sm font-semibold text-muted-foreground">
                Scopus
              </p>
            </div>

            <div className="rounded-[2rem] border border-border bg-background p-6 text-center shadow-sm">
              <div className="text-4xl font-extrabold text-primary">
                {rincCount}
              </div>
              <p className="mt-2 text-sm font-semibold text-muted-foreground">
                {dict.Stats.Rinc}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="container mx-auto">
          <div className="mx-auto space-y-8 max-w-6xl">
            {publicationGroups.map((group) => {
              const Icon = group.icon;
              const groupDict = dict.Groups[group.key];

              return (
                <section
                  key={group.key}
                  className="overflow-hidden rounded-[2rem] border border-border bg-background shadow-sm"
                >
                  <div className="bg-[#304C9C] p-6 text-white md:p-8">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                      <Icon className="h-7 w-7" />
                    </div>

                    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                      <div>
                        <h2 className="text-2xl font-extrabold tracking-tight md:text-3xl">
                          {groupDict.Title}
                        </h2>

                        <p className="mt-3 max-w-3xl text-sm leading-7 text-white/75 md:text-base">
                          {groupDict.Description}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-white/15 px-5 py-3 text-sm font-bold">
                        {group.count} {dict.PublicationLabel}
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 p-6 md:p-8">
                    {group.publications.map((publication, index) => (
                      <PublicationCard
                        key={`${group.key}-${index}`}
                        publication={publication}
                        index={index}
                        numberLabel={dict.NumberLabel}
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
