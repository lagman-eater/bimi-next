import { readFileSync, writeFileSync, existsSync, readdirSync } from "node:fs";
import { dirname, basename, join, extname } from "node:path";

const root = "src/components/";
const pending = new Map();

const read = (p) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");

const change = (p, fn) => pending.set(p, fn(pending.get(p) ?? read(p)));

const once = (s, a, b) => {
  if (!s.includes(a)) {
    throw new Error("Не найден фрагмент: " + a.slice(0, 100));
  }
  return s.replace(a, () => b);
};

const between = (s, a, b, text) => {
  const i = s.indexOf(a);
  const j = s.indexOf(b, i + a.length);

  if (i < 0 || j < 0) {
    throw new Error("Не найден блок: " + a);
  }

  return s.slice(0, i) + text + s.slice(j);
};

// ==========================================
// ПОИСК ФОТОГРАФИЙ
// ==========================================

// Учитываем реальные расширения и регистр имён файлов.

function photo(...candidates) {
  for (const path of candidates) {
    const folder = join("public", dirname(path));

    if (!existsSync(folder)) continue;

    const stem = basename(path).toLowerCase();

    const match = readdirSync(folder).find(
      (name) =>
        /\.(jpg|jpeg|png|webp)$/i.test(name) &&
        name.slice(0, -extname(name).length).toLowerCase() === stem
    );

    if (match) {
      return "/" + [dirname(path), match].join("/");
    }
  }

  throw new Error("Не найдена фотография: " + candidates.join(" / "));
}

const campus = photo("images/home-page/car2", "images/car2");

const medicine = photo("images/home-page/car1", "images/car1");

const life = photo("images/home-page/insNewsGrid1", "images/insNewsGrid1");

const graduates = photo("images/graduates/_MG_7953");

const library = photo("pdf/student-life/Библиотека/_MG_0371");

const lesson = photo("pdf/student-life/Занятия/IMG_0688 6-272");

const festival = photo(
  "pdf/student-life/Праздники/WhatsApp Image 2026-05-04 at 00.22.09 (2)"
);

const q = JSON.stringify;

// ==========================================
// APPLICANTS OVERVIEW
// ==========================================

change(root + "Abiturients/ApplicantsOverview.tsx", (s) => {
  if (s.includes("data.Photos.Title")) return s;

  s = once(
    s,
    'import Link from "next/link";',
    'import Link from "next/link";\nimport Image from "next/image";'
  );

  const heroStart =
    '      <section className="relative isolate overflow-hidden';

  const heroEnd = '      <section className="mx-auto max-w-7xl px-4 py-16';

  s = between(
    s,
    heroStart,
    heroEnd,
    `      <section className="bg-gradient-to-br from-[#0F2149] to-[#304C9C] px-5 py-12 text-white sm:px-8 lg:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold">
                {data.Hero.Eyebrow}
              </span>
  
              <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                {data.Hero.Title}
              </h1>
  
              <p className="mt-5 text-lg leading-8 text-white/80">
                {data.Hero.Description}
              </p>
  
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#programs"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-[#0F2149]"
                >
                  {data.Hero.ProgramsButton}
                  <ArrowRight className="h-4 w-4" />
                </a>
  
                <Link
                  href={base + "/rules-for-docs/"}
                  className="rounded-xl border border-white/40 px-6 py-3 font-bold text-white"
                >
                  {data.Hero.RulesButton}
                </Link>
              </div>
  
              <p className="mt-7 border-l-2 border-white/40 pl-4 leading-7 text-white/80">
                {data.Hero.Tagline}
              </p>
            </div>
  
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/20 shadow-2xl">
              <Image
                src={${q(campus)}}
                alt={data.Photos.Campus}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>
  
  `
  );

  const anchor = '      <section className="mx-4 rounded-[2rem]';

  const idx = s.indexOf(anchor);

  if (idx < 0) {
    throw new Error("ApplicantsOverview: не найден блок контактов");
  }

  return (
    s.slice(0, idx) +
    `      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
          <h2 className="text-3xl font-extrabold text-[#0F2149] sm:text-4xl">
            {data.Photos.Title}
          </h2>
  
          <p className="mt-4 max-w-3xl leading-8 text-slate-600">
            {data.Photos.Description}
          </p>
  
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {[
              {
                src: ${q(library)},
                label: data.Photos.Library,
              },
              {
                src: ${q(lesson)},
                label: data.Photos.Study,
              },
              {
                src: ${q(festival)},
                label: data.Photos.Life,
              },
            ].map(({ src, label }) => (
              <figure
                key={src}
                className="overflow-hidden rounded-2xl border border-[#DFE6F2] bg-white shadow-sm"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={src}
                    alt={label}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
  
                <figcaption className="p-4 font-bold text-[#0F2149]">
                  {label}
                </figcaption>
              </figure>
            ))}
          </div>
  
          <Link
            href={"/" + lang + "/student-life/"}
            className="mt-6 inline-flex items-center gap-2 font-bold text-[#304C9C] hover:underline"
          >
            {data.Photos.More}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
  
  ` +
    s.slice(idx)
  );
});

