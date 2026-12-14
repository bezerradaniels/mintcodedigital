import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { detectLocaleFromAcceptLanguage, homePath } from "@/lib/i18n";

export default async function RootRedirectPage() {
  const hdrs = await headers();
  const locale = detectLocaleFromAcceptLanguage(hdrs.get("accept-language"));
  redirect(homePath(locale));
}
