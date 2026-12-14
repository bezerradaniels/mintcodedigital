import { NextResponse, type NextRequest } from "next/server";
import {
  detectLocaleFromAcceptLanguage,
  homePath,
  isLocale,
} from "@/lib/i18n";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/") {
    const cookieLocale = request.cookies.get("NEXT_LOCALE")?.value;
    const targetLocale = isLocale(cookieLocale)
      ? cookieLocale
      : detectLocaleFromAcceptLanguage(request.headers.get("accept-language"));

    const url = request.nextUrl.clone();
    url.pathname = homePath(targetLocale);
    const response = NextResponse.redirect(url, 307);
    response.headers.set("Vary", "Accept-Language");
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/"],
};
