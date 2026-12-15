import fs from "node:fs";
import path from "node:path";

const app = "src/app/[lang]";
const langs = ["ru", "en", "kg"];
const pending = new Map();
const missing = [];

const read = (p) => fs.readFileSync(p, "utf8");

for (const dir of [app, "messages", "public"]) {
  if (!fs.existsSync(dir)) {
    throw new Error("Запусти из корня проекта: " + dir);
  }
}

// ==========================================
// ПОИСК ФАЙЛОВ С УЧЁТОМ РЕГИСТРА
// ==========================================

function asset(url) {
  try {
    url = decodeURIComponent(url);
  } catch {}

  let dir = "public";
  const parts = [];

  for (const part of url.split("/").filter(Boolean)) {
    if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) {
      return "";
    }

    const names = fs.readdirSync(dir);

    const matches = names.filter((n) => n.toLowerCase() === part.toLowerCase());

    const name = names.includes(part)
      ? part
      : matches.length === 1
      ? matches[0]
      : null;

    if (!name) return "";

    parts.push(name);
    dir = path.join(dir, name);
  }

  return fs.existsSync(dir) && fs.statSync(dir).isFile()
    ? "/" + parts.join("/")
    : "";
}

const firstAsset = (...urls) => urls.map(asset).find(Boolean) || "";

// ==========================================
// ВОССТАНОВЛЕНИЕ АНГЛИЙСКИХ СИЛЛАБУСОВ
// ==========================================

const semFolders = {
  5: "fifth",
  6: "sixth",
  7: "seventh",
  8: "eight",
  9: "ninth",
  10: "tenth",
};

// Сопоставление по названию дисциплины,
// а не по позиции в массиве.

const english = {
  5: {
    Endocrynology: "Эндокринология силлабус ENG.pdf",

    "Childhood diseases": "Детские болезни силлабус ENG.pdf",

    "Outpatient pediatrics": "Амбулаторная педиатрия силлабус ENG.pdf",

    "General hygiene": "Общая гигиена силлабус ENG.pdf",

    Bioethics: "Биоэтика силлабус ENG.pdf",

    Ophthalmology: "Офтальмология силлабус ENG.pdf",

    "Otolaryngology diseases": "ЛОР болезни силлабус ENG.pdf",

    Dentistry: "Стоматология силлабус ENG.pdf",

    "Topographic anatomy": "Топографическая анатомия силлабус ENG.pdf",

    "Medical parasitology": "Медицинская паразитология силлабус ENG.pdf",
  },

  6: {
    Hematology: "1-Гематология силлабус ENG (1).pdf",

    "Faculty therapy": "2-Факультетская терапия силлабус ENG.pdf",

    "Hospital therapy": "3-Госпитальная терапия силлабус ENG.pdf",

    "Childhood diseases": "4-Детские болезни силлабус ENG (1).pdf",

    "Outpatient pediatrics": "5-Амбулаторная педиатрия силлабус ENG (1).pdf",

    "Surgical diseases": "6-хирургические болезни силлабус ENG.pdf",

    "Pediatric surgery": "7-Детская хирургия силлабус ENG.pdf",

    "Operative surgery": "8-Оперативная хирургия силлабус ENG.pdf",

    "Obstetrics and gynecology": "9-Aкушерство и гинекология силлабус ENG.pdf",

    Dermatovenerology: "10-Дерматовенерология силлабус ENG.pdf",

    "Medical genetics": "11-Медицинская генетика силлабус ENG.pdf",

    "Assistant paramedic of ambulance and emergency":
      "12-Помощник фельдшера силлабус ENG (1).pdf",
  },

  7: {
    "Professional diseases": "1-Профессиональные болезни силлабус ENG.pdf",

    "Faculty therapy": "2-Факультетская терапия силлабус ENG.pdf",

    "Hospital therapy": "3-Госпитальная терапия силлабус ENG.pdf",

    "Childhood diseases": "4-Детские болезни силлабус ENG (1).pdf",

    "Outpatient pediatrics": "5-Амбулаторная педиатрия силлабус ENG (1).pdf",

    "Children’s infectious diseases":
      "6-Детские инфекционные болезни силлабус ENG.pdf",

    "Surgical diseases": "7-хирургические болезни силлабус ENG.pdf",

    "Traumatoogy and orthopedics, children’s trauma":
      "8-Травматология и ортопедия, детская травма силлабус ENG.pdf",

    Oncology: "9-Онкология силлабус ENG.pdf",

    "Obstetrics and gynecology": "10-Aкушерство и гинекология силлабус ENG.pdf",

    "Assistant hospital doctor":
      "11-Помощник врача стационара силлабус ENG.pdf",
  },

  8: {
    "Hospital therapy": "2-Госпитальная терапия силлабус ENG.pdf",

    "Outpatient therapy": "3-Амбулаторная терапия силлабус ENG.pdf",

    "Childhood diseases": "4-Детские болезни силлабус ENG (1).pdf",

    "Surgical diseases": "5-хирургические болезни силлабус ENG.pdf",

    Urology: "6-Урология силлабус ENG.pdf",

    "Obstetrics and gynecology": "7-Aкушерство и гинекология силлабус ENG.pdf",

    "Family medicine": "8-Семейная медицина силлабус ENG.pdf",

    "Fundamentals of communication psychology and medical communication":
      "Основы психологии общения и медицинской коммуникации силлабус ENG.pdf",

    "Coronavirus (COVID-19): New challenges": "Коронавирус силлабус ENG.pdf",

    "Assistant hospital doctor": "Помощник врача стационара силлабус ENG.pdf",

    Epidemiology: "Эпидемиология силлабус ENG (1).pdf",
  },

  9: {
    "Outpatient surgery": "1-Амбулаторная хирургия силлабус ENG.pdf",

    "Family medicine": "2-Семейная медицина силлабус ENG.pdf",

    "Public health and healthcare":
      "3-Общественное здоровье и здравоохранение силлабус ENG.pdf",

    Epidemiology: "4-Эпидемиология силлабус ENG.pdf",

    "Clinical pharmacology": "5-Клиническая фармакология силлабус ENG.pdf",

    "Psychiatry and neurology": "6-Психиатрия и наркология силлабус ENG.pdf",

    Phthisiology: "7-Фтизиатрия силлабус ENG.pdf",

    "Tropical medicine": "8-Тропическая медицина силлабус ENG.pdf",

    "Management in healthcare":
      "9-Менеджмент в здравоохранеии силлабус ENG.pdf",

    "Assistant physician of the family physician (CSM)":
      "10-Помощник врача ЦСМ силлабус ENG.pdf",
  },

  10: {
    "Basics of clinical examinations in internal diseases":
      "1-Основы клинических обследований во внутренних болезнях силлабус ENG.pdf",

    "Basics of clinical examinations in pediatrics":
      "Клинические обследования в педиатрии силлабус ENG.pdf",

    "Anesthesiology, intensive care, emergencies":
      "3-Анестезиология силлабус ENG.pdf",

    "Family medicine": "4-Семейная медицина силлабус ENG.pdf",

    "Sectional course": "5-Секционный курс силлабус ENG.pdf",

    "Neurology with the basics of neurosurgery":
      "6-Неврология с основами нейрохирургии силлабус ENG.pdf",

    "Infectious diseases": "8-Инфекционные болезни силлабус ENG.pdf",

    "Disaster medicine": "10-Медицина катастроф силлабус ENG.pdf",

    Therapy: "11-Терапия силлабус ENG.pdf",

    Pediatrics: "12-Педиатрия  силлабус ENG.pdf",

    "Obstetrics and gynecology": "14-Aкушерство и гинекология силлабус ENG.pdf",
  },
};

// ==========================================
// ИСПРАВЛЕНИЕ ПУТЕЙ СИЛЛАБУСОВ
// ==========================================

function fixSyllabi(d, lang) {
  function visit(value, semester = 0) {
    if (!value || typeof value !== "object") return;

    if (
      typeof value.title === "string" &&
      typeof value.pdf === "string" &&
      (value.pdf === "" || value.pdf.startsWith("/pdf/sillabuses/"))
    ) {
      const old = value.pdf;
      let next = old ? asset(old) : "";

      // Исправляем название папки, расширение
      // и отдельные ошибки в именах файлов.

      if (!next && old && !old.endsWith("/.pdf")) {
        next = firstAsset(
          old
            .replace("/fourth-semester/", "/four-semester/")
            .replace("патанатомия_силлабус_RU", "патанатомия силлабус RU")
            .replace(/\.png$/i, ".pdf")
        );
      }

      // Восстанавливаем пустые английские ссылки.

      if (!next && lang === "en" && (!old || old.endsWith("/.pdf"))) {
        const title = value.title
          .replace(/\s*\([^()]*\d+[^()]*\)\s*$/, "")
          .trim();

        const name = english[semester]?.[title];

        if (name) {
          next = asset(
            `/pdf/sillabuses/eng/${semFolders[semester]}-semester/${name}`
          );
        }
      }

      if (
        next &&
        lang === "en" &&
        value.title.startsWith("Psychiatry and neurology") &&
        next.includes("Психиатрия и наркология")
      ) {
        value.title = value.title.replace(
          "Psychiatry and neurology",
          "Psychiatry and narcology"
        );
      }

      // Если файл не найден, сохраняем дисциплину,
      // но убираем битую ссылку.

      if (!next) {
        missing.push(
          `${lang} | semester ${semester || "?"} | ${value.title} | ${
            old || "(no link)"
          }`
        );
      }

      value.pdf = next;
    }

    for (const [key, item] of Object.entries(value)) {
      const match = /^Sem(\d+)$/.exec(key);

      if (typeof item === "object") {
        visit(item, match ? Number(match[1]) : semester);
      }
    }
  }

  visit(d.Students.Curriculum.Content);
}

// ==========================================
// ЛОКАЛИЗАЦИЯ НОВЫХ СТРАНИЦ
// ==========================================

const copy = {
  ru: {
    title: "Бишкекский международный университет",
    brand: "БМУ",
    uni: "Университет",
    back: "Подробнее",

    pending:
      "Дополнительные материалы этого раздела будут опубликованы после предоставления.",

    docs: "Учебные документы, силлабусы, положения и программы практики собраны в соответствующих разделах.",

    dorm: "Информацию о наличии мест, условиях проживания и заселении уточняйте в университете.",

    contacts: "Контакты",
    location: "Местоположение университета:",
  },

  en: {
    title: "Bishkek International University",
    brand: "BIU",
    uni: "University",
    back: "Learn more",

    pending: "Additional materials will be published when available.",

    docs: "Academic documents, syllabi, regulations and practice programs are available in the relevant sections.",

    dorm: "Please contact the University for room availability, accommodation conditions and check-in details.",

    contacts: "Contacts",
    location: "University location:",
  },

  kg: {
    title: "Бишкек эл аралык университети",
    brand: "БМУ",
    uni: "Университет",
    back: "Кененирээк",

    pending: "Бул бөлүмдүн кошумча материалдары берилгенден кийин жарыяланат.",

    docs: "Окуу документтери, силлабустар, жоболор жана практика программалары тиешелүү бөлүмдөрдө жайгашкан.",

    dorm: "Бош орундар, жашоо шарттары жана жатаканага жайгашуу тууралуу маалыматты университеттен тактаңыз.",

    contacts: "Байланыштар",
    location: "Университеттин жайгашкан жери:",
  },
};

// ==========================================
// ИСПРАВЛЕНИЕ БРЕНДИНГА
// ==========================================

// Заменяем только выбранные современные тексты.
// Исторические документы, домены и отчёты не трогаем.

function brand(value, lang) {
  if (typeof value !== "string") return value;

  const replacements = {
    ru: [
      [
        /Бишкекского международного медицинского института/gi,
        "Бишкекского международного университета",
      ],
      [/института/g, "университета"],
      [/институту/g, "университету"],
      [/В институте/g, "В университете"],
      [/Институт укрепляет/g, "Университет укрепляет"],
      [/представляют институт/g, "представляют университет"],
      [/институт в международное/g, "университет в международное"],
    ],

    en: [
      [/\bBMMI\b/g, "BIU"],
      [/\bthe institute’s\b/g, "the University’s"],
      [/\bthe institute\b/g, "the University"],
      [/\bThe institute\b/g, "The University"],
      [/\binstitute life\b/g, "university life"],
    ],

    kg: [
      [
        /Бишкек эл аралык медициналык институтунун/gi,
        "Бишкек эл аралык университетинин",
      ],
      [
        /Бишкек Эл аралык Медицина Институтунун/g,
        "Бишкек эл аралык университетинин",
      ],
      [/(?:БЭАУ|БЭМИ)(?:нин|нын)/g, "БМУнун"],
      [/(?:БЭАУ|БЭМИ)(?:деги|дагы)/g, "БМУдагы"],
      [/(?:БЭАУ|БЭМИ)(?:де|да)/g, "БМУда"],
      [/(?:БЭАУ|БЭМИ)(?:ге|га)/g, "БМУга"],
      [/БЭАУ|БЭМИ/g, "БМУ"],
      [/институттун/g, "университеттин"],
      [/Институттун/g, "Университеттин"],
      [/институттагы/g, "университеттеги"],
      [/институтту/g, "университетти"],
      [/Институтта/g, "Университетте"],
      [/Институт Европа/g, "Университет Европа"],
    ],
  };

  return replacements[lang].reduce((v, [a, b]) => v.replace(a, b), value);
}

function get(d, key) {
  return key.split(".").reduce((v, k) => v?.[k], d);
}

function set(d, key, value) {
  const parts = key.split(".");
  const last = parts.pop();

  const obj = parts.reduce((v, k) => v?.[k], d);

  if (obj && Object.hasOwn(obj, last)) {
    obj[last] = value;
  }
}

// ==========================================
// КОНКРЕТНЫЕ ТЕКСТЫ ДЛЯ ОБНОВЛЕНИЯ
// ==========================================

const contemporary = [
  "Students.AcademicQuestions.Note",
  "Students.ElectronicEducationalResources.AccessNote.Description",
  "Students.ElectronicEducationalResources.Main.Description",
  "Students.ElectronicEducationalResources.Research4Life.Description",
  "Students.ElectronicEducationalResources.Research4Life.Intro.Description",

  "Students.Practice.PracticePrograms.Note",
  "Students.Practice.PracticePrograms.Intro.Description",
  "Students.Practice.PracticeAgreements.Note",
  "Students.Practice.PracticeBasesPreview.Description",
  "Students.Practice.Cards.Agreements.Description",

  "Students.FinancialInformation.Intro.Description",
  "Students.FinancialInformation.Hero.Description",
  "Students.FinancialInformation.Final.Description",

  "Students.MedicalExamination.Intro.Description",
  "Students.NewTrustBox.ImageAlt",

  "Institute.Org.Man.List.Item2.Text",
  "Institute.Org.Man.List.Item3.Text",
  "Institute.Org.Department.Hero.Description",

  "Clinic.About.Education.Items.3",

  "Education.AcademicMobility.Intro.Description",
  "Education.AcademicMobility.Intro.Title",
  "Education.AcademicMobility.Hero.Description",
  "Education.EducationProgram.Intro.Description",
  "Education.EducationProgram.Intro.Title",

  "International.Main.Hero.Title",
  "International.Main.Hero.Description",
  "International.Main.Cta.Title",
  "International.Main.Cta.Description",

  "International.PartnerUniversities.BottomText",
  "International.PartnerUniversities.MedicalClinicalCooperation.Hero.Description",
  "International.PartnerUniversities.InternationalExams.Hero.Description",
  "International.PartnerUniversities.InternationalExams.Training.Result",

  "International.AcademicMobility.Hero.Description",
  "International.AcademicMobility.Faculty.Description",
  "International.AcademicMobility.Students.Cards.Clinical.Description",
  "International.AcademicMobility.Students.Cards.Clinical.Items.2",
  "International.AcademicMobility.Students.Cards.Internal.Description",
  "International.AcademicMobility.Students.Cards.ShortTerm.Description",
  "International.AcademicMobility.Students.Cards.Online.Description",

  "StudentLife.Main.Hero.Title",
  "StudentLife.Main.Hero.Description",
  "StudentLife.Main.Sections.CulturalEvents.Description",
  "StudentLife.Main.Sections.StudentSenate.Description",
  "StudentLife.Main.Cta.Title",

  "StudentLife.Study.Cta.Title",
  "StudentLife.Study.Gallery.Title",

  "StudentLife.StudentSenate.Hero.Description",
  "StudentLife.StudentSenate.Gallery.Description",
  "StudentLife.StudentSenate.Cta.Title",
  "StudentLife.StudentSenate.Cta.Items.1",

  "StudentLife.Sport.Hero.Description",
  "StudentLife.EducationalGuidance.Hero.Description",

  "ScientificActivities.Clubs.Hero.Description",

  "Abiturients.Visa.Hero.Description",
  "Abiturients.Visa.VisaType.Description",
  "Abiturients.Visa.Contact.Description",
  "Abiturients.Visa.Extension.Items.1",
  "Abiturients.Visa.Deadline.Description",

  "Abiturients.Appl.Text",
  "Abiturients.Rules.Title",
  "Abiturients.Rules.List1.0",
  "Abiturients.Rules.TextBlue",
  "Abiturients.Rules.TextBlack",

  "Abiturients.Docs.Upper.Title",
  "Abiturients.Docs.Upper.Text",
  "Abiturients.Docs.Middle.Title",
  "Abiturients.Docs.Bottom.Title",
];

