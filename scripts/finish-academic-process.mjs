import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const components = "src/components/Students/AcademicProcess";
const routes = "src/app/[lang]/students/academic-process";

const pending = new Map();

const read = (path) => readFileSync(path, "utf8").replace(/\r\n/g, "\n");

function replace(s, old, next) {
  if (!s.includes(old)) {
    throw new Error("Не найден фрагмент: " + old.slice(0, 100));
  }

  return s.replace(old, () => next);
}

const portal = "https://ebilim.bimi.edu.kg/";

const catalog =
  "https://drive.google.com/file/d/1ERikG7WAiCWTrr9EyzvP_piAV7LPj7JO/view?usp=drive_link";

// ==========================================
// ACADEMIC PROCESS
// ==========================================

const main = components + "/AcademicProcess.tsx";

let s = read(main);

if (!s.includes("dict.DocumentsUnavailable")) {
  // Убираем фильтрацию отсутствующих календарей.
  // Регулярное выражение не зависит от отступов.

  const calendarPattern =
    /(const\s+calendarActions\s*=\s*\[[\s\S]*?\])\s*\.filter\(\s*\(?(\w+)\)?\s*=>\s*!isEmptyHref\(\s*\2\.href\s*\)\s*\)\s*;/;

  if (calendarPattern.test(s)) {
    s = s.replace(calendarPattern, "$1;");
  } else if (!/const\s+calendarActions\s*=\s*\[[\s\S]*?\]\s*;/.test(s)) {
    throw new Error("Не найден массив calendarActions");
  }

  // Удаляем старую кнопку каталога элективов.

  s = s.replace(
    /\{\s*label\s*:\s*dict\.ElectiveCourses\.CatalogButton\s*,[^{}]*\}\s*,?\s*/,
    ""
  );

  // Показываем заглушки для отсутствующих календарей.

  const mapPattern =
    /\{\s*calendarActions\.map\(\s*\(?\s*action\s*\)?\s*=>\s*\(\s*<ActionButton\b/;

  if (!mapPattern.test(s)) {
    throw new Error("Не найден JSX calendarActions.map");
  }

  s = s.replace(
    mapPattern,
    `{calendarActions.map((action) => isEmptyHref(action.href) ? (
                  <div
                    key={action.label}
                    className="flex flex-col gap-1 rounded-2xl border border-dashed border-border bg-muted/30 p-4"
                  >
                    <span className="font-semibold text-foreground">
                      {action.label}
                    </span>

                    <span className="text-sm text-muted-foreground">
                      {dict.DocumentsUnavailable}
                    </span>
                  </div>
                ) : (
                  <ActionButton`
  );
}

pending.set(main, s);

// ==========================================
// ПЕРЕВОДЫ
// ==========================================

const texts = {
  ru: {
    classDescription:
      "Актуальное расписание учебных занятий размещается на образовательном портале университета, а также дублируется на информационном стенде «Расписание занятий».",

    memo: "Памятка студенту БМУ",
    unavailable: "Документ будет загружен позже",

    exam: "Расписание экзаменов",

    examDescription:
      "Расписание экзаменационной сессии. Ранее опубликованные материалы доступны по ссылке ниже; отдельные файлы по семестрам будут добавлены после предоставления.",

    examLink: "Открыть папку с расписанием экзаменов",

    syllabi: "Элективные курсы (силлабусы)",

    syllabiDescription:
      "Ознакомьтесь с каталогом элективных курсов. Силлабусы по семестрам будут размещены после предоставления файлов.",

    catalogLink: "Открыть каталог элективных курсов",

    semester: "Семестр",
    semesterTitle: "Документы по семестрам",

    empty: "Отдельные документы по семестрам будут добавлены позже.",

    back: "Вернуться к учебному процессу",
    survey: "Пройти анкетирование",
  },

  en: {
    classDescription:
      "The current class schedule is available on the University’s educational portal and is also displayed on the information board “Class Schedule”.",

    memo: "BIU Student Memo",
    unavailable: "Document will be uploaded later",

    exam: "Exam Schedule",

    examDescription:
      "Examination session schedule. Previously published materials are available through the link below. Individual semester files will be added when provided.",

    examLink: "Open the exam schedule folder",

    syllabi: "Elective Courses (Syllabi)",

    syllabiDescription:
      "Explore the elective course catalog. Semester-specific syllabi will be published when the files are provided.",

    catalogLink: "Open elective course catalog",

    semester: "Semester",
    semesterTitle: "Documents by semester",

    empty: "Individual semester documents will be added later.",

    back: "Back to Academic Process",
    survey: "Take the survey",
  },

  kg: {
    classDescription:
      "Сабактардын актуалдуу кезмети университеттин билим берүү порталында жайгаштырылган, ошондой эле «Сабактардын кезмети» маалымат тактасында да жарыяланат.",

    memo: "БМУнун студентине эскертме",
    unavailable: "Документ кийинчерээк жүктөлөт",

    exam: "Экзамендердин кезмети",

    examDescription:
      "Экзамендик сессиянын кезмети. Мурда жарыяланган материалдар төмөнкү шилтеме аркылуу жеткиликтүү. Семестрлер боюнча өзүнчө файлдар берилгенден кийин кошулат.",

    examLink: "Экзамендердин кезмети бар папканы ачуу",

    syllabi: "Элективдик курстар (силлабустар)",

    syllabiDescription:
      "Элективдик курстардын каталогу менен таанышыңыз. Семестрлер боюнча силлабустар файлдар берилгенден кийин жарыяланат.",

    catalogLink: "Элективдик курстардын каталогун ачуу",

    semester: "Семестр",
    semesterTitle: "Семестрлер боюнча документтер",

    empty: "Семестрлер боюнча өзүнчө документтер кийинчерээк кошулат.",

    back: "Окуу процессине кайтуу",
    survey: "Анкетадан өтүү",
  },
};

// ==========================================
// ДОКУМЕНТЫ БРС
// ==========================================

const brs = {
  ru: [
    "Памятка студенту по БРС 2025  русский.pdf",
    "Памятка студенту по БРС 2023 русский.pdf",
  ],
  en: [
    "Памятка студенту по БРС 2025  английский.pdf",
    "Памятка студенту по БРС -2023 английский.pdf",
  ],
};

// ==========================================
// ОБНОВЛЕНИЕ СЛОВАРЕЙ
// ==========================================

for (const [lang, t] of Object.entries(texts)) {
  const path = `messages/${lang}/translation.json`;
  const data = JSON.parse(read(path));

  const d = data.Students.AcademicProcess;

  // Расписание занятий.

  d.ClassSchedule.Href = portal;
  d.ClassSchedule.Description = t.classDescription;

  // Памятка студента.

  d.StudentMemo.Title = t.memo;
  d.DocumentsUnavailable = t.unavailable;

  // Сохраняем существующую ссылку Google Drive.

  d.ExamSchedule.ArchiveHref ??= /^https?:\/\//.test(d.ExamSchedule.Href)
    ? d.ExamSchedule.Href
    : "";

  d.ExamSchedule.Href = "/students/academic-process/exam-schedule/";

  d.ExamSchedule.Description = t.examDescription;

  // Разделяем каталог и анкетирование.

  d.ElectiveCourses.CatalogHref = catalog;

  d.ElectiveCourses.CoursesHref = "/students/academic-process/syllabi/";

  d.ElectiveCourses.SurveyHref = "/students/academic-process/elective-courses/";

  d.Sections[3] = t.syllabi;

  // Переводы двух новых страниц.

  d.DocumentPages = {
    ExamTitle: t.exam,
    ExamDescription: t.examDescription,
    ExamLink: t.examLink,

    SyllabiTitle: t.syllabi,
    SyllabiDescription: t.syllabiDescription,
    CatalogLink: t.catalogLink,

    Semester: t.semester,
    SemesterTitle: t.semesterTitle,
    Empty: t.empty,
    Back: t.back,
    Survey: t.survey,
  };

  // Используем PDF вместо PNG, только если файл
  // действительно существует внутри public.

  const docs = d.RatingSystem.Documents;

  const names = [
    "Положение о БРС 2025 год.pdf",
    "Положение о Бально-рейтинговой системе 2023 года.pdf",
    ...(brs[lang] ?? brs.ru),
  ];

  names.forEach((name, i) => {
    if (docs[i] && existsSync("public/pdf/" + name)) {
      docs[i].Href = "/pdf/" + name;
    }
  });

  // Кыргызская версия БРС пока использует русские документы.

  if (lang === "kg") {
    for (const item of docs) {
      const label = " (орус тилинде)";

      if (!item.Label.endsWith(label)) {
        item.Label += label;
      }
    }
  }

  // Исправляем также адрес электронной библиотеки.

  const json = JSON.stringify(data, null, 2).replaceAll(
    "https://ebilim.BIU.edu.kg/",
    portal
  );

  pending.set(path, json + "\n");
}

// ==========================================
// ОБЩИЙ КОМПОНЕНТ ДЛЯ ДВУХ НОВЫХ СТРАНИЦ
// ==========================================

const docsComponent = components + "/SemesterDocuments.tsx";

if (!existsSync(docsComponent)) {
  pending.set(
    docsComponent,
    `import Link from "next/link";
  import {
    ArrowLeft,
    ArrowRight,
    CalendarDays,
    BookOpen,
  } from "lucide-react";
  
  import AcademicProcessBreadcrumbs from "./AcademicProcessBreadcrumbs";
  import InstituteDocumentCard from "@/components/Institute/shared/InstituteDocumentCard";
  
  type Lang = "ru" | "en" | "kg";
  type Kind = "exams" | "syllabi";
  
  type SemesterDocument = {
    semester: number;
    href: string;
  };
  
  // Добавлять только подтверждённые документы
  // и соответствующие номера семестров.
  
  const semesterDocuments: Record<Kind, SemesterDocument[]> = {
    exams: [],
    syllabi: [],
  };
  
  export default function SemesterDocuments({
    messages,
    lang,
    kind,
  }: {
    messages: any;
    lang: Lang;
    kind: Kind;
  }) {
    const d = messages.Students.AcademicProcess;
    const t = d.DocumentPages;
  
    const exams = kind === "exams";
  
    const title = exams
      ? t.ExamTitle
      : t.SyllabiTitle;
  
    const description = exams
      ? t.ExamDescription
      : t.SyllabiDescription;
  
    const href = exams
      ? d.ExamSchedule.ArchiveHref
      : d.ElectiveCourses.CatalogHref;
  
    const Icon = exams ? CalendarDays : BookOpen;
  
    const base =
      "/" + lang + "/students/academic-process/";
  
    const docs = semesterDocuments[kind];
  
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <AcademicProcessBreadcrumbs
          lang={lang}
          items={[
            {
              label: d.Hero.Title,
              href: base,
            },
            {
              label: title,
            },
          ]}
        />
  
        <header className="rounded-[2rem] bg-gradient-to-br from-[#10254D] to-[#304C9C] p-7 text-white md:p-12">
          <Icon className="mb-5 h-10 w-10" />
  
          <h1 className="text-3xl font-extrabold md:text-5xl">
            {title}
          </h1>
  
          <p className="mt-5 max-w-3xl leading-8 text-white/90">
            {description}
          </p>
  
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-[#304C9C]"
            >
              {exams ? t.ExamLink : t.CatalogLink}
              <ArrowRight className="h-4 w-4" />
            </a>
          )}
        </header>
  
        <section className="mt-10">
          <h2 className="text-2xl font-bold text-foreground">
            {t.SemesterTitle}
          </h2>
  
          {docs.length > 0 ? (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {docs.map((doc) => (
                <InstituteDocumentCard
                  key={doc.href}
                  title={t.Semester + " " + doc.semester}
                  href={doc.href}
                  buttonLabel={d.OpenButton}
                  unavailableLabel={d.DocumentsUnavailable}
                />
              ))}
            </div>
          ) : (
            <p className="mt-5 rounded-2xl border border-dashed border-border bg-muted/30 p-6 text-muted-foreground">
              {t.Empty}
            </p>
          )}
        </section>
  
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href={base}
            className="inline-flex items-center gap-2 font-bold text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.Back}
          </Link>
  
          {!exams && (
            <Link
              href={base + "elective-courses/"}
              className="rounded-xl bg-primary px-5 py-3 font-bold text-primary-foreground"
            >
              {t.Survey}
            </Link>
          )}
        </div>
      </div>
    );
  }
  `
  );
}

// ==========================================
// СОЗДАЁМ МАРШРУТЫ
// ==========================================

for (const [slug, kind] of [
  ["exam-schedule", "exams"],
  ["syllabi", "syllabi"],
]) {
  const path = `${routes}/${slug}/page.tsx`;

  if (!existsSync(path)) {
    pending.set(
      path,
      `import { getDictionary } from "@/app/[lang]/dictionaries";
  import SemesterDocuments from "@/components/Students/AcademicProcess/SemesterDocuments";
  
  export default async function Page({
    params: { lang },
  }: {
    params: { lang: "en" | "ru" | "kg" };
  }) {
    const messages = await getDictionary(lang);
  
    return (
      <SemesterDocuments
        messages={messages}
        lang={lang}
        kind="${kind}"
      />
    );
  }
  `
    );
  }
}

// ==========================================
// СОХРАНЯЕМ ВСЕ ИЗМЕНЕНИЯ
// ==========================================

for (const [path, content] of pending) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content, "utf8");

  console.log("Обновлено:", path);
}

console.log("Учебный процесс обновлён.");
