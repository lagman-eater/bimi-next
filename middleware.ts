// middleware.ts
import { NextResponse } from "next/server";

const locales = ["en", "ru", "kg"];
const defaultLocale = "en";

export function middleware(request: Request) {
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico).*)"],
};
