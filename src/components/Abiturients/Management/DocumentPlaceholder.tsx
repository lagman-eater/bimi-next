import { FileClock } from "lucide-react";

export default function DocumentPlaceholder({
  label,
  status,
}: {
  label: string;
  status: string;
}) {
  return (
    <div className="flex min-h-[130px] items-start gap-4 rounded-2xl border border-[#DDE6F3] bg-white p-5 shadow-sm">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF0FA] text-[#304C9C]">
        <FileClock aria-hidden="true" className="h-6 w-6" />
      </span>
      <div className="min-w-0">
        <h3 className="text-base font-bold leading-6 text-[#0F2149]">{label}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-500">{status}</p>
      </div>
    </div>
  );
}
