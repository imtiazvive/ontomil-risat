import Link from "next/link";
import { notFound } from "next/navigation";
import authors from "../../../lib/authors";
import books from "../../../lib/books";
import { siteUrl, withBasePath } from "../../../lib/site";
import SiteFooter from "../../SiteFooter";

export function generateStaticParams() {
  return authors.map((author) => ({ slug: author.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const author = authors.find((item) => item.slug === slug);
  if (!author) return {};

  return {
    title: `${author.name} | অন্ত্যমিল প্রকাশনী`,
    description: author.biography[0],
    alternates: { canonical: `${siteUrl}authors/${author.slug}/` },
  };
}

export default async function AuthorDetailPage({ params }) {
  const { slug } = await params;
  const author = authors.find((item) => item.slug === slug);
  if (!author) notFound();

  const authorBooks = author.books
    .map((title) => books.find((book) => book.title === title))
    .filter(Boolean);

  return (
    <main className="min-h-screen bg-[#f3f0e8] text-[#351018]">
      <header className="border-b border-white/10 bg-[#401018] text-[#fffaf0]">
        <div className="mx-auto flex min-h-[72px] max-w-[1180px] items-center justify-between px-6 max-[640px]:px-4">
          <Link className="font-serif text-[16px] font-bold" href="/">
            অন্ত্যমিল প্রকাশনী
          </Link>
          <Link className="text-[12px] font-semibold text-[#8f2638]" href="/authors/">
            ← লেখকবৃন্দ
          </Link>
        </div>
      </header>

      <section className="mx-auto grid max-w-[1180px] grid-cols-[320px_1fr] gap-[54px] px-6 py-[72px] max-[760px]:grid-cols-1 max-[760px]:gap-8 max-[640px]:px-4 max-[640px]:py-10">
        <div>
          <div className="mx-auto grid aspect-square w-full max-w-[320px] place-items-center rounded-full border-[8px] border-[#f5f1eb] bg-[#d8cbb9] p-[7px] shadow-[0_18px_40px_rgba(55,17,25,.16)]">
            <img
              className="size-full rounded-full object-cover"
              src={withBasePath(author.image)}
              alt={author.name}
              style={{ objectPosition: "center 28%" }}
            />
          </div>
        </div>

        <article className="max-w-[720px]">
          {author.qualifier && <span className="text-[12px] font-bold text-[#8f2638]">({author.qualifier})</span>}
          <h1 className="mt-2 mb-2 font-serif text-[clamp(38px,5vw,58px)] font-semibold leading-[1.25]">
            {author.name}
          </h1>
          {author.englishName && (
            <p className="mb-7 text-[13px] tracking-[.08em] text-[#766861]">{author.englishName}</p>
          )}

          <div className="space-y-5 text-[15px] leading-[2] text-[#544943] max-[640px]:text-[14px]">
            {author.biography.map((paragraph) => (
              <p className="mb-0" key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {authorBooks.length > 0 && (
            <div className="mt-9 border-t border-[#d5ccbe] pt-7">
              <h2 className="mb-4 text-[12px] font-bold tracking-wide text-[#8f2638]">প্রকাশিত বই</h2>
              <div className="flex flex-wrap gap-3">
                {authorBooks.map((book) => (
                  <Link
                    className="group flex items-center gap-3 rounded-lg border border-[#d4cbbb] bg-[#f5f1eb] p-3 transition hover:border-[#b28a43]"
                    href={`/read/${book.id}/`}
                    key={book.id}
                  >
                    <img
                      className="h-[82px] w-[58px] rounded object-cover shadow-[2px_5px_10px_rgba(55,17,25,.16)]"
                      src={withBasePath(book.cover)}
                      alt={`${book.title} বইয়ের প্রচ্ছদ`}
                    />
                    <span className="font-serif text-[15px] font-semibold transition group-hover:text-[#8f2638]">
                      {book.title}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </section>
      <SiteFooter />
    </main>
  );
}