// ==========================================
// ФОТОГРАФИИ НОВЫХ СТРАНИЦ
// ==========================================

const photos = [
  "/pdf/student-life/Мероприятия/IMG_3275.JPG",
  "/pdf/student-life/Мероприятия/IMG_3293.JPG",
  "/pdf/student-life/Мероприятия/IMG_4082.JPG",
  "/pdf/student-life/Праздники/WhatsApp Image 2026-05-04 at 00.22.09 (2).jpeg",
]
  .map(asset)
  .filter(Boolean);

const dorm = firstAsset("/images/home-page/hostel2.jpg", "/images/hostel2.jpg");

const definitions = {
  "students/documents": [],
  "students/dormitory": dorm ? [dorm] : [],

  "students/practice/stages": [],
  "students/practice/bases": [],

  "scientific-activities/conferences": [],
  "scientific-activities/grants": [],

  "international/joint-programs": [],

  "student-life/student-research-project": [],
  "student-life/cultural-events": photos,
};

// ==========================================
// ОБНОВЛЕНИЕ ТРЁХ СЛОВАРЕЙ
// ==========================================

for (const lang of langs) {
  const p = `messages/${lang}/translation.json`;
  const d = JSON.parse(read(p));
  const t = copy[lang];

  fixSyllabi(d, lang);

  for (const key of contemporary) {
    set(d, key, brand(get(d, key), lang));
  }

  // Header, Footer и breadcrumbs.

  for (const key of [
    "Header.HeaderTitle2",
    "HeaderNew.HeaderTitle2",
    "Header.HeaderList.ListTitle1",
    "Footer.Item1.Title3",
    "Institute.RegulatoryFramework.Hero.Eyebrow",
  ]) {
    set(d, key, t.uni);
  }

  for (const key of ["Footer.Item2.Text2", "Institute.Bread.Title4"]) {
    set(d, key, t.brand);
  }

  set(d, "Contacts.SubTitle", t.location);

  // Сохраняем прежнее название клиники.

  set(
    d,
    "HeaderNew.HeaderList.Top.Clinic.Title",
    {
      ru: "Клиника БММИ",
      en: "BMMI Clinic",
      kg: "БЭМИ клиникасы",
    }[lang]
  );

  if (lang === "kg") {
    set(d, "Header.HeaderList.List1.Item4", t.brand);

    set(d, "Footer.Item3.NumberText", "БМУнун биринчи проректору");
  }

  set(
    d,
    "Institute.RegulatoryFramework.Hero.Description",
    lang === "ru"
      ? "Раздел содержит нормативные, организационные и внутренние документы БМУ."
      : lang === "en"
      ? "This section contains regulatory, organizational and internal documents of BIU."
      : "Бул бөлүмдө БМУнун ченемдик, уюштуруучулук жана ички документтери берилген."
  );

  // Метаданные.

  d.meta = {
    ...d.meta,
    title: t.title,
    description: d["meta-home"]?.description || t.title,
    keywords: d["meta-home"]?.keywords || t.title,
  };

  // Используем существующие названия
  // разделов и пунктов навигации.

  const h = d.HeaderNew.HeaderList;
  const st = h.Top.Student;
  const sci = h.Bottom.Science;
  const it = h.Bottom.International;
  const life = h.Bottom.StudentLife;
  const pr = d.Students.Practice;

  const link = (href, label) => ({
    href,
    label,
  });

  const research = link("/scientific-activities/research-work/", sci.Item1);

  const publications = link("/scientific-activities/publications/", sci.Item2);

  const contact = link("/contacts/", t.contacts);

  const mobility = link("/international/academic-mobility/", it.Item2);

  const partners = link("/international/partner-universities/", it.Item1);

  const page = (title, description, links = []) => ({
    title,
    description,
    links,
    more: t.back,
  });

  // ========================================
  // СОДЕРЖАНИЕ НОВЫХ СТРАНИЦ
  // ========================================

  d.AuditPages = {
    "students/documents": page(st.Item5, t.docs, [
      link("/students/academic-questions/", st.Item4),
      link("/students/academic-process/", st.Item1),
      link("/students/curriculum/", d.Students.Curriculum.Title),
      link("/students/practice/", st.Item2),
    ]),

    "students/dormitory": page(st.Item8, t.dorm, [contact]),

    "students/practice/stages": page(
      pr.StagesPreview.Title,
      pr.StagesPreview.Description,
      [
        link("/students/practice/programs/", pr.Cards.Programs.Title),
        link("/students/practice/", st.Item2),
      ]
    ),

    "students/practice/bases": page(
      pr.PracticeBasesPreview.Title,
      pr.PracticeBasesPreview.Description,
      [
        link("/students/practice/agreements/", pr.Cards.Agreements.Title),
        link("/students/practice/", st.Item2),
      ]
    ),

    "scientific-activities/conferences": page(sci.Item3, t.pending, [
      research,
      publications,
    ]),

    "scientific-activities/grants": page(sci.Item5, t.pending, [
      research,
      contact,
    ]),

    "international/joint-programs": page(it.Item3, t.pending, [
      partners,
      mobility,
    ]),

    "student-life/student-research-project": page(
      life.Item3,
      d.StudentLife.Main.Sections.Research.Description,
      [
        research,
        publications,
        link("/scientific-activities/conferences/", sci.Item3),
      ]
    ),

    "student-life/cultural-events": page(
      life.Item5,
      d.StudentLife.Main.Sections.CulturalEvents.Description,
      [link("/student-life/", life.Title)]
    ),
  };

  pending.set(p, JSON.stringify(d, null, 2) + "\n");
}

