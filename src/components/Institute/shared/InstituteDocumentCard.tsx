import Link from "next/link";
import { ArrowDownToLine, ExternalLink, FileText, Lock } from "lucide-react";

type InstituteDocumentCardProps = {
  title: string;
  description?: string;
  href?: string;
  buttonLabel: string;
  unavailableLabel: string;
  icon?: React.ReactNode;
};

export default function InstituteDocumentCard({
  title,
  description,
  href,
  buttonLabel,
  unavailableLabel,
  icon,
}: InstituteDocumentCardProps) {
  const content = (
    <>
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
          {icon || <FileText className="h-7 w-7" />}
        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#304C9C] text-white shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5">
          {href ? (
            <ArrowDownToLine className="h-5 w-5" />
          ) : (
            <Lock className="h-5 w-5" />
          )}
        </div>
      </div>

      <h3 className="mb-3 text-xl font-bold tracking-tight text-foreground group-hover:text-primary">
        {title}
      </h3>

      {description && (
        <p className="mb-6 text-sm leading-7 text-muted-foreground">
          {description}
        </p>
      )}

      <div className="inline-flex items-center gap-2 rounded-2xl bg-[#304C9C] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 group-hover:bg-[#263f86]">
        {href ? buttonLabel : unavailableLabel}
        {href && <ExternalLink className="h-4 w-4" />}
      </div>
    </>
  );

  if (!href) {
    return (
      <div className="group block h-full w-full rounded-[2rem] border border-dashed border-border bg-muted/30 p-6 opacity-80 shadow-sm">
        {content}
      </div>
    );
  }

  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block h-full w-full rounded-[2rem] border border-border bg-background p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5 hover:shadow-md"
    >
      {content}
    </Link>
  );
}
