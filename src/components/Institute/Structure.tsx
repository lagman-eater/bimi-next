import { Building2, FileText, Network } from "lucide-react";
import InstituteDocumentCard from "@/components/Institute/shared/InstituteDocumentCard";

type Lang = "en" | "ru" | "kg";

type StructureProps = {
  messages: any;
  lang: Lang;
};

const structurePdfHref =
  "/pdf/institute/structure/Организационная структура БММИ20260430_17370639.pdf";

export default function Structure({ messages }: StructureProps) {
  const dict = messages.Institute.InstituteStructure;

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
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[2rem] bg-[#304C9C] p-6 text-white shadow-md shadow-[#304C9C]/20 md:p-8">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-white/15">
                <Network className="h-8 w-8" />
              </div>

              <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">
                {dict.Intro.Title}
              </h2>

              <p className="text-base leading-8 text-white/85 md:text-lg">
                {dict.Intro.Description}
              </p>
            </div>

            <div className="w-full">
              <InstituteDocumentCard
                title={dict.Document.Title}
                description={dict.Document.Description}
                href={structurePdfHref}
                buttonLabel={dict.OpenButton}
                unavailableLabel={dict.Unavailable}
                icon={<Building2 className="h-7 w-7" />}
              />
            </div>
          </div>

          {/* <div className="mx-auto mt-8 max-w-6xl rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <FileText className="h-7 w-7" />
            </div>

            <h2 className="mb-3 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              {dict.Note.Title}
            </h2>

            <p className="text-base leading-8 text-muted-foreground">
              {dict.Note.Description}
            </p>
          </div> */}
          
        </div>
      </section>
    </div>
  );
}
