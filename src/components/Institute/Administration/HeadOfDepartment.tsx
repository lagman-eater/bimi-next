// src/components/Institute/Administration/HeadOfDepartment.tsx

import type { ReactNode } from "react";
import {
  BookOpenCheck,
  ClipboardList,
  FileText,
  GraduationCap,
  Users,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type DepartmentStaffMember = {
  name: string;
  role: string;
  gender?: "male" | "female";
  img?: string;
};

type DocumentCard = {
  title: string;
  description: string;
};

const teacherImagesByName: Record<string, string> = {
  "Абдыкадырова Асель Абдымаликовна":
    "/images/institute/administration/teachers/Абдыкадырова Асель Абдымаликовна.webp",
  "Абдылдаев Руслан Алыбекович":
    "/images/institute/administration/teachers/Абдылдаев Руслан Алыбекович.webp",
  "Амира кызы Мээрим":
    "/images/institute/administration/teachers/Амира кызы Мээрим.webp",
  "Даутов Курванжан Акрамджанович":
    "/images/institute/administration/teachers/Даутов Курванжан Акрамджанович.webp",
  "Жапаралиева Арууке Жапаралиевна":
    "/images/institute/administration/teachers/Жапаралиева Арууке Жапаралиевна.webp",
  "Максутали уулу Айбек":
    "/images/institute/administration/teachers/Максутали уулу Айбек.webp",
  "Муратбекова Бегимай Муратбековна":
    "/images/institute/administration/teachers/Муратбекова Бегимай Муратбековна.webp",
  "Сманалиева Айдэ Маратовна":
    "/images/institute/administration/teachers/Сманалиева Айдэ Маратовна.webp",
  "Ураимова Эльнура Бакытбековна":
    "/images/institute/administration/teachers/Ураимова Эльнура Бакытбековна.webp",
  "Юн Екатерина Александровна":
    "/images/institute/administration/teachers/Юн Екатерина Александровна.webp",
  "Тагаева Диана Байышовна":
    "/images/institute/administration/teachers/Тагаева Диана Байышовна.jpeg",
};

function getStaffImage(member: DepartmentStaffMember) {
  const imageByName = teacherImagesByName[member.name];

  if (member.img) {
    return encodeURI(member.img);
  }

  if (imageByName) {
    return encodeURI(imageByName);
  }

  return member.gender === "male"
    ? "/images/anonPicMan.png"
    : "/images/anonPicFem.png";
}

function DepartmentCard({
  title,
  description,
  icon,
  href,
}: {
  title: string;
  description: string;
  icon: ReactNode;
  href: string;
}) {
  return (
    <a
      href={href}
      className="group rounded-[2rem] border border-border bg-background p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5 hover:shadow-md"
    >
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
        {icon}
      </div>

      <h3 className="mb-3 text-xl font-bold tracking-tight text-foreground group-hover:text-primary">
        {title}
      </h3>

      <p className="text-sm leading-7 text-muted-foreground">{description}</p>
    </a>
  );
}

function PlaceholderDocumentCard({
  title,
  description,
  unavailable,
}: DocumentCard & { unavailable: string }) {
  return (
    <div className="rounded-[2rem] border border-dashed border-border bg-muted/30 p-6 opacity-85 shadow-sm">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <FileText className="h-7 w-7" />
      </div>

      <h3 className="mb-3 text-xl font-bold tracking-tight text-foreground">
        {title}
      </h3>

      <p className="mb-6 text-sm leading-7 text-muted-foreground">
        {description}
      </p>

      <div className="inline-flex items-center rounded-2xl bg-muted px-5 py-3 text-sm font-bold text-muted-foreground">
        {unavailable}
      </div>
    </div>
  );
}

function StaffCard({ member }: { member: DepartmentStaffMember }) {
  const image = getStaffImage(member);

  return (
    <article className="group rounded-[2rem] border border-border bg-background p-5 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5 hover:shadow-md">
      <div className="mx-auto mb-5 h-[260px] w-full overflow-hidden rounded-2xl bg-primary/5">
        <img
          src={image}
          alt={member.name}
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <h3 className="mb-2 text-lg font-bold leading-6 text-foreground group-hover:text-primary">
        {member.name}
      </h3>

      <p className="text-sm leading-6 text-muted-foreground">{member.role}</p>
    </article>
  );
}

export default function HeadOfDepartment({
  messages,
}: {
  messages: any;
  lang: Lang;
}) {
  const dict = messages.Institute.Org.Department;

  const staffMembers: DepartmentStaffMember[] = dict.Staff.Items;

  return (
    <section className="pb-16">
      <div className="mb-8 rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-primary/10 text-primary">
          <GraduationCap className="h-8 w-8" />
        </div>

        <h2 className="mb-4 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          {dict.Hero.Title}
        </h2>

        <p className="max-w-4xl text-base leading-8 text-muted-foreground md:text-lg">
          {dict.Hero.Description}
        </p>
      </div>

      <div className="mb-10 grid gap-5 md:grid-cols-2">
        <DepartmentCard
          href="#department-staff"
          title={dict.Navigation.Staff.Title}
          description={dict.Navigation.Staff.Description}
          icon={<Users className="h-7 w-7" />}
        />

        <DepartmentCard
          href="#department-plans-reports"
          title={dict.Navigation.PlansReports.Title}
          description={dict.Navigation.PlansReports.Description}
          icon={<ClipboardList className="h-7 w-7" />}
        />
      </div>

      <section id="department-staff" className="mb-12 scroll-mt-32">
        <div className="mb-6">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
            {dict.Staff.Eyebrow}
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            {dict.Staff.Title}
          </h2>

          <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground md:text-base">
            {dict.Staff.Description}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {staffMembers.map((member, index) => (
            <StaffCard key={`${member.name}-${index}`} member={member} />
          ))}
        </div>
      </section>

      <section id="department-plans-reports" className="scroll-mt-32">
        <div className="mb-6">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
            {dict.PlansReports.Eyebrow}
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            {dict.PlansReports.Title}
          </h2>

          <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground md:text-base">
            {dict.PlansReports.Description}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <ClipboardList className="h-7 w-7" />
            </div>

            <h3 className="mb-5 text-2xl font-bold tracking-tight text-foreground">
              {dict.PlansReports.Plans.Title}
            </h3>

            <div className="grid gap-4">
              {dict.PlansReports.Plans.Items.map(
                (item: DocumentCard, index: number) => (
                  <PlaceholderDocumentCard
                    key={index}
                    title={item.title}
                    description={item.description}
                    unavailable={dict.Unavailable}
                  />
                )
              )}
            </div>
          </div>

          <div className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <BookOpenCheck className="h-7 w-7" />
            </div>

            <h3 className="mb-5 text-2xl font-bold tracking-tight text-foreground">
              {dict.PlansReports.Reports.Title}
            </h3>

            <div className="grid gap-4">
              {dict.PlansReports.Reports.Items.map(
                (item: DocumentCard, index: number) => (
                  <PlaceholderDocumentCard
                    key={index}
                    title={item.title}
                    description={item.description}
                    unavailable={dict.Unavailable}
                  />
                )
              )}
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
