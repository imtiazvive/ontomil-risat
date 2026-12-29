import AuthorsDirectory from "./authors-directory";
import { siteUrl } from "../../lib/site";

export const dynamic = "force-static";

export const metadata = {
  title: "লেখকবৃন্দ | অন্ত্যমিল প্রকাশনী",
  description: "অন্ত্যমিল প্রকাশনীর লেখক ও তাঁদের প্রকাশিত বইয়ের পরিচিতি।",
  alternates: { canonical: `${siteUrl}authors/` },
};

export default function AuthorsPage() {
  return <AuthorsDirectory />;
}
