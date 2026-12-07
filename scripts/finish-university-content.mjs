import { existsSync, readFileSync, writeFileSync } from "node:fs";

const componentPath = "src/components/Institute/QualityAssurancePolicy.tsx";

const languages = ["ru", "en", "kg"];

const dictionaries = Object.fromEntries(
  languages.map((lang) => [lang, `messages/${lang}/translation.json`])
);

// Проверяем наличие необходимых файлов.
for (const path of [componentPath, ...Object.values(dictionaries)]) {
  if (!existsSync(path)) {
    throw new Error(`Файл не найден: ${path}`);
  }
}

const original = Object.fromEntries(
  Object.entries(dictionaries).map(([lang, path]) => [
    lang,
    JSON.parse(readFileSync(path, "utf8")),
  ])
);

// Проверяем наличие новых стратегических целей БМУ.
for (const lang of languages) {
  const goals = original[lang]?.Institute?.BIU?.About?.Goals?.Items;

  if (!Array.isArray(goals) || goals.length !== 6) {
    throw new Error(
      `В messages/${lang}/translation.json отсутствуют 6 целей Institute.BIU.About.Goals.Items`
    );
  }
}

// Обновляем компонент политики качества.
let component = readFileSync(componentPath, "utf8");

component = component.replaceAll("/institute/bimi", "/university/about");

const blockStart =
  '          <div className="mx-auto mb-8 max-w-6xl rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">';

const blockEnd = '          <div className="mx-auto max-w-6xl space-y-8">';

const marker = "{/* Current BIU goals, shared with the About page */}";

// Проверяем, не был ли скрипт уже запущен.
if (!component.includes(marker)) {
  const start = component.indexOf(blockStart);
  const end = component.indexOf(blockEnd, start);

  if (start < 0 || end < 0) {
    throw new Error(
      "Не найден старый блок стратегии в QualityAssurancePolicy.tsx. Проверь актуальную версию компонента."
    );
  }

  if (
    !component.includes(
      "const aboutGoals = messages.Institute.BIU.About.Goals;"
    )
  ) {
    component = component.replace(
      "  const dict = messages.Institute.QualityAssurancePolicy;",
      "  const dict = messages.Institute.QualityAssurancePolicy;\n  const aboutGoals = messages.Institute.BIU.About.Goals;"
    );
  }

  const from = component.indexOf(blockStart);
  const to = component.indexOf(blockEnd, from);

  const currentGoalsBlock = `          ${marker}
          <section className="mx-auto mb-8 max-w-6xl rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
            <SectionHeader
              icon={<LineChart className="h-7 w-7" />}
              title={aboutGoals.Title}
              description={dict.CurrentGoals.Description}
            />

            <div className="grid gap-4 md:grid-cols-2">
              {aboutGoals.Items.map((goal: string, index: number) => (
                <article
                  key={index}
                  className="rounded-2xl border border-border bg-primary/5 p-5 md:p-6"
                >
                  <p className="mb-3 text-sm font-bold uppercase tracking-wide text-primary">
                    {aboutGoals.ItemLabel} {index + 1}
                  </p>

                  <p className="text-base leading-8 text-foreground">
                    {goal.replace(/^\\d+\\.\\s*/, "")}
                  </p>
                </article>
              ))}
            </div>
          </section>

`;

  component =
    component.slice(0, from) + currentGoalsBlock + component.slice(to);
}

// ==========================================
// Переводы
// ==========================================

