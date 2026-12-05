import type { ReactNode } from "react";

export default function AbiturientsLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-[#F5F7FC]">{children}</div>;
}
