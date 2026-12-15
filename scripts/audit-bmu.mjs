
import fs from "node:fs";
import path from "node:path";

const app = "src/app/[lang]";

for (const dir of [
  app,
  "src/components",
  "messages",
  "public",
]) {
  if (!fs.existsSync(dir)) {
    throw new Error(
      `Не найдена папка ${dir}. Запусти из корня проекта.`
    );
  }
}

// ==========================================
// ФАЙЛЫ И МАРШРУТЫ
// ==========================================

function walk(dir) {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) => {
      const name = path
        .join(dir, entry.name)
        .replaceAll("\\", "/");

      return entry.isDirectory()
        ? walk(name)
        : [name];
    });
}

const routes = walk(app)
  .filter((f) => /\/page\.(tsx|ts|jsx|js)$/.test(f))
  .map(
    (f) =>
      f
        .slice(app.length)
        .replace(/\/page\.[^.]+$/, "")
        .replace(/\/\([^/]+\)/g, "") || "/"
  );

const routeParts = routes.map((route) =>
  route.split("/").filter(Boolean)
);

const sources = walk("src").filter((f) =>
  /\.(tsx?|jsx?|json|css)$/.test(f)
);

const dictionaries = ["ru", "en", "kg"].map(
  (lang) => `messages/${lang}/translation.json`
);

// ==========================================
// РЕЗУЛЬТАТЫ ПРОВЕРКИ
// ==========================================

const groups = {
  routes: new Map(),
  assets: new Map(),
  legacy: new Map(),
  domains: new Map(),
  contacts: new Map(),
  branding: new Map(),
};

function add(group, value, location) {
  if (!group.has(value)) {
    group.set(value, new Set());
  }

  group.get(value).add(location);
}

function routeExists(value) {
  const parts = value.split("/").filter(Boolean);

  return routeParts.some(
    (r) =>
      r.length === parts.length &&
      r.every(
        (seg, i) =>
          /^\[[^\]]+\]$/.test(seg) ||
          seg === parts[i]
      )
  );
}

// ==========================================
// ПРОВЕРКА ИЗОБРАЖЕНИЙ И PDF
// ==========================================

