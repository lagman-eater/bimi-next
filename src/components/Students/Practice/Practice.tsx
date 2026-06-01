import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  ClipboardList,
  Download,
  FileText,
  GraduationCap,
  HeartPulse,
  Hospital,
  Stethoscope,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type PracticeProps = {
  messages: any;
  lang: Lang;
};

type ActionCard = {
  title: string;
  description: string;
  button: string;
  href: string;
  external?: boolean;
  icon: "stages" | "bases" | "agreements" | "regulation" | "programs";
};

const iconMap = {
  stages: ClipboardList,
  bases: Hospital,
  agreements: FileText,
  regulation: Download,
  programs: GraduationCap,
};

function PracticeActionCard({ card }: { card: ActionCard }) {
  const Icon = iconMap[card.icon];

  return (
    <Link
      href={card.href}
      target={card.external ? "_blank" : undefined}
      rel={card.external ? "noopener noreferrer" : undefined}
      className="group rounded-[2rem] border border-border bg-background p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5 hover:shadow-md"
    >
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon className="h-7 w-7" />
      </div>

      <h3 className="mb-3 text-xl font-bold tracking-tight text-foreground group-hover:text-primary">
        {card.title}
      </h3>

      <p className="mb-6 text-sm leading-7 text-muted-foreground">
        {card.description}
      </p>

      <div className="inline-flex items-center gap-2 rounded-2xl bg-[#304C9C] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 group-hover:bg-[#263f86] group-hover:shadow-lg group-hover:shadow-[#304C9C]/25">
        <span>{card.button}</span>
        {card.external ? (
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        ) : (
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        )}
      </div>
    </Link>
  );
}

export default function Practice({ messages, lang }: PracticeProps) {
  const dict = messages.Students.Practice;

  const actionCards: ActionCard[] = [
    {
      title: dict.Cards.Stages.Title,
      description: dict.Cards.Stages.Description,
      button: dict.Cards.Stages.Button,
      href: `/${lang}/students/practice/stages`,
      icon: "stages",
    },
    {
      title: dict.Cards.Bases.Title,
      description: dict.Cards.Bases.Description,
      button: dict.Cards.Bases.Button,
      href: `/${lang}/students/practice/bases`,
      icon: "bases",
    },
    {
      title: dict.Cards.Agreements.Title,
      description: dict.Cards.Agreements.Description,
      button: dict.Cards.Agreements.Button,
      href: `/${lang}/students/practice/agreements`,
      icon: "agreements",
    },
    {
      title: dict.Cards.Regulation.Title,
      description: dict.Cards.Regulation.Description,
      button: dict.Cards.Regulation.Button,
      href: dict.Cards.Regulation.Href,
      external: dict.Cards.Regulation.External,
      icon: "regulation",
    },
    {
      title: dict.Cards.Programs.Title,
      description: dict.Cards.Programs.Description,
      button: dict.Cards.Programs.Button,
      href: `/${lang}/students/practice/programs`,
      icon: "programs",
    },
  ];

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

      <section className="px-4 pb-20">
        <div className="container mx-auto">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-8">
              <div className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-primary/10 text-primary">
                  <Stethoscope className="h-8 w-8" />
                </div>

                <h2 className="mb-4 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                  {dict.Intro.Title}
                </h2>

                <p className="text-base leading-8 text-muted-foreground md:text-lg">
                  {dict.Intro.Description}
                </p>
              </div>

              <div className="rounded-[2rem] bg-[#304C9C] p-6 text-white shadow-md shadow-[#304C9C]/20 md:p-8">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-white/15 text-white">
                  <HeartPulse className="h-8 w-8" />
                </div>

                <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">
                  {dict.StagesPreview.Title}
                </h2>

                <p className="text-base leading-8 text-white/85 md:text-lg">
                  {dict.StagesPreview.Description}
                </p>
              </div>

              <div className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-primary/10 text-primary">
                  <Building2 className="h-8 w-8" />
                </div>

                <h2 className="mb-4 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                  {dict.PracticeBasesPreview.Title}
                </h2>

                <p className="text-base leading-8 text-muted-foreground md:text-lg">
                  {dict.PracticeBasesPreview.Description}
                </p>
              </div>
            </div>

            <div>
              <div className="mb-6">
                <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
                  {dict.Actions.Eyebrow}
                </p>

                <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                  {dict.Actions.Title}
                </h2>
              </div>

              <div className="grid gap-5">
                {actionCards.map((card) => (
                  <PracticeActionCard key={card.title} card={card} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}