const t = {
  // ========================================
  // Русский
  // ========================================

  ru: {
    eyebrow: "Университет",

    nNormDesc:
      "Нормативные и правовые документы, регулирующие деятельность Бишкекского международного университета.",

    normsInternal:
      "Внутренние положения и приказы БМУ. Ранее утверждённые документы могут сохранять историческое название организации.",

    govIntro:
      "Здесь представлены документы Учёного совета, Совета по качеству и Учебно-методического совета Бишкекского международного университета.",

    govNote:
      "Если документ не открывается, проверьте подключение к интернету или обратитесь в администрацию университета.",

    govMethod:
      "Документы Учебно-методического совета, регулирующие учебно-методическую работу университета.",

    financialDesc:
      "В разделе представлены документы, относящиеся к финансово-хозяйственной деятельности университета.",

    divisionsDesc:
      "Документы структурных подразделений БМУ: положения, планы работы и отчёты.",

    qualityNote:
      "Если документ не открывается, проверьте подключение к интернету или обратитесь в администрацию университета.",

    qualityMission:
      "Ознакомьтесь с действующими видением, миссией и шестью стратегическими целями БМУ.",

    oldStrategyTitle:
      "Ранее опубликованная стратегия развития БММИ (2024–2028)",

    oldStrategyDesc:
      "Исторический PDF под прежним названием организации. Актуальные стратегические цели БМУ приведены ниже.",

    goalsDesc:
      "Шесть стратегических целей БМУ из раздела «Об университете». Показатели старой медицинской стратегии здесь не используются.",

    plansTitle: "Планы и отчёты о реализации стратегии",

    plansDesc:
      "Ранее опубликованные планы и отчёты. В названиях документов может сохраняться название организации на дату их составления.",

    qmsDesc:
      "Документы системы менеджмента качества, включая материалы, принятые под прежним названием БММИ.",

    oldOrderTitle: "Приказ БММИ о внедрении СМК и стандартов ISO",

    oldOrderDesc:
      "Ранее изданный приказ о внедрении системы менеджмента качества и стандартов ISO в БММИ.",

    oldProcessTitle: "Процессная модель СМК БММИ",

    oldProcessDesc:
      "Ранее опубликованная процессная модель системы менеджмента качества БММИ.",

    qualityPolicyDesc:
      "Документ о политике в области качества, опубликованный ранее.",
  },

  // ========================================
  // Английский
  // ========================================

  en: {
    eyebrow: "University",

    nNormDesc:
      "Legal and regulatory documents governing the activities of Bishkek International University.",

    normsInternal:
      "Internal BIU regulations and orders. Previously approved documents may retain the institution’s former name.",

    govIntro:
      "Documents of the Academic Council, Quality Council, and Educational and Methodological Council of Bishkek International University.",

    govNote:
      "If a document does not open, check your internet connection or contact the University administration.",

    govMethod:
      "Documents of the Educational and Methodological Council governing the University’s academic and methodological activities.",

    financialDesc:
      "Documents related to the financial and economic activities of the University.",

    divisionsDesc:
      "Documents of BIU structural divisions, including regulations, work plans, and reports.",

    qualityNote:
      "If a document does not open, check your internet connection or contact the University administration.",

    qualityMission:
      "Explore BIU’s current vision, mission, and six strategic goals.",

    oldStrategyTitle:
      "Previously published BMMI Development Strategy (2024–2028)",

    oldStrategyDesc:
      "Historical PDF bearing the institution’s former name. BIU’s current strategic goals are presented below.",

    goalsDesc:
      "Six current BIU strategic goals shared with the About the University page. Metrics from the earlier medical-focused strategy are not displayed here.",

    plansTitle: "Strategic Plans and Implementation Reports",

    plansDesc:
      "Previously published plans and reports. Documents may retain the institution’s name as used when they were issued.",

    qmsDesc:
      "Quality management system documents, including materials adopted under the former name BMMI.",

    oldOrderTitle: "BMMI Order on QMS and ISO Standards Implementation",

    oldOrderDesc:
      "Previously issued order on the implementation of a quality management system and ISO standards at BMMI.",

    oldProcessTitle: "BMMI QMS Process Model",

    oldProcessDesc:
      "Previously published process model for the BMMI quality management system.",

    qualityPolicyDesc: "Previously published quality policy document.",
  },

  // ========================================
  // Кыргызский
  // ========================================

  kg: {
    eyebrow: "Университет",

    nNormDesc:
      "Бишкек эл аралык университетинин ишмердүүлүгүн жөнгө салуучу негизги ченемдик-укуктук документтер.",

    normsInternal:
      "БМУнун ички жоболору жана буйруктары. Мурда бекитилген документтерде уюмдун ошол кездеги аталышы сакталышы мүмкүн.",

    govIntro:
      "Бул бөлүмдө Бишкек эл аралык университетинин Окумуштуулар кеңешинин, Сапат боюнча кеңешинин жана Окуу-методикалык кеңешинин документтери берилген.",

    govNote:
      "Эгер документ ачылбаса, интернет байланышын текшериңиз же университеттин администрациясына кайрылыңыз.",

    govMethod:
      "Университеттин окуу-методикалык ишин жөнгө салуучу Окуу-методикалык кеңештин документтери.",

    financialDesc:
      "Бул бөлүмдө университеттин финансылык-чарбалык ишмердүүлүгүнө байланышкан документтер берилген.",

    divisionsDesc:
      "БМУнун түзүмдүк бөлүмдөрүнүн документтери: жоболор, иш пландары жана отчёттор.",

    qualityNote:
      "Эгер документ ачылбаса, интернет байланышын текшериңиз же университеттин администрациясына кайрылыңыз.",

    qualityMission:
      "БМУнун учурдагы миссиясы, көз карашы жана алты стратегиялык максаты менен таанышыңыз.",

    oldStrategyTitle:
      "БЭМИнин мурда жарыяланган өнүгүү стратегиясы (2024–2028)",

    oldStrategyDesc:
      "Уюмдун мурунку аталышы колдонулган тарыхый PDF. БМУнун учурдагы стратегиялык максаттары төмөндө берилген.",

    goalsDesc:
      "«Университет жөнүндө» бөлүмүндөгү БМУнун алты стратегиялык максаты. Мурунку медициналык стратегиянын көрсөткүчтөрү бул жерде көрсөтүлбөйт.",

    plansTitle: "Стратегияны ишке ашыруу боюнча пландар жана отчёттор",

    plansDesc:
      "Мурда жарыяланган пландар жана отчёттор. Документтерде алардын түзүлгөн күнүндөгү уюмдун аталышы сакталышы мүмкүн.",

    qmsDesc:
      "Сапат менеджмент системасынын документтери, анын ичинде БЭМИ аталышы менен кабыл алынган материалдар.",

    oldOrderTitle: "БЭМИде СМС жана ISO стандарттарын киргизүү жөнүндө буйрук",

    oldOrderDesc:
      "БЭМИде сапат менеджмент системасын жана ISO стандарттарын киргизүү боюнча мурда чыгарылган буйрук.",

    oldProcessTitle: "БЭМИнин СМС процесс модели",

    oldProcessDesc:
      "БЭМИнин сапат менеджмент системасынын мурда жарыяланган процесс модели.",

    qualityPolicyDesc: "Мурда жарыяланган сапат саясаты жөнүндө документ.",
  },
};

