import { readFileSync, writeFileSync, existsSync } from "node:fs";

const root = "src/components/Graduates/";
const files = new Map();

const read = (path) => readFileSync(path, "utf8").replace(/\r\n/g, "\n");

function change(path, fn) {
  files.set(path, fn(files.get(path) ?? read(path)));
}

function replace(s, old, next) {
  if (!s.includes(old)) {
    throw new Error(`Не найден фрагмент: ${old.slice(0, 80)}`);
  }
  return s.replace(old, next);
}

const gallery = [
  "_MG_7950.jpg",
  "_MG_7953.jpg",
  "_MG_8038.jpg",
  "_MG_8102.jpg",
  "_MG_8061.jpg",
  "_MG_7574.jpg",
  "_MG_7755.jpg",
  "_MG_7931.jpg",
];

const posters = [
  "WhatsApp Image 2026-05-05 at 09.41.49.jpeg",
  "WhatsApp Image 2026-05-05 at 12.26.36.jpeg",
  ...[1, 2, 3, 5, 6, 7].map(
    (n) => `WhatsApp Image 2026-05-05 at 12.26.36 (${n}).jpeg`
  ),
];

for (const name of [...gallery, ...posters]) {
  if (!existsSync(`public/images/graduates/${name}`)) {
    console.warn(`Проверь фотографию: ${name}`);
  }
}

change(root + "Graduates.tsx", (s) => {
  if (s.includes('id="graduation-gallery"')) return s;

  s = replace(
    s,
    'src="/images/graduates/_MG_8102.jpg"',
    'src="/images/graduates/_MG_7953.jpg"'
  );

  const section = `
      {/* Graduation cohorts */}
      <section className="px-4 pb-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-extrabold text-foreground md:text-4xl">
            {dict.Cohorts.Title}
          </h2>

          <p className="mt-4 text-muted-foreground">
            {dict.Cohorts.Description}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {dict.EmploymentAnalysis.Statistics.Table.Rows.map(
              (row: { Year: string; Total: string }) => (
                <article
                  key={row.Year}
                  className="rounded-2xl border border-border bg-background p-5 shadow-sm"
                >
                  <GraduationCap className="mb-4 h-7 w-7 text-primary" />

                  <h3 className="font-bold">
                    {row.Year}
                  </h3>

                  <p className="mt-3 text-3xl font-extrabold text-primary">
                    {row.Total}
                  </p>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {dict.Cohorts.CountLabel}
                  </p>
                </article>
              )
            )}
          </div>
        </div>
      </section>

      {/* Graduation gallery */}
      <section
        id="graduation-gallery"
        className="px-4 pb-20"
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-extrabold text-foreground md:text-4xl">
            {dict.Gallery.Title}
          </h2>

          <p className="mt-4 text-muted-foreground">
            {dict.Gallery.Description}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {${JSON.stringify(gallery)}.map((name, index) => (
              <a
                key={name}
                href={\`/images/graduates/\${name}\`}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-primary/5"
              >
                <Image
                  src={\`/images/graduates/\${name}\`}
                  alt={\`\${dict.Gallery.ImageAlt} \${index + 1}\`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
`;

  const end = s.lastIndexOf("    </div>");

  if (end < 0) {
    throw new Error("Graduates.tsx: не найден конец страницы");
  }

  return s.slice(0, end) + section + s.slice(end);
});

change(root + "BestGraduates.tsx", (s) => {
  const rawPattern = /const graduatesRaw = \[([\s\S]*?)\n  \];/;

  if (!rawPattern.test(s)) {
    throw new Error("Не найден массив graduatesRaw");
  }

  s = s.replace(rawPattern, (_, body) => {
    const entries = [...body.matchAll(/^    \{\r?\n[\s\S]*?^    \},/gm)]
      .map((m) => m[0])
      .filter((entry) =>
        posters.some((name) =>
          entry.includes("/images/graduates/" + name + '"')
        )
      );

    if (entries.length !== posters.length) {
      throw new Error("BestGraduates.tsx: список постеров не совпадает");
    }

    return "const graduatesRaw = [\n" + entries.join("\n") + "\n  ];";
  });

  s = s.replace(
    "relative h-28 w-28 overflow-hidden rounded-full border-4 border-primary/10 bg-primary/5 shadow-sm",
    "relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-primary/5"
  );

  s = s.replace(
    'className="object-cover object-center transition-transform duration-300 group-hover:scale-105"\n                    />',
    'className="object-contain transition-transform duration-300 group-hover:scale-105"\n                    />'
  );

  s = s.replace(
    "description: dict.Cards.Mark + ' ' + graduate.description,",
    'description: graduate.description === "-" ? dict.Cards.Qualified : `${dict.Cards.Mark} ${graduate.description}`,'
  );

  return s;
});

change(root + "GraduatesQuestionnaire.tsx", (s) =>
  s.replaceAll('/edit"', '/viewform"')
);

