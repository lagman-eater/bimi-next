import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  ChevronDown,
  ClipboardList,
  Clock3,
  FileText,
  Globe2,
  GraduationCap,
  HelpCircle,
  Mail,
  MapPin,
  Phone,
  UsersRound,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type StaffMember = {
  name: string;
  role: Record<Lang, string>;
  phone: string | null;
  email: string | null;
};

type AdmissionOfficeProps = {
  messages: any;
  lang: Lang;
};

// Сюда позже добавим только подтверждённые данные.
const contacts: {
  phone: string | null;
  email: string | null;
  hours: Record<Lang, string | null>;
  address: Record<Lang, string | null>;
  mapUrl: string | null;
  staff: StaffMember[];
} = {
  phone: null,
  email: null,
  hours: { en: null, ru: null, kg: null },
  address: { en: null, ru: null, kg: null },
  mapUrl: null,
  staff: [],
};

const faqRoutes = [
  "programs",
  "rules-for-docs",
  "documents-for-applying",
  "visa",
] as const;

function displayContact(value: string | null, fallback: string) {
  return value?.trim() || fallback;
}

export default function AdmissionOffice({
  messages,
  lang,
}: AdmissionOfficeProps) {
  const dict = messages.Abiturients.AdmissionOffice;
  const base = `/${lang}/abiturients`;

  const guides = [
    {
      title: dict.Guides.Programs,
      href: `${base}/programs/`,
      Icon: GraduationCap,
    },
    {
      title: dict.Guides.Rules,
      href: `${base}/rules-for-docs/`,
      Icon: BookOpenCheck,
    },
    {
      title: dict.Guides.Documents,
      href: `${base}/documents-for-applying/`,
      Icon: ClipboardList,
    },
    {
      title: dict.Guides.Visa,
      href: `${base}/visa/`,
      Icon: Globe2,
    },
  ];

  const information = [
    {
      id: "phone",
      label: dict.Contact.Phone,
      value: displayContact(contacts.phone, dict.Contact.Awaiting),
      Icon: Phone,
      href: contacts.phone
        ? `tel:${contacts.phone.replace(/[^\d+]/g, "")}`
        : null,
    },
    {
      id: "email",
      label: dict.Contact.Email,
      value: displayContact(contacts.email, dict.Contact.Awaiting),
      Icon: Mail,
      href: contacts.email ? `mailto:${contacts.email}` : null,
    },
    {
      id: "hours",
      label: dict.Contact.Hours,
      value: displayContact(contacts.hours[lang], dict.Contact.Awaiting),
      Icon: Clock3,
      href: null,
    },
    {
      id: "address",
      label: dict.Contact.Address,
      value: displayContact(contacts.address[lang], dict.Contact.Awaiting),
      Icon: MapPin,
      href: contacts.mapUrl,
    },
  ];

  return (
    <div className="min-w-0 bg-gradient-to-b from-[#F3F7FD] via-white to-white pb-20">
      {/* Hero */}
      <header className="relative isolate overflow-hidden bg-gradient-to-br from-[#10254D] via-[#254C8F] to-[#507CC2] px-5 py-16 text-white sm:px-8 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full border-[40px] border-white/10"
        />

        <div className="relative mx-auto max-w-6xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white/90">
            <UsersRound className="h-4 w-4" />
            {dict.Hero.Eyebrow}
          </p>

          <h1 className="mt-6 max-w-4xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {dict.Hero.Title}
          </h1>

          <p className="mt-5 max-w-3xl text-xl font-semibold text-blue-100 sm:text-2xl">
            {dict.Hero.Tagline}
          </p>

          <p className="mt-5 max-w-3xl text-base leading-8 text-white/85 sm:text-lg">
            {dict.Hero.Description}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#contacts"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#20447F] transition hover:bg-blue-50"
            >
              {dict.Hero.ContactButton}
              <ArrowRight className="h-4 w-4" />
            </a>

            <Link
              href={`${base}/programs/`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
            >
              {dict.Hero.ProgramsButton}
            </Link>
          </div>
        </div>
      </header>

      {/* Admission guide */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#304C9C]">
            {dict.Guides.Eyebrow}
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-[#0F2149] sm:text-4xl">
            {dict.Guides.Title}
          </h2>

          <p className="mt-4 text-base leading-8 text-slate-600">
            {dict.Guides.Description}
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {guides.map(({ title, href, Icon }) => (
            <Link
              key={href}
              href={href}
              className="group flex min-h-[160px] flex-col justify-between rounded-2xl border border-[#DFE6F2] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#304C9C]/40 hover:shadow-md"
            >
              <Icon className="h-8 w-8 text-[#304C9C]" />

              <span className="flex items-center justify-between gap-3 text-base font-bold text-[#0F2149]">
                {title}
                <ArrowRight className="h-4 w-4 shrink-0 text-[#304C9C] transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Contacts */}
      <section
        id="contacts"
        className="scroll-mt-24 bg-[#F3F7FD] px-4 py-14 sm:px-6 lg:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#304C9C]">
              {dict.Contact.Eyebrow}
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-[#0F2149] sm:text-4xl">
              {dict.Contact.Title}
            </h2>

            <p className="mt-4 text-base leading-8 text-slate-600">
              {dict.Contact.Description}
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {information.map(({ id, label, value, Icon, href }) => (
              <div
                key={id}
                className="flex min-w-0 gap-4 rounded-2xl border border-[#DFE6F2] bg-white p-6 shadow-sm"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EDF3FC] text-[#304C9C]">
                  <Icon className="h-6 w-6" />
                </span>

                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-slate-500">
                    {label}
                  </h3>

                  {href ? (
                    <a
                      href={href}
                      target={id === "address" ? "_blank" : undefined}
                      rel={id === "address" ? "noopener noreferrer" : undefined}
                      className="mt-2 inline-block break-words text-lg font-bold text-[#304C9C] hover:underline"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="mt-2 break-words text-lg font-bold text-[#0F2149]">
                      {value}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 text-sm leading-6 text-slate-500">
            {dict.Contact.Notice}
          </p>
        </div>
      </section>

      {/* Staff */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#304C9C]">
            {dict.Staff.Eyebrow}
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-[#0F2149] sm:text-4xl">
            {dict.Staff.Title}
          </h2>

          <p className="mt-4 text-base leading-8 text-slate-600">
            {dict.Staff.Description}
          </p>
        </div>

        {contacts.staff.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {contacts.staff.map((person) => (
              <article
                key={person.name}
                className="rounded-[1.75rem] border border-[#DFE6F2] bg-white p-7 shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EDF3FC] text-[#304C9C]">
                  <UsersRound className="h-6 w-6" />
                </div>

                <h3 className="mt-5 text-xl font-extrabold text-[#0F2149]">
                  {person.name}
                </h3>

                <p className="mt-1 text-sm text-slate-600">
                  {person.role[lang]}
                </p>

                {person.phone && (
                  <a
                    href={`tel:${person.phone.replace(/[^\d+]/g, "")}`}
                    className="mt-4 block text-sm font-bold text-[#304C9C] hover:underline"
                  >
                    {person.phone}
                  </a>
                )}

                {person.email && (
                  <a
                    href={`mailto:${person.email}`}
                    className="mt-2 block text-sm font-bold text-[#304C9C] hover:underline"
                  >
                    {person.email}
                  </a>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 flex items-start gap-4 rounded-[1.75rem] border border-dashed border-[#BECDE6] bg-[#F7FAFF] p-6 sm:p-8">
            <UsersRound className="mt-1 h-7 w-7 shrink-0 text-[#304C9C]" />

            <p className="max-w-3xl text-base leading-8 text-slate-600">
              {dict.Staff.Awaiting}
            </p>
          </div>
        )}
      </section>

      {/* FAQ */}
      <section className="bg-[#F3F7FD] px-4 py-14 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-3">
            <HelpCircle className="h-8 w-8 text-[#304C9C]" />

            <h2 className="text-3xl font-extrabold text-[#0F2149] sm:text-4xl">
              {dict.FAQ.Title}
            </h2>
          </div>

          <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
            {dict.FAQ.Description}
          </p>

          <div className="mt-8 space-y-3">
            {dict.FAQ.Items.map(
              (
                item: {
                  Question: string;
                  Answer: string;
                  Link: string;
                },
                index: number
              ) => (
                <details
                  key={item.Question}
                  className="group rounded-2xl border border-[#DFE6F2] bg-white px-5 py-5 shadow-sm sm:px-7"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-bold text-[#0F2149] [&::-webkit-details-marker]:hidden">
                    <span>{item.Question}</span>
                    <ChevronDown className="h-5 w-5 shrink-0 text-[#304C9C] transition-transform group-open:rotate-180" />
                  </summary>

                  <p className="mt-4 text-base leading-8 text-slate-600">
                    {item.Answer}
                  </p>

                  <Link
                    href={`${base}/${faqRoutes[index]}/`}
                    className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#304C9C] hover:underline"
                  >
                    {item.Link}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </details>
              )
            )}
          </div>
        </div>
      </section>

      {/* Report archive */}
      {Array.isArray(dict.Documents) && dict.Documents.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 lg:pt-20">
          <details className="group rounded-[1.75rem] border border-[#DFE6F2] bg-white p-6 shadow-sm sm:p-8">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
              <span className="flex items-center gap-3 text-xl font-extrabold text-[#0F2149] sm:text-2xl">
                <FileText className="h-7 w-7 shrink-0 text-[#304C9C]" />
                {dict.Reports.Title}
              </span>

              <ChevronDown className="h-5 w-5 shrink-0 text-[#304C9C] transition-transform group-open:rotate-180" />
            </summary>

            <p className="mt-4 text-base leading-8 text-slate-600">
              {dict.Reports.Description}
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {dict.Documents.map(
                (document: {
                  Title: string;
                  Description: string;
                  Href: string;
                }) => (
                  <Link
                    key={document.Href}
                    href={document.Href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link flex flex-col rounded-2xl border border-[#DFE6F2] bg-[#F8FAFD] p-5 transition hover:border-[#304C9C]/40 hover:bg-[#EFF4FB]"
                  >
                    <span className="font-bold text-[#0F2149]">
                      {document.Title}
                    </span>

                    <span className="mt-2 flex-1 text-sm leading-6 text-slate-600">
                      {document.Description}
                    </span>

                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#304C9C]">
                      {dict.OpenButton}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                    </span>
                  </Link>
                )
              )}
            </div>
          </details>
        </section>
      )}
    </div>
  );
}