// ==========================================
// PROGRAMS CATALOG
// ==========================================

change(root + "Abiturients/ProgramsCatalog.tsx", (s) => {
  if (s.includes("data-program-cover")) return s;

  s = once(
    s,
    'import Link from "next/link";',
    'import Link from "next/link";\nimport Image from "next/image";'
  );

  return once(
    s,
    '              <div className="relative flex items-start gap-4">',
    `              <div
                  data-program-cover
                  className={"relative mb-5 flex aspect-[16/7] items-center justify-center overflow-hidden rounded-2xl " + tint}
                >
                  {key === "Medicine" ? (
                    <Image
                      src={${q(medicine)}}
                      alt={program.Title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  ) : (
                    <Icon
                      className="h-16 w-16 opacity-70"
                      aria-hidden="true"
                    />
                  )}
                </div>
  
                <div className="relative flex items-start gap-4">`
  );
});

// ==========================================
// HOME PAGE MAIN
// ==========================================

change(root + "HomePageMain/HomePageMain.tsx", (s) => {
  if (s.includes("dict.Visual.Slides")) return s;

  s = once(
    s,
    'import { useEffect, useRef } from "react";',
    'import { useEffect } from "react";\nimport Link from "next/link";\nimport ProgramsCatalog from "../Abiturients/ProgramsCatalog";'
  );

  s = once(
    s,
    'import { Navigation, Autoplay } from "swiper/modules";',
    'import { Navigation, Pagination, A11y } from "swiper/modules";'
  );

  s = s
    .replace('import dynamic from "next/dynamic";\n', "")
    .replace('import AOS from "aos";\n', "")
    .replace('import { PlayCircle } from "lucide-react";\n', "")
    .replace('import styles from "./HomePageMain.module.css";\n', "");

  s = between(
    s,
    "const GeneralMedicineCarousel = dynamic(",
    "export default function HomePageMain",
    ""
  );

  s = s.replace(
    /  const prevRef = useRef[^\n]*\n  const nextRef = useRef[^\n]*\n/,
    ""
  );

  s = s.replace(/  const slideSuffix = [^\n]*\n/, "");

  s = s.replaceAll(
    "/institute/normative-documents",
    "/university/normative-documents"
  );

  // Быстрая ссылка для всех абитуриентов,
  // а не только на правила для иностранцев.

  s = once(
    s,
    "href: `/${lang}/abiturients/rules-for-docs`,",
    "href: `/${lang}/abiturients/`,"
  );

  // Новый слайдер на существующем Swiper.

  s = between(
    s,
    '      <div className="relative lg:min-h-[300px]">',
    '      <section className="bg-gradient-to-b from-primary/5',
    `      <section className="bg-[#0F2149]">
          <Swiper
            modules={[Navigation, Pagination, A11y]}
            navigation
            pagination={{ clickable: true }}
            a11y={{
              prevSlideMessage: dict.Visual.Previous,
              nextSlideMessage: dict.Visual.Next,
              paginationBulletMessage: dict.Visual.GoToSlide,
            }}
            className="[--swiper-navigation-color:white] [--swiper-pagination-color:white] [--swiper-pagination-bullet-inactive-color:white]"
          >
            {[
              {
                src: ${q(campus)},
                href: "/university/about/",
              },
              {
                src: ${q(medicine)},
                href: "/abiturients/programs/",
              },
              {
                src: ${q(life)},
                href: "/student-life/",
              },
              {
                src: ${q(graduates)},
                href: "/graduates/",
              },
            ].map(({ src, href }, index) => {
              const slide = dict.Visual.Slides[index];
              const Heading = index === 0 ? "h1" : "h2";
  
              return (
                <SwiperSlide key={href}>
                  <div className="relative isolate grid min-h-[520px] items-center overflow-hidden px-12 py-16 text-white sm:px-20 lg:min-h-[580px]">
                    <Image
                      src={src}
                      alt=""
                      fill
                      priority={index === 0}
                      sizes="100vw"
                      className="object-cover"
                    />
  
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0F2149]/95 via-[#0F2149]/80 to-[#0F2149]/40" />
  
                    <div className="relative mx-auto w-full max-w-7xl">
                      <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-blue-100">
                        {dict.Visual.Eyebrow}
                      </p>
  
                      <Heading className="max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                        {slide.Title}
                      </Heading>
  
                      <p className="mt-5 max-w-2xl text-base leading-8 text-white/90 sm:text-xl">
                        {slide.Description}
                      </p>
  
                      <Link
                        href={"/" + lang + href}
                        className="mt-8 inline-flex rounded-xl bg-white px-6 py-3 font-bold text-[#304C9C] hover:bg-blue-50"
                      >
                        {slide.Button}
                      </Link>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </section>
  
        <div className="bg-[#F3F7FD] py-6">
          {renderButtons()}
        </div>
  
  `
  );

  // Быстрые ссылки больше не дублируются
  // отдельно для мобильных устройств.

  s = s.replace(
    '              <div className="block lg:hidden">{renderButtons()}</div>\n\n',
    ""
  );

  // На странице должен остаться один основной h1.

  s = once(
    s,
    '<h1 className="text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">\n                {dict.Middle.Title}\n              </h1>',
    '<h2 className="text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">\n                {dict.Middle.Title}\n              </h2>'
  );

  // Старое описание исключительно лечебного дела
  // и медицинскую карусель заменяем общим каталогом.

  s = between(
    s,
    '      <section className="w-full bg-[#F0F4FA] bg-[url(',
    '      <section\n        className="w-full bg-white"',
    `      <section className="bg-[#F3F7FD] px-4 py-16 sm:px-6 lg:py-20">
          <ProgramsCatalog
            lang={lang}
            data={messages.Abiturients.Rebuild.Programs}
          />
        </section>
  
  `
  );

  s = s.replaceAll(
    "href={`/${lang}/abiturients/rules-for-docs`}",
    "href={`/${lang}/abiturients/`}"
  );

  return s;
});