// ==========================================
// ПЕРЕИСПОЛЬЗУЕМЫЙ КОМПОНЕНТ
// ==========================================

const shared = "src/components/ui/AdditionalSectionPage.tsx";

if (!fs.existsSync(shared)) {
  pending.set(
    shared,
    `import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

type Props = {
  lang: "ru" | "en" | "kg";

  data: {
    title: string;
    description: string;

    links: {
      href: string;
      label: string;
    }[];

    more: string;
  };

  photos: string[];
};

export default function AdditionalSectionPage({
  lang,
  data,
  photos,
}: Props) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 md:py-20">
      <header className="rounded-[2rem] bg-[#304C9C] p-7 text-white md:p-12">
        <h1 className="text-3xl font-extrabold md:text-5xl">
          {data.title}
        </h1>

        <p className="mt-5 max-w-3xl leading-8 text-white/90">
          {data.description}
        </p>
      </header>

      {photos.length > 0 && (
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {photos.map((src, i) => (
            <a
              key={src}
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block aspect-[4/3] overflow-hidden rounded-2xl"
            >
              <Image
                src={src}
                alt={data.title + " " + (i + 1)}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </a>
          ))}
        </div>
      )}

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {data.links.map((link) => (
          <Link
            key={link.href}
            href={"/" + lang + link.href}
            className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-background p-6 font-bold text-primary hover:bg-primary/5"
          >
            <span>{link.label}</span>

            <ArrowRight className="h-5 w-5 shrink-0" />
          </Link>
        ))}
      </div>
    </section>
  );
}
`
  );
}

