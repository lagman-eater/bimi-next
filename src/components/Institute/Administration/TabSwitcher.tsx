"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, GraduationCap, Users } from "lucide-react";

interface TabSwitcherProps {
  lang: string;
  labels: {
    Management: string;
    Administration: string;
    HeadOfDepartment: string;
  };
}

const tabs = [
  {
    key: "management",
    href: "management",
    icon: GraduationCap,
    labelKey: "Management",
  },
  {
    key: "staff",
    href: "staff",
    icon: Users,
    labelKey: "Administration",
  },
  {
    key: "teachers",
    href: "teachers",
    icon: Building2,
    labelKey: "HeadOfDepartment",
  },
] as const;

export default function TabSwitcher({ lang, labels }: TabSwitcherProps) {
  const pathname = usePathname();

  const activeTab = pathname?.includes("/management")
    ? "management"
    : pathname?.includes("/teachers")
    ? "teachers"
    : "staff";

  const getActiveLabel = () => {
    switch (activeTab) {
      case "management":
        return labels.Management;
      case "teachers":
        return labels.HeadOfDepartment;
      case "staff":
      default:
        return labels.Administration;
    }
  };

  return (
    <div className="mb-10">
      <div className="mb-6 rounded-[2rem] bg-[#304C9C] p-6 text-white shadow-md shadow-[#304C9C]/20 md:p-8">

        <h1 className="text-3xl font-extrabold tracking-tight md:text-5xl">
          {getActiveLabel()}
        </h1>
      </div>

      <nav className="flex flex-col gap-3 rounded-[2rem] border border-border bg-background p-2 shadow-sm md:flex-row">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = tab.key === activeTab;

          return (
            <Link
              key={tab.key}
              href={`/${lang}/university/administration/${tab.href}`}
              className={
                isActive
                  ? "flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#304C9C] px-4 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200"
                  : "flex flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold text-muted-foreground transition-all duration-200 hover:bg-primary/5 hover:text-primary"
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{labels[tab.labelKey]}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
