import AuthorsDirectory from "./authors-directory";
import { siteUrl } from "../../lib/site";

export const dynamic = "force-static";

export const metadata = {
  title: "লেখকবৃন্দ | অন্ত্যমিল প্রকাশনী",
  description: "অন্ত্যমিল প্রকাশনীর লেখকবৃন্দ ও তাঁদের সাহিত্য পরিচিতি।",
  alternates: { canonical: `${siteUrl}authors/` },
};

export default function AuthorsPage() {
  return <AuthorsDirectory />;
}