function checkAsset(value, location) {
  let name;

  try {
    name = decodeURIComponent(
      value.split(/[?#]/)[0]
    );
  } catch {
    name = value;
  }

  let current = "public";

  for (const segment of name.split("/").filter(Boolean)) {
    if (
      segment.includes("${") ||
      segment === ".."
    ) {
      return;
    }

    if (
      !fs.existsSync(current) ||
      !fs.statSync(current).isDirectory()
    ) {
      add(groups.assets, value, location);
      return;
    }

    const names = fs.readdirSync(current);

    // Проверяем регистр даже на Windows.
    // На Linux неправильный регистр вызовет 404.

    if (!names.includes(segment)) {
      const alt = names.find(
        (n) =>
          n.toLowerCase() === segment.toLowerCase()
      );

      add(
        groups.assets,
        value +
          (alt
            ? ` [регистр: ${alt}]`
            : " [не найден]"),
        location
      );

      return;
    }

    current = path.join(current, segment);
  }

  if (!fs.statSync(current).isFile()) {
    add(
      groups.assets,
      value + " [не файл]",
      location
    );
  }
}

// ==========================================
// ПРОВЕРКА ВНУТРЕННИХ ССЫЛОК
// ==========================================

const routeRoots =
  /^(?:university|institute|abiturients|students|student-life|graduates|education|international|scientific-activities|clinic|contacts|news|hrc)(?:\/|$)/;

function checkValue(value, location) {
  if (
    !value.startsWith("/") ||
    value.startsWith("//")
  ) {
    return;
  }

  if (/^\/(?:images|pdf|videos|fonts)\//.test(value)) {
    if (
      !value.includes("${") &&
      /\.[a-z\d]{2,5}(?:[?#].*)?$/i.test(value)
    ) {
      checkAsset(value, location);
    }

    return;
  }

  const route = value
    .split(/[?#]/)[0]
    .replace(
      /^\/(?:ru|en|kg|\$\{(?:lang|currentLang|locale)\})(?=\/|$)/,
      ""
    )
    .replace(/^\/+|\/+$/g, "");

  if (
    route.includes("${") ||
    !routeRoots.test(route)
  ) {
    return;
  }

  if (
    route === "institute" ||
    route.startsWith("institute/")
  ) {
    add(groups.legacy, "/" + route, location);
  }

  if (!routeExists(route)) {
    add(groups.routes, "/" + route, location);
  }
}

// ==========================================
// ПРОВЕРКА БРЕНДИНГА И ДОМЕНОВ
// ==========================================

function checkText(value, location) {
  if (/\b(?:BIU|BIMI|BMMI)\.edu\.kg\b/i.test(value)) {
    const domains =
      value.match(
        /(?:[\w-]+\.)*(?:biu|bimi|bmmi)\.edu\.kg\b/gi
      ) ?? [];

    for (const domain of domains) {
      add(groups.domains, domain, location);
    }
  }

  const oldBrand =
    /БММИ|БИМИ|БЭМИ|БЭАУ|\bBMMI\b|\bBIMI\b|Бишкекск[а-яё]*\s+международн[а-яё]*\s+медицинск[а-яё]*\s+институт|Bishkek International Medical Institute|институт[а-яё]*|\binstitute\b/i;

  if (
    oldBrand.test(value) &&
    !/^[/#]|^https?:/.test(value)
  ) {
    add(
      groups.branding,
      value.trim().slice(0, 180),
      location
    );
  }
}

// ==========================================
// СКАНИРОВАНИЕ ИСХОДНИКОВ
// ==========================================

for (const file of sources) {
  const source = fs.readFileSync(file, "utf8");
  const lines = source.split(/\r?\n/);

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (/^\s*\/\//.test(line)) continue;

    const loc = `${file}:${i + 1}`;

    // Статические ссылки и ссылки с ${lang}.

    for (const match of line.matchAll(
      /(["'`])(\/(?!\/)[^\r\n"'`]*?)\1/g
    )) {
      checkValue(match[2], loc);
    }

    // Телефоны и электронная почта.

    for (const match of line.matchAll(
      /(?:mailto:|tel:)[^"'`\s<>]+/g
    )) {
      add(groups.contacts, match[0], loc);
    }

    // Домены старого и нового бренда.

    for (const match of line.matchAll(
      /(?:[\w-]+\.)*(?:biu|bimi|bmmi)\.edu\.kg\b/gi
    )) {
      add(groups.domains, match[0], loc);
    }
  }
}

// ==========================================
// СКАНИРОВАНИЕ ПЕРЕВОДОВ
// ==========================================

for (const file of dictionaries) {
  const data = JSON.parse(
    fs.readFileSync(file, "utf8")
  );

  function visit(value, key) {
    if (typeof value === "string") {
      checkValue(value, `${file}:${key}`);
      checkText(value, `${file}:${key}`);
    } else if (
      value &&
      typeof value === "object"
    ) {
      for (const [k, v] of Object.entries(value)) {
        visit(v, key ? `${key}.${k}` : k);
      }
    }
  }

  visit(data, "");
}

// ==========================================
// ФОРМИРОВАНИЕ ОТЧЁТА
// ==========================================

const titles = {
  routes: "ВОЗМОЖНЫЕ БИТЫЕ МАРШРУТЫ",
  assets: "НЕ НАЙДЕНЫ ФАЙЛЫ / РЕГИСТР",
  legacy: "СТАРЫЕ МАРШРУТЫ INSTITUTE",
  domains: "ДОМЕНЫ — НЕ ЗАМЕНЯТЬ АВТОМАТИЧЕСКИ",
  contacts: "КОНТАКТЫ В КОДЕ",
  branding: "ТЕКСТЫ ДЛЯ РУЧНОЙ ПРОВЕРКИ",
};

const report = [
  `Проверено маршрутов: ${routes.length}`,
  `Проверено исходников: ${sources.length}`,

  ...Object.entries(groups).map(
    ([key, group]) =>
      `${titles[key]}: ${group.size}`
  ),

  "",
];

for (const [key, group] of Object.entries(groups)) {
  report.push(
    `\n=== ${titles[key]} (${group.size}) ===`
  );

  for (const [value, locations] of group) {
    report.push(
      value,
      ...[...locations].map(
        (loc) => `  ${loc}`
      )
    );
  }
}

fs.writeFileSync(
  "bmu-audit.txt",
  report.join("\n") + "\n",
  "utf8"
);

console.log(
  report.slice(0, 8).join("\n")
);

console.log(
  "\nОтчёт: bmu-audit.txt. Исходники не изменены."
);