// ==========================================
// Применяем изменения к словарям
// ==========================================

for (const lang of languages) {
  const data = original[lang];
  const d = data.Institute;
  const x = t[lang];

  // Нормативно-правовые документы.

  d.NewNormativeDocuments.Hero.Eyebrow = x.eyebrow;

  d.NewNormativeDocuments.Hero.Description = x.nNormDesc;

  d.NewNormativeDocuments.Sections.BIURegulations.Description = x.normsInternal;

  // Общественные органы управления.

  d.PublicGovernanceBodies.Hero.Eyebrow = x.eyebrow;

  d.PublicGovernanceBodies.Intro.Description = x.govIntro;

  d.PublicGovernanceBodies.Note = x.govNote;

  d.PublicGovernanceBodies.Sections.EducationalMethodologicalCouncil.Description =
    x.govMethod;

  // Финансово-хозяйственная деятельность.

  d.FinancialActivities.Hero.Eyebrow = x.eyebrow;

  d.FinancialActivities.Section.Description = x.financialDesc;

  // Структурные подразделения.

  d.StructuralDivisions.Hero.Eyebrow = x.eyebrow;

  d.StructuralDivisions.Hero.Description = x.divisionsDesc;

  // Политика гарантии качества.

  const q = d.QualityAssurancePolicy;

  q.Hero.Eyebrow = x.eyebrow;
  q.Note = x.qualityNote;

  q.TopCards.Mission.Description = x.qualityMission;

  q.TopCards.StrategyPdf.Title = x.oldStrategyTitle;

  q.TopCards.StrategyPdf.Description = x.oldStrategyDesc;

  q.CurrentGoals = {
    Description: x.goalsDesc,
  };

  q.Sections.StrategyPlansReports.Title = x.plansTitle;

  q.Sections.StrategyPlansReports.Description = x.plansDesc;

  q.Sections.QualityManagementSystem.Description = x.qmsDesc;

  q.Sections.QualityManagementSystem.Items.ImplementationOrder.Title =
    x.oldOrderTitle;

  q.Sections.QualityManagementSystem.Items.ImplementationOrder.Description =
    x.oldOrderDesc;

  q.Sections.QualityManagementSystem.Items.ProcessModel.Title =
    x.oldProcessTitle;

  q.Sections.QualityManagementSystem.Items.ProcessModel.Description =
    x.oldProcessDesc;

  q.Sections.QualityManagementSystem.Items.QualityPolicy.Description =
    x.qualityPolicyDesc;

  // Дополнительные исправления кыргызского перевода.

  if (lang === "kg") {
    d.NewNormativeDocuments.Intro.Description =
      "Бул бөлүмдө БМУнун билим берүү ишмердүүлүгүнө байланыштуу мыйзамдар, токтомдор, буйруктар жана ички жоболор берилген.";

    d.NewNormativeDocuments.Sections.BIURegulations.Title =
      "БМУнун жоболору жана буйруктары";

    d.PublicGovernanceBodies.Hero.Description =
      "БМУнун коомдук башкаруу органдары, алардын жоболору, курамы, пландары жана отчёттору тууралуу маалымат.";

    d.PublicGovernanceBodies.Sections.AcademicCouncil.Description =
      "БМУнун Окумуштуулар кеңешинин ишмердүүлүгүн жөнгө салуучу документтер.";

    q.Hero.Description =
      "БМУнун өнүгүү стратегиясы, сапат менеджмент системасы жана билим берүүнүн сапатын камсыздоо боюнча документтер жана материалдар.";

    q.TopCards.Qms.Description =
      "БМУнун сапат менеджмент системасын киргизүү жана иштетүү боюнча документтер.";

    q.Sections.StrategyPlansReports.Items.StrategyPlan2024.Title =
      "2023–2024-окуу жылы үчүн иш планы";

    q.Sections.StrategyPlansReports.Items.StrategyPlan2025.Title =
      "2024–2025-окуу жылы үчүн иш планы";

    q.Sections.QualityManagementSystem.Items.QualityPolicy.Title =
      "Сапат жаатындагы саясат";

    q.Sections.QualityManagementSystem.Items.QualityManual.Description =
      "Сапат менеджмент системасы боюнча мурда жарыяланган колдонмо.";
  }

  // Удаляем старый блок стратегии из словаря.
  // Теперь цели берутся из Institute.BIU.About.Goals.
  // Архивные PDF и ссылки не затрагиваются.

  delete q.Strategy;

  // Сохраняем обновлённый словарь.

  const path = dictionaries[lang];

  writeFileSync(path, JSON.stringify(data, null, 2) + "\n", "utf8");

  console.log(`Обновлён: ${path}`);
}

// Сохраняем компонент.

writeFileSync(componentPath, component, "utf8");

console.log(`Обновлён: ${componentPath}`);
console.log("Миграция содержимого завершена.");
console.log("Проверь npm run build и страницы на трёх языках.");