const copy = {
  ru: {
    cohorts: [
      "Пять выпусков",
      "Данные ранее опубликованного отчёта за 2024–2026 годы.",
      "выпускников",
    ],
    best: "Достижения выпускников медицинской программы.",
    cards:
      "Поздравительные материалы и результаты квалификационных экзаменов. Нажмите на карточку, чтобы открыть изображение.",
    qualified: "Квалификационный экзамен пройден",
    past: "Зимний выпуск 2026 года составил 29 человек. В отчёте указано, что они готовили документы для регистрации на FMGE в июне 2026 года. Более свежих данных пока нет.",
    label: "выпускников зимнего выпуска 2026 года",
    pending: "Нет обновлённых данных",
    gallery: "Фотографии выпускных мероприятий и вручения дипломов.",
  },

  en: {
    cohorts: [
      "Five graduation cohorts",
      "Data from the previously published 2024–2026 report.",
      "graduates",
    ],
    best: "Achievements of medical program graduates.",
    cards:
      "Congratulatory posters and qualifying examination results. Select a card to view the image.",
    qualified: "Qualifying examination passed",
    past: "The winter 2026 cohort comprised 29 graduates. The report stated that they were preparing documents for FMGE registration in June 2026. More recent results are not yet available.",
    label: "graduates in the winter 2026 cohort",
    pending: "No updated data",
    gallery: "Photographs of graduation events and diploma ceremonies.",
  },

  kg: {
    cohorts: [
      "Беш бүтүрүү тобу",
      "2024–2026-жылдар боюнча мурда жарыяланган отчёттун маалыматтары.",
      "бүтүрүүчү",
    ],
    best: "Медициналык программанын бүтүрүүчүлөрүнүн жетишкендиктери.",
    cards:
      "Куттуктоо материалдары жана квалификациялык экзамендердин жыйынтыктары. Сүрөттү көрүү үчүн карточканы басыңыз.",
    qualified: "Квалификациялык экзамен тапшырылган",
    past: "2026-жылдын кышкы чыгарылышында 29 бүтүрүүчү окуусун аяктаган. Отчётто алардын 2026-жылдын июнь айындагы FMGE экзаменине катталуу үчүн документтерди даярдап жатканы көрсөтүлгөн. Жаңыртылган маалымат азырынча жок.",
    label: "2026-жылдын кышкы чыгарылышындагы бүтүрүүчү",
    pending: "Жаңыртылган маалымат жок",
    gallery: "Бүтүрүү аземдеринин жана диплом тапшыруунун сүрөттөрү.",
  },
};


function branding(value, lang) {
  if (Array.isArray(value)) {
    return value.map((v) => branding(v, lang));
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, branding(v, lang)])
    );
  }

  if (typeof value !== "string") return value;

  const pairs = {
    ru: [
      ["с институтом", "с университетом"],
      ["выпускников института", "выпускников университета"],
      ["институту", "университету"],
      ["Институт осуществляет", "Университет осуществляет"],
    ],
    en: [
      ["the institute’s graduates", "the University’s graduates"],
      ["the institute", "the University"],
      ["The institute", "The University"],
    ],
    kg: [
      ["БЭАУнин", "БМУнун"],
      ["БЭАУде", "БМУда"],
      ["БЭАУ", "БМУ"],
      ["институттун", "университеттин"],
      ["Институттун", "Университеттин"],
      ["институт менен", "университет менен"],
      ["институтка", "университетке"],
      ["Институт бүтүрүүчүлөрдү", "Университет бүтүрүүчүлөрдү"],
    ],
  };

  return pairs[lang].reduce((s, [a, b]) => s.replaceAll(a, b), value);
}


for (const [lang, x] of Object.entries(copy)) {
  change(`messages/${lang}/translation.json`, (s) => {
    const data = JSON.parse(s);

    const report = data.Graduates.EmploymentAnalysis.Report.Paragraphs.slice();

    const g = (data.Graduates = branding(data.Graduates, lang));

    g.Cohorts = {
      Title: x.cohorts[0],
      Description: x.cohorts[1],
      CountLabel: x.cohorts[2],
    };

    g.Gallery.Description = x.gallery;

    g.BestGraduates.Hero.Description = x.best;
    g.BestGraduates.Cards.Description = x.cards;
    g.BestGraduates.Cards.Qualified = x.qualified;

    g.EmploymentAnalysis.Report.Paragraphs = report;

    g.EmploymentAnalysis.Report.Paragraphs[3] = x.past;

    g.EmploymentAnalysis.Report.Highlights[3].Label = x.label;

    g.EmploymentAnalysis.Statistics.Table.Rows[4].Passed = x.pending;

    return JSON.stringify(data, null, 2) + "\n";
  });
}

for (const [path, content] of files) {
  writeFileSync(path, content, "utf8");
  console.log(`Обновлено: ${path}`);
}

console.log("Раздел выпускников обновлён.");