// ==========================================
// СОЗДАЁМ НЕДОСТАЮЩИЕ МАРШРУТЫ
// ==========================================

for (const [slug, images] of Object.entries(definitions)) {
  const p = `${app}/${slug}/page.tsx`;

  if (!fs.existsSync(p)) {
    pending.set(
      p,
      `import { getDictionary } from "@/app/[lang]/dictionaries";
import AdditionalSectionPage from "@/components/ui/AdditionalSectionPage";

export default async function Page({
  params: { lang },
}: {
  params: { lang: "ru" | "en" | "kg" };
}) {
  const messages = await getDictionary(lang);

  return (
    <AdditionalSectionPage
      lang={lang}
      data={messages.AuditPages[${JSON.stringify(slug)}]}
      photos={${JSON.stringify(images)}}
    />
  );
}
`
    );
  }
}

// ==========================================
// ПАРТНЁРСКИЕ УНИВЕРСИТЕТЫ
// ==========================================

// Используем существующую страницу
// вместо дублирования её содержимого.

const partnerPage = `${app}/international/partners/page.tsx`;

if (!fs.existsSync(partnerPage)) {
  pending.set(
    partnerPage,
    'export { default } from "../partner-universities/page";\n'
  );
}

// ==========================================
// OPEN GRAPH
// ==========================================

// Выбираем существующую фотографию.
// Не указываем неподтверждённые размеры.

const og = firstAsset(
  "/images/home-page/car2.png",
  "/images/car2.png",
  "/images/graduates/_MG_7953.jpg"
);

if (og) {
  for (const p of [
    "src/app/layout.tsx",
    `${app}/layout.tsx`,
    `${app}/page.tsx`,
  ]) {
    if (!fs.existsSync(p)) continue;

    const s = read(p)
      .replace(
        /(url:\s*[`"'][^\r\n]*\/images\/og-image\.jpg[`"']\s*,)\s*width:\s*1200\s*,\s*height:\s*630\s*,/g,
        "$1"
      )
      .replaceAll("/images/og-image.jpg", og);

    pending.set(p, s);
  }
} else {
  console.warn("Не найдена картинка для Open Graph, метаданные не изменены");
}

// ==========================================
// КОНТАКТЫ
// ==========================================

// Исправляем только формат международного
// телефонного номера.

const cp = "src/components/Contacts/Contacts.tsx";

if (fs.existsSync(cp)) {
  pending.set(cp, read(cp).replaceAll("tel:919870406867", "tel:+919870406867"));
}

// ==========================================
// ОТЧЁТ ПО НЕДОСТАЮЩИМ СИЛЛАБУСАМ
// ==========================================

pending.set("bmu-missing-syllabuses.txt", missing.join("\n") + "\n");

// ==========================================
// СОХРАНЯЕМ ИЗМЕНЕНИЯ
// ==========================================

// Запись начинается только после подготовки
// всех компонентов, маршрутов и переводов.

for (const [p, s] of pending) {
  fs.mkdirSync(path.dirname(p), { recursive: true });

  fs.writeFileSync(p, s, "utf8");

  console.log("Обновлено:", p);
}

console.log("Недостающие силлабусы:", missing.length);