// ==========================================
// ПЕРЕВОДЫ
// ==========================================

const content = {
  ru: {
    title: "Бишкекский международный университет",

    about: [
      "Об университете",
      "БМУ ведёт свою историю с 2019 года.",
      "Сегодня университет развивает образование в области медицины, менеджмента, туризма и информационных технологий.",
      "В основе развития — фундаментальное образование, практическая подготовка и современные образовательные технологии.",
      "Подробнее о направлениях и условиях поступления — в каталоге образовательных программ.",
    ],

    slides: [
      [
        "Бишкекский международный университет",
        "Международное образование. Новые возможности.",
        "Об университете",
      ],
      [
        "Выбирай направление. Создавай будущее.",
        "Медицина, менеджмент, туризм и информационные технологии.",
        "Образовательные программы",
      ],
      [
        "Студенческая жизнь",
        "Учёба, общение, мероприятия и новые знакомства.",
        "Студенческая жизнь",
      ],
      [
        "Наши выпускники",
        "Образование — начало профессионального пути.",
        "Выпускникам",
      ],
    ],

    photos: [
      "Жизнь в БМУ",
      "Познакомьтесь с образовательной средой и студенческими мероприятиями.",
      "Здание университета",
      "Библиотека",
      "Учебные занятия",
      "Студенческие мероприятия",
      "Больше о студенческой жизни",
    ],

    controls: [
      "Предыдущий слайд",
      "Следующий слайд",
      "Перейти к слайду {{index}}",
    ],

    keywords:
      "БМУ, Бишкекский международный университет, медицина, менеджмент, туризм, информационные технологии",

    brand: "БМУ",
    applicants: "Абитуриентам",
  },

  en: {
    title: "Bishkek International University",

    about: [
      "About the University",
      "BIU traces its history back to 2019.",
      "Today the University is developing education in medicine, management, tourism and information technology.",
      "Its development focuses on foundational education, practical training and modern educational technologies.",
      "Explore the program catalog for study options and admission information.",
    ],

    slides: [
      [
        "Bishkek International University",
        "International education. New opportunities.",
        "About the University",
      ],
      [
        "Choose your path. Create your future.",
        "Medicine, management, tourism and information technology.",
        "Study programs",
      ],
      [
        "Student life",
        "Learning, friendships, activities and new experiences.",
        "Student life",
      ],
      [
        "Our graduates",
        "Education is the beginning of a professional journey.",
        "For graduates",
      ],
    ],

    photos: [
      "Life at BIU",
      "Explore the learning environment and student activities.",
      "University building",
      "Library",
      "Classes",
      "Student events",
      "Explore student life",
    ],

    controls: ["Previous slide", "Next slide", "Go to slide {{index}}"],

    keywords:
      "BIU, Bishkek International University, medicine, management, tourism, information technology",

    brand: "BIU",
    applicants: "For applicants",
  },

  kg: {
    title: "Бишкек эл аралык университети",

    about: [
      "Университет жөнүндө",
      "БМУнун тарыхы 2019-жылдан башталат.",
      "Бүгүн университет медицина, менеджмент, туризм жана маалыматтык технологиялар багыттарында билим берүүнү өнүктүрөт.",
      "Өнүгүүнүн негизин фундаменталдык билим берүү, практикалык даярдык жана заманбап билим берүү технологиялары түзөт.",
      "Багыттар жана кабыл алуу шарттары тууралуу маалыматты билим берүү программаларынын каталогунан алыңыз.",
    ],

    slides: [
      [
        "Бишкек эл аралык университети",
        "Эл аралык билим берүү. Жаңы мүмкүнчүлүктөр.",
        "Университет жөнүндө",
      ],
      [
        "Багытыңды танда. Келечегиңди түз.",
        "Медицина, менеджмент, туризм жана маалыматтык технологиялар.",
        "Билим берүү программалары",
      ],
      [
        "Студенттик жашоо",
        "Окуу, баарлашуу, иш-чаралар жана жаңы таанышуулар.",
        "Студенттик жашоо",
      ],
      [
        "Биздин бүтүрүүчүлөр",
        "Билим алуу — кесиптик жолдун башталышы.",
        "Бүтүрүүчүлөргө",
      ],
    ],

    photos: [
      "БМУдагы жашоо",
      "Билим берүү чөйрөсү жана студенттик иш-чаралар менен таанышыңыз.",
      "Университеттин имараты",
      "Китепкана",
      "Окуу сабактары",
      "Студенттик иш-чаралар",
      "Студенттик жашоо тууралуу кененирээк",
    ],

    controls: ["Мурунку слайд", "Кийинки слайд", "{{index}}-слайдга өтүү"],

    keywords:
      "БМУ, Бишкек эл аралык университети, медицина, менеджмент, туризм, маалыматтык технологиялар",

    brand: "БМУ",
    applicants: "Абитуриенттерге",
  },
};

