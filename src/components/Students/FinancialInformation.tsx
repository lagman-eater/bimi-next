import {
  AlertTriangle,
  ArrowDownToLine,
  Banknote,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  CreditCard,
  FileText,
  GraduationCap,
  HandCoins,
  ReceiptText,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type FinancialInformationProps = {
  messages: any;
  lang: Lang;
};

// Когда дадут PDF прейскуранта, можно будет заменить на реальный путь:
// const priceListHref = "/pdf/students/financial-information/price-list.pdf";
const priceListHref = "";

export default function FinancialInformation({
  messages,
}: FinancialInformationProps) {
  const dict = messages.Students.FinancialInformation;

  const paymentCards = [
    {
      icon: HandCoins,
      title: dict.Sections.Advance.Title,
      description: dict.Sections.Advance.Description,
    },
    {
      icon: CreditCard,
      title: dict.Sections.Contract.Title,
      description: dict.Sections.Contract.Description,
    },
    {
      icon: GraduationCap,
      title: dict.Sections.Admission.Title,
      description: dict.Sections.Admission.Description,
    },
    {
      icon: RotateCcw,
      title: dict.Sections.Refunds.Title,
      description: dict.Sections.Refunds.Description,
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
          <div className="mx-auto mb-8 max-w-6xl rounded-[2rem] bg-[#304C9C] p-6 text-white shadow-md shadow-[#304C9C]/20 md:p-8">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-white/15">
              <Banknote className="h-8 w-8" />
            </div>

            <h2 className="mb-3 text-2xl font-bold tracking-tight md:text-3xl">
              {dict.Intro.Title}
            </h2>

            <p className="max-w-3xl text-base leading-8 text-white/85 md:text-lg">
              {dict.Intro.Description}
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
            {paymentCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <article
                  key={index}
                  className="rounded-[2rem] border border-border bg-background p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5 hover:shadow-md md:p-8"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="h-7 w-7" />
                  </div>

                  <h2 className="mb-3 text-2xl font-bold tracking-tight text-foreground">
                    {card.title}
                  </h2>

                  <p className="text-sm leading-7 text-muted-foreground md:text-base">
                    {card.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mx-auto mt-8 grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <section className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-primary/10 text-primary">
                <CalendarDays className="h-8 w-8" />
              </div>

              <h2 className="mb-5 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                {dict.PaymentSchedule.Title}
              </h2>

              <div className="space-y-4">
                {dict.PaymentSchedule.Items.map(
                  (
                    item: {
                      Title: string;
                      Description: string;
                    },
                    index: number
                  ) => (
                    <div
                      key={index}
                      className="flex gap-4 rounded-2xl bg-primary/5 p-5"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-sm font-bold text-white">
                        {index + 1}
                      </div>

                      <div>
                        <h3 className="mb-1 font-bold text-foreground">
                          {item.Title}
                        </h3>

                        <p className="text-sm leading-7 text-muted-foreground">
                          {item.Description}
                        </p>
                      </div>
                    </div>
                  )
                )}
              </div>
            </section>

            <section className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-primary/10 text-primary">
                <ReceiptText className="h-8 w-8" />
              </div>

              <h2 className="mb-5 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                {dict.PriceList.Title}
              </h2>

              <p className="mb-6 text-base leading-8 text-muted-foreground">
                {dict.PriceList.Description}
              </p>

              {priceListHref ? (
                <a
                  href={priceListHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#304C9C] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#263f86] hover:shadow-lg"
                >
                  {dict.PriceList.Button}
                  <ArrowDownToLine className="h-4 w-4" />
                </a>
              ) : (
                <div className="inline-flex items-center justify-center gap-2 rounded-2xl border border-dashed border-primary/25 bg-primary/5 px-6 py-3 text-sm font-bold text-primary">
                  <FileText className="h-4 w-4" />
                  {dict.PriceList.DisabledButton}
                </div>
              )}
            </section>
          </div>

          {/* <div className="mx-auto mt-8 max-w-6xl rounded-[2rem] border border-amber-200 bg-amber-50 p-6 shadow-sm md:p-8">
              <div className="mb-5 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                  <AlertTriangle className="h-6 w-6" />
                </div>
  
                <div>
                  <h2 className="mb-2 text-2xl font-bold tracking-tight text-amber-950">
                    {dict.Important.Title}
                  </h2>
  
                  <p className="text-base leading-8 text-amber-950/80">
                    {dict.Important.Description}
                  </p>
                </div>
              </div>
            </div> */}

          <div className="mx-auto mt-8 max-w-6xl rounded-[2rem] bg-[#304C9C] p-6 text-white shadow-md shadow-[#304C9C]/20 md:p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-center">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-white/15">
                <ShieldCheck className="h-8 w-8" />
              </div>

              <div>
                <h2 className="mb-2 text-2xl font-bold tracking-tight md:text-3xl">
                  {dict.Final.Title}
                </h2>

                <p className="max-w-4xl text-base leading-8 text-white/85 md:text-lg">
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
