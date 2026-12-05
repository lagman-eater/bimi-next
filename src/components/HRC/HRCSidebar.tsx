"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, FileText } from "lucide-react";

interface Props {
  lang: string;
  labels: {
    Main: string;
    Presentations: string;
  };
  messages: any;
}

const links = [
  {
    key: "Main",
    href: "main",
    icon: BarChart3,
  },
  {
    key: "Presentations",
    href: "presentations",
    icon: FileText,
  },
] as const;

export default function HRCSidebar({ lang, labels, messages }: Props) {
  const pathname = usePathname();

  return (
    <aside className="top-24 w-full rounded-[2rem] border border-border bg-background p-4 shadow-sm md:w-[280px]">
      <h2 className="mb-4 rounded-2xl bg-primary/5 px-4 py-3 text-xl font-extrabold tracking-tight text-primary">
        {messages.Header.HeaderList.ListTitle6.Title}
      </h2>

      <nav className="flex flex-col gap-2">
        {links.map((item) => {
          const Icon = item.icon;
          const isActive = pathname?.includes(`/hrc/${item.href}`);

          return (
            <Link
              key={item.key}
              href={`/${lang}/hrc/${item.href}`}
              className={`group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition-all duration-200 ${
                isActive
                  ? "bg-[#304C9C] text-white shadow-md shadow-[#304C9C]/20"
                  : "text-muted-foreground hover:bg-primary/5 hover:text-primary"
              }`}
            >
              <Icon
                className={`h-5 w-5 shrink-0 ${
                  isActive
                    ? "text-white"
                    : "text-primary transition-transform duration-200 group-hover:scale-105"
                }`}
              />

              <span>{labels[item.key]}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
