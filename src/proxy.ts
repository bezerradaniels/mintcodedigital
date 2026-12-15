import { NextResponse, type NextRequest } from "next/server";
import {
  detectLocaleFromAcceptLanguage,
  homePath,
  isLocale,
} from "@/lib/i18n";

/** True when the client names text/markdown and doesn't rank text/html above it. */
function prefersMarkdown(accept: string | null): boolean {
  if (!accept) return false;
  let markdown = 0;
  let html = 0;
  for (const part of accept.toLowerCase().split(",")) {
    const [type, ...params] = part.split(";").map((s) => s.trim());
    const qParam = params.find((p) => p.startsWith("q="));
    const q = qParam ? Number.parseFloat(qParam.slice(2)) || 0 : 1;
    if (type === "text/markdown") markdown = Math.max(markdown, q);
    if (type === "text/html") html = Math.max(html, q);
  }
  return markdown > 0 && markdown >= html;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const markdown = prefersMarkdown(request.headers.get("accept"));

  if (pathname === "/") {
    const cookieLocale = request.cookies.get("NEXT_LOCALE")?.value;
    const targetLocale = isLocale(cookieLocale)
      ? cookieLocale
      : detectLocaleFromAcceptLanguage(request.headers.get("accept-language"));

    const url = request.nextUrl.clone();
    let response: NextResponse;
    if (markdown) {
      url.pathname = `/md/${targetLocale}`;
      response = NextResponse.rewrite(url);
    } else {
      url.pathname = homePath(targetLocale);
      response = NextResponse.redirect(url, 307);
    }
    response.headers.set("Vary", "Accept, Accept-Language");
    return response;
  }

  const lang = pathname.slice(1);
  if (isLocale(lang)) {
    let response: NextResponse;
    if (markdown) {
      const url = request.nextUrl.clone();
      url.pathname = `/md/${lang}`;
      response = NextResponse.rewrite(url);
    } else {
      response = NextResponse.next();
    }
    response.headers.append("Vary", "Accept");
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/en", "/pt", "/es"],
};
