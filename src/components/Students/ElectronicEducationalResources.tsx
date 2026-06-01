import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  Database,
  ExternalLink,
  FileText,
  Globe2,
  Info,
  Landmark,
  Leaf,
  Lightbulb,
  Microscope,
  MonitorSmartphone,
  Scale,
  Search,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type ElectronicEducationalResourcesProps = {
  messages: any;
  lang: Lang;
};

type ActionButtonProps = {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  variant?: "primary" | "secondary";
};

type ResourceCardConfig = {
  key: string;
  href: string;
  icon: typeof BookOpen;
  featured?: boolean;
};

const researchResources: ResourceCardConfig[] = [
  {
    key: "Hinari",
    href: "https://portal.research4life.org/content/databases",
    icon: Microscope,
  },
  {
    key: "Agora",
    href: "https://agora.research4life.org/",
    icon: Leaf,
  },
  {
    key: "Oare",
    href: "https://portal.research4life.org/content/databases",
    icon: Globe2,
  },
  {
    key: "Ardi",
    href: "https://ardi.research4life.org/",
    icon: Lightbulb,
  },
  {
    key: "Goali",
    href: "https://portal.research4life.org/content/databases",
    icon: Scale,
  },
  {
    key: "Research4Life",
    href: "https://portal.research4life.org/",
    icon: Search,
    featured: true,
  },
];

const databaseResources: ResourceCardConfig[] = [
  {
    key: "PubMed",
    href: "https://pubmed.ncbi.nlm.nih.gov/",
    icon: FileText,
  },
  {
    key: "Medline",
    href: "https://www.nlm.nih.gov/medline/medline_home.html",
    icon: Database,
  },
  {
    key: "Cochrane",
    href: "https://www.cochranelibrary.com/",
    icon: BookOpen,
  },
];

function ActionButton({
  href,
  children,
  external = false,
  variant = "primary",
}: ActionButtonProps) {
  const className =
    variant === "primary"
      ? "group inline-flex items-center justify-center gap-2 rounded-2xl bg-[#304C9C] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#263f86] hover:shadow-lg hover:shadow-[#304C9C]/25 active:translate-y-0"
      : "group inline-flex items-center justify-center gap-2 rounded-2xl border border-primary/20 bg-background px-6 py-3 text-sm font-bold text-primary shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/5 hover:shadow-md active:translate-y-0";

  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={className}
    >
      <span>{children}</span>
      {external ? (
        <ExternalLink className="h-4 w-4 opacity-80 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      ) : (
        <FileText className="h-4 w-4 opacity-80" />
      )}
    </Link>
  );
}

