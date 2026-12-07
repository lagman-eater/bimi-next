import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const app = join("src", "app", "[lang]");
const from = join(app, "institute");
const to = join(app, "university");

if (!existsSync(from)) {
  throw new Error("Запусти скрипт из корня проекта");
}

if (!existsSync(join(to, "about", "page.tsx"))) {
  throw new Error("Не найден university/about/page.tsx");
}

mkdirSync(to, { recursive: true });

for (const item of readdirSync(from, { withFileTypes: true })) {
  if (!item.isDirectory() || item.name === "bimi") continue;

  const dest = join(to, item.name);

  if (!existsSync(dest)) {
    cpSync(join(from, item.name), dest, { recursive: true });
    console.log(`Добавлено: university/${item.name}`);
  }
}

const admin = join(to, "administration", "page.tsx");

if (existsSync(admin) && readFileSync(admin, "utf8").includes("redirect(")) {
  writeFileSync(admin, 'export { default } from "./management/page";\n');
}

function edit(file, change) {
  if (!existsSync(file)) return;

  const before = readFileSync(file, "utf8");
  const after = change(before);

  if (after !== before) {
    writeFileSync(file, after);
    console.log(`Обновлено: ${file}`);
  }
}

const moveLinks = (s) =>
  s
    .replaceAll("/institute/bimi", "/university/about")
    .replaceAll("/institute/", "/university/");

for (const file of [
  "src/components/Header.tsx",
  "src/components/Footer.tsx",
  "src/components/HomePageMain/HomePageMain.tsx",
  "src/components/Institute/Administration/TabSwitcher.tsx",
]) {
  edit(file, moveLinks);
}

edit("src/components/Institute/QualityAssurancePolicy.tsx", (s) =>
  s.replaceAll("/institute/bimi", "/university/about")
);

edit("src/components/Footer.tsx", (s) =>
  s
    .replaceAll('"Institute",', '"University",')
    .replaceAll(
      "© Bishkek International Medical Institute. All rights reserved.",
      "© Bishkek International University. All rights reserved."
    )
);

edit("src/app/layout.tsx", (s) =>
  s
    .replaceAll("BIU Medical University", "Bishkek International University")
    .replaceAll(
      "Bishkek International Medical Institute offers world-class medical education and training programs.",
      "Bishkek International University offers programs in medicine, management, tourism and information technology."
    )
    .replaceAll(
      "medical institute, BIMI, medical education, healthcare training, Bishkek, Kyrgyzstan",
      "Bishkek International University, BIU, medicine, management, tourism, information technology, Bishkek, Kyrgyzstan"
    )
);

edit("src/components/Institute/Administration/Management.tsx", (s) =>
  s
    .replaceAll('      moreLink: "/en/institute/rector_eng",\n', "")
    .replaceAll('      moreLink: "/en/institute/rector_eng",\r\n', "")
);

edit("messages/kg/translation.json", (s) =>
  s.replaceAll('"Item1": "БЭАУ жөнүндө"', '"Item1": "БМУ жөнүндө"')
);

console.log("Миграция завершена. Проверь npm run build.");
