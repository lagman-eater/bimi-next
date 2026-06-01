import {
    AlertTriangle,
    ClipboardCheck,
    HeartPulse,
    Microscope,
    ShieldCheck,
    Stethoscope,
    UserCheck,
  } from "lucide-react";
  
  type Lang = "en" | "ru" | "kg";
  
  type MedicalExaminationProps = {
    messages: any;
    lang: Lang;
  };
  
  export default function MedicalExamination({
    messages,
  }: MedicalExaminationProps) {
    const dict = messages.Students.MedicalExamination;
  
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
                    <HeartPulse className="h-8 w-8" />
                  </div>
  
                  <h2 className="mb-4 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                    {dict.Intro.Title}
                  </h2>
  
                  <p className="text-base leading-8 text-muted-foreground md:text-lg">
                    {dict.Intro.Description}
                  </p>
                </div>
  
                <div className="rounded-[2rem] bg-[#304C9C] p-6 text-white shadow-md shadow-[#304C9C]/20 md:p-8">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-white/15">
                    <ShieldCheck className="h-8 w-8" />
                  </div>
  
                  <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">
                    {dict.Insurance.Title}
                  </h2>
  
                  <p className="text-base leading-8 text-white/85 md:text-lg">
                    {dict.Insurance.Description}
                  </p>
                </div>
  
                <div className="rounded-[2rem] border border-amber-200 bg-amber-50 p-6 shadow-sm md:p-8">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                      <AlertTriangle className="h-6 w-6" />
                    </div>
  
                    <h2 className="text-2xl font-bold tracking-tight text-amber-950">
                      {dict.Important.Title}
                    </h2>
                  </div>
  
                  <p className="text-base leading-8 text-amber-950/80">
                    {dict.Important.Description}
                  </p>
                </div>
              </div>
  
              <div className="space-y-8">
                <div className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
                  <div className="mb-6 flex items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Microscope className="h-7 w-7" />
                    </div>
  
                    <div>
                      <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
                        {dict.Checkup.Eyebrow}
                      </p>
  
                      <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                        {dict.Checkup.Title}
                      </h2>
                    </div>
                  </div>
  
                  <div className="space-y-6">
                    <div className="rounded-2xl bg-primary/5 p-5">
                      <div className="mb-4 flex items-center gap-3">
                        <ClipboardCheck className="h-5 w-5 text-primary" />
                        <h3 className="text-lg font-bold text-foreground">
                          {dict.Checkup.TestsTitle}
                        </h3>
                      </div>
  
                      <ul className="space-y-3">
                        {dict.Checkup.Tests.map((item: string, index: number) => (
                          <li
                            key={index}
                            className="flex gap-3 text-sm leading-6 text-muted-foreground md:text-base"
                          >
                            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
  
                    <div className="rounded-2xl bg-muted/40 p-5">
                      <div className="mb-4 flex items-center gap-3">
                        <Stethoscope className="h-5 w-5 text-primary" />
                        <h3 className="text-lg font-bold text-foreground">
                          {dict.Checkup.SpecialistsTitle}
                        </h3>
                      </div>
  
                      <ul className="space-y-3">
                        {dict.Checkup.Specialists.map(
                          (item: string, index: number) => (
                            <li
                              key={index}
                              className="flex gap-3 text-sm leading-6 text-muted-foreground md:text-base"
                            >
                              <UserCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                              <span>{item}</span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  </div>
                </div>
  
                <div className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
                  <h2 className="mb-4 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                    {dict.Final.Title}
                  </h2>
  
                  <p className="text-base leading-8 text-muted-foreground md:text-lg">
                    {dict.Final.Description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }