import ru from "./ru.json";
import en from "./en.json";
import kg from "./kg.json";

export type Lang = "en" | "ru" | "kg";
export const managementProfileSlugs = ["healthcare", "finance", "business", "marketing"] as const;
export type ManagementProfileSlug = (typeof managementProfileSlugs)[number];
export type ManagementContent = typeof ru;

const byLanguage: Record<Lang, ManagementContent> = { ru, en, kg };

export function getManagementContent(lang: Lang): ManagementContent {
  return byLanguage[lang];
}
