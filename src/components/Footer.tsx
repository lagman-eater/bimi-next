"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Youtube,
  Instagram,
  Facebook,
  ChevronRight,
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
}

export default function Footer({ messages }: { messages: any }) {
  const dict = messages.Footer;
  const pathname = usePathname();
  const [currentLang] = useState(pathname?.split("/")[1] || "en");
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  const headerList = messages.Header?.HeaderList;

  const navItems: NavItem[] = [
    {
      label:
        dict.Item1.Title1 + " " + dict.Item1.Title2 + " " + dict.Item1.Title3,
      href: `/${currentLang}`,
    },
    {
      label:
        headerList?.Bottom?.Institute?.Title ||
        headerList?.ListTitle1 ||
        "Institute",
      href: `/${currentLang}/institute/bimi`,
    },
    {
      label:
        headerList?.Top?.Student?.Title || headerList?.ListTitle2 || "Students",
      href: `/${currentLang}/students/academic-process`,
    },
    {
      label:
        headerList?.Top?.Applicant?.Title ||
        headerList?.ListTitle3 ||
        "Applicants",
      href: `/${currentLang}/abiturients/rules-for-docs`,
    },
    {
      label: messages.Header.HomePageMain?.Enrollment?.Title1 || "Enrollment",
      href: `/${currentLang}/abiturients/documents-for-applying`,
    },
  ];

  const socialLinks = [
    {
      icon: Youtube,
      href: "https://www.youtube.com/channel/UCYWWDa4X2Z0o9jyTgPngx3g",
      label: "YouTube",
    },
    {
      icon: Instagram,
      href: "https://www.instagram.com/bimi.edu.kg/",
      label: "Instagram",
    },
    {
      icon: Facebook,
      href: "https://www.facebook.com/bimi.kg/",
      label: "Facebook",
    },
  ];

  return (
    <footer className="relative mt-20 overflow-hidden bg-[#304C9C] text-white">
      <div className="pointer-events-none absolute -top-32 right-0 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-black/10" />

      <div className="relative">
        <div className="container mx-auto px-4 py-12 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr_0.65fr]">
            {/* Brand Section */}
            <div className="lg:pr-10">
              <h3 className="mb-5 max-w-xl text-2xl font-extrabold uppercase leading-tight tracking-tight text-white lg:text-3xl">
                {dict.Item1.Title1} {dict.Item1.Title2} {dict.Item1.Title3}
              </h3>

              <div className="mb-8 flex items-start gap-4 rounded-2xl bg-white/10 p-5 backdrop-blur-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                  <Clock className="h-5 w-5" />
                </div>

                <div className="text-sm leading-7 text-white/85">
                  <p className="font-semibold text-white">{dict.Item1.Text1}</p>
                  <p>
                    {dict.Item1.Text2}{" "}
                    <span className="font-semibold text-white">
                      (8:30 - 17:30)
                    </span>
                  </p>
                </div>
              </div>

              <nav className="grid gap-2 sm:grid-cols-2">
                {navItems.map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    className={cn(
                      "group flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-white/80 transition-all duration-200 hover:bg-white/10 hover:text-white",
                      hoveredLink === `nav-${index}` && "bg-white/10 text-white"
                    )}
                    onMouseEnter={() => setHoveredLink(`nav-${index}`)}
                    onMouseLeave={() => setHoveredLink(null)}
                  >
                    <ChevronRight className="h-4 w-4 shrink-0 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </nav>
            </div>

            {/* Contacts */}
            <div className="border-t border-white/15 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <h3 className="mb-6 inline-flex items-center border-b-2 border-white/40 pb-2 text-xl font-bold text-white lg:text-2xl">
                {dict.Item3.Title}
              </h3>

              <div className="space-y-3">
                <a
                  href="tel:+996997887887"
                  className="group flex items-start gap-4 rounded-2xl p-3 transition-colors duration-200 hover:bg-white/10"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                    <Phone className="h-5 w-5" />
                  </span>

                  <span className="pt-2 text-sm font-medium text-white/85 group-hover:text-white sm:text-base">
                    {dict.Item3.Number}
                  </span>
                </a>

                <a
                  href="tel:+996559905080"
                  className="group flex items-start gap-4 rounded-2xl p-3 transition-colors duration-200 hover:bg-white/10"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                    <Phone className="h-5 w-5" />
                  </span>

                  <span className="pt-2 text-sm font-medium text-white/85 group-hover:text-white sm:text-base">
                    {dict.Item3.Number2}: {dict.Item3.NumberText}
                  </span>
                </a>

                <div className="flex items-start gap-4 rounded-2xl p-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                    <MapPin className="h-5 w-5" />
                  </span>

                  <span className="pt-2 text-sm leading-7 text-white/85 sm:text-base">
                    {dict.Item3.Adress1}
                    <br />
                    {dict.Item3.Adress2}
                  </span>
                </div>

                <a
                  href="mailto:bimi.edu.kg@gmail.com"
                  className="group flex items-start gap-4 rounded-2xl p-3 transition-colors duration-200 hover:bg-white/10"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                    <Mail className="h-5 w-5" />
                  </span>

                  <span className="pt-2 text-sm font-medium text-white/85 group-hover:text-white sm:text-base">
                    bimi.edu.kg@gmail.com
                  </span>
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="border-t border-white/15 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <h3 className="mb-6 inline-flex items-center border-b-2 border-white/40 pb-2 text-xl font-bold text-white lg:text-2xl">
                {dict.Item4.Title}
              </h3>

              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#304C9C] hover:shadow-md active:scale-95"
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>

              <div className="mt-8 rounded-2xl bg-white/10 p-5 backdrop-blur-sm">
                <p className="text-sm leading-7 text-white/80">
                  {dict.Item1.Title1} {dict.Item1.Title2} {dict.Item1.Title3}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Watermark */}
        <div className="border-t border-white/15 bg-black/10">
          <div className="container mx-auto px-4 py-5">
            <div className="text-center text-xs font-medium text-white/75">
              © Bishkek International Medical Institute. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
