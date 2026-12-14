import { PageShell } from "@/lib/pageShell";
import { notFoundPageContent } from "@/lib/pages";

export default function LangNotFoundPage() {
  const page = notFoundPageContent("en");
  return <PageShell lang="en" currentPath="/en" {...page} />;
}