// ==========================================
// ОБНОВЛЯЕМ СЛОВАРИ
// ==========================================

for (const [lang, x] of Object.entries(content)) {
  change("messages/" + lang + "/translation.json", (s) => {
    const data = JSON.parse(s);
    const h = data.HomePageMain;

    h.Visual = {
      Eyebrow: x.brand,
      Previous: x.controls[0],
      Next: x.controls[1],
      GoToSlide: x.controls[2],

      Slides: x.slides.map(([Title, Description, Button]) => ({
        Title,
        Description,
        Button,
      })),
    };

    const [Title, Text1, Text2, Text3, Text4] = x.about;

    h.Middle = {
      Title,
      Text1,
      Text2,
      Text3,
      Text4,
    };

    h.Upper.List.Item1 = x.brand;
    h.Upper.List.Item2 = x.applicants;

    if (lang === "kg") {
      h.Enrollment.Title2 = "БМУга";
    }

    const [photoTitle, Description, Campus, Library, Study, Life, More] =
      x.photos;

    data.Abiturients.Rebuild.Photos = {
      Title: photoTitle,
      Description,
      Campus,
      Library,
      Study,
      Life,
      More,
    };

    data["meta-home"] = {
      ...data["meta-home"],
      title: x.title,
      description: x.about[2],
      keywords: x.keywords,
    };

    return JSON.stringify(data, null, 2) + "\n";
  });
}

// ==========================================
// СОХРАНЕНИЕ
// ==========================================

// Запись начинается только после подготовки
// всех изменений и успешных проверок.

for (const [path, text] of pending) {
  writeFileSync(path, text, "utf8");
  console.log("Обновлено:", path);
}

console.log("Готово. Проверь главную и /abiturients/ на трёх языках.");