function ResourceCard({
  resource,
  item,
  openLabel,
}: {
  resource: ResourceCardConfig;
  item: {
    Tag: string;
    Title: string;
    Description: string;
  };
  openLabel: string;
}) {
  const Icon = resource.icon;

  if (resource.featured) {
    return (
      <Link
        href={resource.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group rounded-[2rem] bg-[#304C9C] p-6 text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 hover:-translate-y-1 hover:bg-[#263f86] hover:shadow-lg"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white">
            <Icon className="h-7 w-7" />
          </div>

          <ExternalLink className="h-5 w-5 text-white/75 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>

        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-white/70">
          {item.Tag}
        </p>

        <h3 className="mb-3 text-xl font-bold tracking-tight text-white">
          {item.Title}
        </h3>

        <p className="mb-6 text-sm leading-7 text-white/80">
          {item.Description}
        </p>

        <span className="inline-flex items-center gap-2 text-sm font-bold text-white">
          {openLabel}
          <ExternalLink className="h-4 w-4" />
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={resource.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group rounded-[2rem] border border-border bg-background p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5 hover:shadow-md"
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
          <Icon className="h-7 w-7" />
        </div>

        <ExternalLink className="h-5 w-5 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
      </div>

      <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">
        {item.Tag}
      </p>

      <h3 className="mb-3 text-xl font-bold tracking-tight text-foreground group-hover:text-primary">
        {item.Title}
      </h3>

      <p className="mb-6 text-sm leading-7 text-muted-foreground">
        {item.Description}
      </p>

      <span className="inline-flex items-center gap-2 text-sm font-bold text-primary">
        {openLabel}
        <ExternalLink className="h-4 w-4" />
      </span>
    </Link>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto mb-8 max-w-4xl text-center">
      <p className="mb-4 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
        {eyebrow}
      </p>

      <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
        {title}
      </h2>

      <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
        {description}
      </p>
    </div>
  );
}

export default function ElectronicEducationalResources({
  messages,
}: ElectronicEducationalResourcesProps) {
  const dict = messages.Students.ElectronicEducationalResources;

  return (
    <div className="bg-gradient-to-b from-primary/5 via-background to-background">
      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

        <div className="container relative mx-auto">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
              {dict.Hero.Eyebrow}
            </p>

            <h1 className="text-4xl font-extrabold tracking-tight text-foreground md:text-6xl">
              {dict.Hero.Title}
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
              {dict.Hero.Description}
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 pb-12">
        <div className="container mx-auto">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-primary/10 text-primary">
                <BookOpen className="h-8 w-8" />
              </div>

              <h2 className="mb-4 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                {dict.Main.Title}
              </h2>

              <p className="mb-8 text-base leading-8 text-muted-foreground md:text-lg">
                {dict.Main.Description}
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ActionButton href={dict.Actions.PortalHref} external>
                  {dict.Actions.PortalButton}
                </ActionButton>

                <ActionButton href={dict.Actions.GuideHref} variant="secondary">
                  {dict.Actions.GuideButton}
                </ActionButton>
              </div>
            </div>

            <div className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <MonitorSmartphone className="h-7 w-7" />
                </div>

                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                    Ebilim / Aiebilim
                  </p>
                  <h2 className="text-2xl font-bold tracking-tight text-foreground">
                    {dict.Benefits.Title}
                  </h2>
                </div>
              </div>

              <ul className="space-y-4">
                {dict.Benefits.Items.map((item: string, index: number) => (
                  <li
                    key={index}
                    className="flex gap-3 rounded-2xl bg-primary/5 p-4 text-sm leading-6 text-muted-foreground md:text-base"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-12">
        <div className="container mx-auto">
          <SectionHeader
            eyebrow={dict.Research4Life.Eyebrow}
            title={dict.Research4Life.Title}
            description={dict.Research4Life.Description}
          />

          <div className="mx-auto mb-8 grid max-w-6xl gap-6 rounded-[2rem] border border-border bg-background p-6 shadow-sm md:grid-cols-[auto_1fr_auto] md:items-center md:p-8">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-primary/10 text-primary">
              <Globe2 className="h-8 w-8" />
            </div>

            <div>
              <h3 className="mb-2 text-2xl font-bold tracking-tight text-foreground">
                {dict.Research4Life.Intro.Title}
              </h3>

              <p className="text-base leading-8 text-muted-foreground">
                {dict.Research4Life.Intro.Description}
              </p>
            </div>

            <div className="rounded-2xl bg-primary/5 px-6 py-5 text-center">
              <p className="text-3xl font-extrabold tracking-tight text-primary">
                129K+
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {dict.Research4Life.Intro.StatLabel}
              </p>
            </div>
          </div>

          <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 xl:grid-cols-3">
            {researchResources.map((resource) => (
              <ResourceCard
                key={resource.key}
                resource={resource}
                item={dict.Research4Life.Resources[resource.key]}
                openLabel={
                  resource.featured
                    ? dict.Research4Life.MainPortalButton
                    : dict.OpenResourceButton
                }
              />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-12">
        <div className="container mx-auto">
          <SectionHeader
            eyebrow={dict.Databases.Eyebrow}
            title={dict.Databases.Title}
            description={dict.Databases.Description}
          />

          <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 xl:grid-cols-3">
            {databaseResources.map((resource) => (
              <ResourceCard
                key={resource.key}
                resource={resource}
                item={dict.Databases.Resources[resource.key]}
                openLabel={dict.OpenResourceButton}
              />
            ))}
          </div>

          <div className="mx-auto mt-8 flex max-w-6xl gap-4 rounded-[2rem] border border-primary/10 bg-primary/5 p-6 shadow-sm md:p-8">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Info className="h-6 w-6" />
            </div>

            <div>
              <h3 className="mb-2 text-lg font-bold text-foreground">
                {dict.AccessNote.Title}
              </h3>

              <p className="text-sm leading-7 text-muted-foreground md:text-base">
                {dict.AccessNote.Description}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
