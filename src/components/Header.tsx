"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Globe, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type HeaderNavSubItem = {
  label: string;
  href: string;
};

type HeaderNavItem = {
  title: string;
  href?: string;
  items?: HeaderNavSubItem[];
};

export default function Header({ messages }: { messages: any }) {
  const dict = messages.HeaderNew;
  const router = useRouter();
  const pathname = usePathname();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState("en");
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const logos: Record<string, string> = {
    en: "/logoNewPng.png",
    ru: "/logoNewPng.png",
    kg: "/logoNewPng.png",
  };

  const currentLogo = logos[currentLang] || logos.en;

  useEffect(() => {
    const lang = pathname?.split("/")[1] || "en";
    setCurrentLang(lang);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "unset";

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const changeLanguage = (lang: string) => {
    const segments = pathname?.split("/").slice(2).join("/");
    const newPath = `/${lang}${segments ? `/${segments}` : ""}`;

    router.push(newPath);
    setCurrentLang(lang);
    setIsMenuOpen(false);
  };

  const languages = [
    { code: "en", label: "EN" },
    { code: "ru", label: "RU" },
    { code: "kg", label: "KG" },
  ];

  const ctaLinks = {
    apply: "https://www.bimi.unibridgecrm.com/student-registration?ref=ADM1001",
    partner: "https://www.bimi.unibridgecrm.com/agent-register",
  };

  const topNavItems: HeaderNavItem[] = [
    {
      title: dict.HeaderList.Top.Applicant.Title,
      // href: `/${currentLang}/abiturients`,
      items: [
        {
          label: dict.HeaderList.Top.Applicant.Overview,
          href: `/${currentLang}/abiturients`,
        },
        {
          label: dict.HeaderList.Top.Applicant.Programs,
          href: `/${currentLang}/abiturients/programs`,
        },
        {
          label: dict.HeaderList.Top.Applicant.Item1,
          href: `/${currentLang}/abiturients/rules-for-docs`,
        },
        {
          label: dict.HeaderList.Top.Applicant.Item2,
          href: `/${currentLang}/abiturients/documents-for-applying`,
        },
        {
          label: dict.HeaderList.Top.Applicant.Item3,
          href: `/${currentLang}/abiturients/tuition-fees`,
        },
        {
          label: dict.HeaderList.Top.Applicant.Item4,
          href: `/${currentLang}/abiturients/visa`,
        },
        {
          label: dict.HeaderList.Top.Applicant.Item6,
          href: `/${currentLang}/abiturients/admission-office`,
        },
      ],
    },
    {
      title: dict.HeaderList.Top.Student.Title,
      items: [
        {
          label: dict.HeaderList.Top.Student.Item1,
          href: `/${currentLang}/students/academic-process`,
        },
        {
          label: dict.HeaderList.Top.Student.Item2,
          href: `/${currentLang}/students/practice`,
        },
        {
          label: dict.HeaderList.Top.Student.Item3,
          href: `/${currentLang}/students/electronic-educational-resources`,
        },
        {
          label: dict.HeaderList.Top.Student.Item4,
          href: `/${currentLang}/students/academic-questions`,
        },
        {
          label: dict.HeaderList.Top.Student.Item5,
          href: `/${currentLang}/students/documents`,
        },
        {
          label: dict.HeaderList.Top.Student.Item6,
          href: `/${currentLang}/students/financial-information`,
        },
        {
          label: dict.HeaderList.Top.Student.Item7,
          href: `/${currentLang}/students/additional-education`,
        },
        {
          label: dict.HeaderList.Top.Student.Item8,
          href: `/${currentLang}/students/dormitory`,
        },
        {
          label: dict.HeaderList.Top.Student.Item9,
          href: `/${currentLang}/students/medical-examination`,
        },
        {
          label: dict.HeaderList.Top.Student.Item10,
          href: `/${currentLang}/students/trust-box`,
        },
      ],
    },
    {
      title: dict.HeaderList.Top.Graduate.Title,
      href: `/${currentLang}/graduates`,
      items: [
        {
          label: dict.HeaderList.Top.Graduate.Item1,
          href: `/${currentLang}/graduates/best-graduates`,
        },
        {
          label: dict.HeaderList.Top.Graduate.Item2,
          href: `/${currentLang}/graduates/questionnaire`,
        },
        {
          label: dict.HeaderList.Top.Graduate.Item3,
          href: `/${currentLang}/graduates/employment-analysis`,
        },
      ],
    },
    {
      title: dict.HeaderList.Top.Clinic.Title,
      items: [
        {
          label: dict.HeaderList.Top.Clinic.Item1,
          href: `/${currentLang}/clinic/about`,
        },
        {
          label: dict.HeaderList.Top.Clinic.Item2,
          href: `/${currentLang}/clinic/licenses`,
        },
        {
          label: dict.HeaderList.Top.Clinic.Item3,
          href: `/${currentLang}/clinic/iso`,
        },
      ],
    },
    {
      title: dict.HeaderList.Top.Contacts,
      href: `/${currentLang}/contacts`,
    },
  ];

  const bottomNavItems: HeaderNavItem[] = [
    {
      title: dict.HeaderList.Bottom.Institute.Title,
      items: [
        {
          label: dict.HeaderList.Bottom.Institute.Item1,
          href: `/${currentLang}/university/about`,
        },
        {
          label: dict.HeaderList.Bottom.Institute.Item2,
          href: `/${currentLang}/university/structure`,
        },
        {
          label: dict.HeaderList.Bottom.Institute.Item3,
          href: `/${currentLang}/university/administration`,
        },
        {
          label: dict.HeaderList.Bottom.Institute.Item4,
          href: `/${currentLang}/university/title-documents`,
        },
        {
          label: dict.HeaderList.Bottom.Institute.Item5,
          href: `/${currentLang}/university/quality-assurance-policy`,
        },
        {
          label: dict.HeaderList.Bottom.Institute.Item6,
          href: `/${currentLang}/university/public-governance-bodies`,
        },
        {
          label: dict.HeaderList.Bottom.Institute.Item7,
          href: `/${currentLang}/university/normative-documents`,
        },
        {
          label: dict.HeaderList.Bottom.Institute.Item8,
          href: `/${currentLang}/university/financial-activities`,
        },
        {
          label: dict.HeaderList.Bottom.Institute.Item9,
          href: `/${currentLang}/university/regulatory-framework`,
        },
        {
          label: dict.HeaderList.Bottom.Institute.Item10,
          href: `/${currentLang}/university/structural-divisions`,
        },
      ],
    },
    {
      title: dict.HeaderList.Bottom.Education.Title,
      href: `/${currentLang}/education`,
      items: [
        {
          label: dict.HeaderList.Bottom.Education.Item1,
          href: `/${currentLang}/education/program`,
        },
        {
          label: dict.HeaderList.Bottom.Education.Item2,
          href: `/${currentLang}/education/expected-results`,
        },
        {
          label: dict.HeaderList.Bottom.Education.Item3,
          href: `/${currentLang}/education/normative-documents`,
        },
        {
          label: dict.HeaderList.Bottom.Education.Item4,
          href: `/${currentLang}/education/learning-assessment-procedures`,
        },
        {
          label: dict.HeaderList.Bottom.Education.Item5,
          href: `/${currentLang}/students/practice`,
        },
        {
          label: dict.HeaderList.Bottom.Education.Item6,
          href: `/${currentLang}/education/academic-mobility`,
        },
      ],
    },
    {
      title: dict.HeaderList.Bottom.Science.Title,
      items: [
        {
          label: dict.HeaderList.Bottom.Science.Item1,
          href: `/${currentLang}/scientific-activities/research-work`,
        },
        {
          label: dict.HeaderList.Bottom.Science.Item2,
          href: `/${currentLang}/scientific-activities/publications`,
        },
        {
          label: dict.HeaderList.Bottom.Science.Item3,
          href: `/${currentLang}/scientific-activities/conferences`,
        },
        {
          label: dict.HeaderList.Bottom.Science.Item4,
          href: `/${currentLang}/scientific-activities/clubs`,
        },
        {
          label: dict.HeaderList.Bottom.Science.Item5,
          href: `/${currentLang}/scientific-activities/grants`,
        },
      ],
    },
    {
      title: dict.HeaderList.Bottom.International.Title,
      href: `/${currentLang}/international`,
      items: [
        {
          label: dict.HeaderList.Bottom.International.Item1,
          href: `/${currentLang}/international/partner-universities`,
        },
        {
          label: dict.HeaderList.Bottom.International.Item2,
          href: `/${currentLang}/international/academic-mobility`,
        },
        {
          label: dict.HeaderList.Bottom.International.Item3,
          href: `/${currentLang}/international/joint-programs`,
        },
        {
          label: dict.HeaderList.Bottom.International.Item4,
          href: `/${currentLang}/international/partners`,
        },
      ],
    },
    {
      title: dict.HeaderList.Bottom.StudentLife.Title,
      href: `/${currentLang}/student-life/`,
      items: [
        {
          label: dict.HeaderList.Bottom.StudentLife.Item1,
          href: `/${currentLang}/student-life/study`,
        },
        {
          label: dict.HeaderList.Bottom.StudentLife.Item2,
          href: `/${currentLang}/student-life/practices`,
        },
        {
          label: dict.HeaderList.Bottom.StudentLife.Item3,
          href: `/${currentLang}/student-life/student-research-project`,
        },
        {
          label: dict.HeaderList.Bottom.StudentLife.Item4,
          href: `/${currentLang}/student-life/sport`,
        },
        {
          label: dict.HeaderList.Bottom.StudentLife.Item5,
          href: `/${currentLang}/student-life/cultural-events`,
        },
        {
          label: dict.HeaderList.Bottom.StudentLife.Item6,
          href: `/${currentLang}/student-life/student-senate`,
        },
        {
          label: dict.HeaderList.Bottom.StudentLife.Item7,
          href: `/${currentLang}/student-life/educational-guidance`,
        },
      ],
    },
    {
      title: dict.HeaderList.Bottom.News.Title,
      items: [
        {
          label: dict.HeaderList.Bottom.News.Item1,
          href: `/${currentLang}/news`,
        },
        {
          label: dict.HeaderList.Bottom.News.Item2,
          href: `/${currentLang}/announcements`,
        },
        {
          label: dict.HeaderList.Bottom.News.Item3,
          href: `/${currentLang}/gallery`,
        },
      ],
    },
  ];

  const renderDesktopNav = (
    items: HeaderNavItem[],
    variant: "top" | "bottom"
  ) => (
    <nav
      className={cn(
        "hidden header:flex items-center",
        variant === "top" ? "gap-1" : "gap-0"
      )}
    >
      {items.map((item, index) => {
        const dropdownKey = `${variant}-${index}`;

        return (
          <div
            key={dropdownKey}
            className="relative"
            onMouseEnter={() => setActiveDropdown(dropdownKey)}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            {item.href ? (
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-1 transition-colors duration-200 whitespace-nowrap",
                  variant === "top"
                    ? "px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary"
                    : "px-5 py-3 text-sm font-semibold text-white hover:bg-white/10",
                  pathname === item.href &&
                    (variant === "top" ? "text-primary" : "bg-white/10")
                )}
              >
                {item.title}
              </Link>
            ) : (
              <button
                type="button"
                className={cn(
                  "flex items-center gap-1 transition-colors duration-200 whitespace-nowrap",
                  variant === "top"
                    ? "px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary"
                    : "px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
                )}
              >
                {item.title}

                {item.items && (
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 transition-transform duration-200",
                      activeDropdown === dropdownKey && "rotate-180"
                    )}
                  />
                )}
              </button>
            )}

            {item.items && (
              <div
                className={cn(
                  "absolute top-full left-0 min-w-[280px] bg-background shadow-xl border border-border opacity-0 invisible translate-y-2 transition-all duration-200 z-50",
                  variant === "top" ? "mt-1 rounded-lg" : "mt-0 rounded-b-lg",
                  activeDropdown === dropdownKey &&
                    "opacity-100 visible translate-y-0"
                )}
              >
                <div className="py-2">
                  {item.items.map((subItem, subIndex) => (
                    <Link
                      key={subIndex}
                      href={subItem.href}
                      className="block px-4 py-2.5 text-sm text-foreground/80 hover:text-primary hover:bg-accent transition-colors duration-150"
                    >
                      {subItem.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );

  const renderMobileNav = (
    title: string,
    items: HeaderNavItem[],
    keyPrefix: "top" | "bottom"
  ) => (
    <div className="space-y-2">
      <p className="px-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {title}
      </p>

      <div className="space-y-1">
        {items.map((item, index) => {
          const dropdownKey = `mobile-${keyPrefix}-${index}`;

          return (
            <div
              key={dropdownKey}
              className="border-b border-border/50 last:border-0"
            >
              {item.href ? (
                <Link
                  href={item.href}
                  className="block py-3 text-base font-medium text-foreground hover:text-primary transition-colors duration-200 text-start"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.title}
                </Link>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveDropdown(
                        activeDropdown === dropdownKey ? null : dropdownKey
                      )
                    }
                    className="w-full flex items-center justify-between py-3 text-base font-medium text-foreground hover:text-primary transition-colors duration-200 text-start"
                  >
                    {item.title}

                    {item.items && (
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 transition-transform duration-200",
                          activeDropdown === dropdownKey && "rotate-180"
                        )}
                      />
                    )}
                  </button>

                  {item.items && (
                    <div
                      className={cn(
                        "overflow-hidden transition-all duration-300",
                        activeDropdown === dropdownKey
                          ? "max-h-[600px] mb-2"
                          : "max-h-0"
                      )}
                    >
                      <div className="pl-4 space-y-1">
                        {item.items.map((subItem, subIndex) => (
                          <Link
                            key={subIndex}
                            href={subItem.href}
                            className="block py-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-background/80 backdrop-blur-lg shadow-lg border-b border-border"
            : "bg-background shadow-sm"
        )}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link
              href={`/${currentLang}`}
              className="flex items-center gap-3 group transition-transform hover:scale-105"
            >
              <Image
                src={currentLogo}
                alt="Medical University Logo"
                width={64}
                height={64}
                className="w-12 h-12 lg:w-16 lg:h-16 object-contain"
              />

              <div className="hidden sm:block">
                <p className="text-sm lg:text-xl font-bold text-primary uppercase leading-tight">
                  {dict.HeaderTitle1}
                </p>
                <p className="text-sm lg:text-xl font-bold text-primary uppercase leading-tight">
                  {dict.HeaderTitle2}
                </p>
              </div>
            </Link>

            <div className="flex items-center gap-3">
              <div className="hidden header:flex items-center gap-2 rounded-[1.35rem] border border-border bg-background/80 p-1.5 shadow-sm">
                <Link
                  href={ctaLinks.partner}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold text-primary transition-all duration-200 hover:bg-primary/5 whitespace-nowrap"
                >
                  <span>{dict.Register}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                </Link>

                <Link
                  href={ctaLinks.apply}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-[#304C9C] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#263f86] hover:shadow-lg hover:shadow-[#304C9C]/25 active:translate-y-0 whitespace-nowrap"
                >
                  <span>{dict.Apply}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-80 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                </Link>
              </div>

              <div className="flex items-center bg-accent/50 rounded-full p-1">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => changeLanguage(lang.code)}
                    className={cn(
                      "px-3 py-1.5 text-xs font-medium rounded-full transition-all duration-200",
                      currentLang === lang.code
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={toggleMenu}
                className="header:hidden p-2 rounded-lg hover:bg-accent transition-colors duration-200"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6 text-foreground" />
                ) : (
                  <Menu className="w-6 h-6 text-foreground" />
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="hidden header:block border-t border-border">
          <div className="container mx-auto px-4">
            {renderDesktopNav(topNavItems, "top")}
          </div>
        </div>

        <div className="hidden header:block bg-primary">
          <div className="container mx-auto px-4">
            {renderDesktopNav(bottomNavItems, "bottom")}
          </div>
        </div>
      </header>

      <div
        className={cn(
          "fixed inset-0 bg-background/60 backdrop-blur-sm z-40 header:hidden transition-opacity duration-300",
          isMenuOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        )}
        onClick={toggleMenu}
      />

      <aside
        className={cn(
          "fixed top-0 right-0 bottom-0 w-[320px] max-w-[85vw] bg-background border-l border-border shadow-2xl z-50 header:hidden transition-transform duration-300 overflow-y-auto",
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="p-6 min-h-full flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-lg font-bold text-foreground">
                {dict.HeaderMenu}
              </h2>

              <button
                type="button"
                onClick={toggleMenu}
                className="p-2 rounded-lg hover:bg-accent transition-colors duration-200"
                aria-label="Close menu"
              >
                <X className="w-5 h-5 text-foreground" />
              </button>
            </div>

            <div className="mb-6 rounded-[1.5rem] border border-border bg-background/80 p-2 shadow-sm">
              <div className="space-y-2">
                <Link
                  href={ctaLinks.apply}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMenuOpen(false)}
                  className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-[#304C9C] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 hover:bg-[#263f86] hover:shadow-lg hover:shadow-[#304C9C]/25 active:scale-[0.99]"
                >
                  <span>{dict.Apply}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-80 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                </Link>

                <Link
                  href={ctaLinks.partner}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMenuOpen(false)}
                  className="group flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold text-primary transition-all duration-200 hover:bg-primary/5 active:scale-[0.99]"
                >
                  <span>{dict.Register}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                </Link>
              </div>
            </div>

            <nav className="space-y-8">
              {renderMobileNav("", topNavItems, "top")}
              {renderMobileNav("", bottomNavItems, "bottom")}
            </nav>
          </div>

          <div className="mt-8 pt-8 border-t border-border">
            <div className="flex items-center gap-2 mb-3">
              <Globe className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                {dict.Language}
              </span>
            </div>

            <div className="flex gap-2">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => changeLanguage(lang.code)}
                  className={cn(
                    "flex-1 py-2 px-3 text-sm font-medium rounded-lg transition-all duration-200",
                    currentLang === lang.code
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "bg-accent/50 text-muted-foreground hover:bg-accent hover:text-foreground"
                  )}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
