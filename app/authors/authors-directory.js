"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import authors from "../../lib/authors";
import books from "../../lib/books";
import { withBasePath } from "../../lib/site";

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/ontymilprokashon",
    icon: <path d="M13.3 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2V10H7.3v3h2.7v8h3.3Z" />,
  },
  {
    name: "Email",
    href: "mailto:ontymilprokashoni@gmail.com",
    icon: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/ontymil_prokashon?evlk=MXVham4xMXdscm1paA==",
    icon: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
  },
];

function SocialLinks({ authorName }) {
  return (
    <nav className="mt-4 flex gap-2" aria-label={`${authorName} — প্রকাশনীর যোগাযোগ`}>
      {socialLinks.map((social) => (
        <a
          className="grid size-8 place-items-center rounded-full border border-[#e6ded3] bg-white text-[#4c3431] transition hover:-translate-y-0.5 hover:border-[#8f2638] hover:bg-[#45121b] hover:text-white"
          href={social.href}
          key={social.name}
          aria-label={`প্রকাশনীর ${social.name}`}
          title={social.name}
          {...(social.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill={social.name === "Facebook" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {social.icon}
          </svg>
        </a>
      ))}
    </nav>
  );
}

function FeaturedBook({ book }) {
  const catalogBook = books.find((item) => item.id === book.id);

  if (!catalogBook) return null;

  return (
    <Link
      className="group mt-3 flex w-fit items-center gap-2.5 rounded-lg border border-[#eee5d8] bg-[#fffdf8] p-2 transition hover:border-[#d9b866]"
      href={`/read/${catalogBook.id}/`}
    >
      <img
        className="h-[66px] w-[46px] rounded object-cover shadow-[2px_4px_8px_rgba(55,17,25,.16)]"
        src={withBasePath(catalogBook.cover)}
        alt={`${book.title} বইয়ের প্রচ্ছদ`}
        loading="lazy"
      />
      <span className="text-xs font-semibold text-[#45121b] transition group-hover:text-[#8f2638]">
        {book.title}
        <span className="mt-1 block text-[10px] font-medium text-[#95837b]">বইয়ের বিস্তারিত ↗</span>
      </span>
    </Link>
  );
}

function AuthorSearch({ query, onQueryChange, label = "লেখক বা বই খুঁজুন" }) {
  return (
    <label className="flex h-11 w-full items-center gap-2 rounded-full border border-[#d2c9bf] bg-[#f5f1eb] px-4 text-[#82766d] shadow-sm">
      <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" />
      </svg>
      <input
        className="w-full border-0 bg-transparent text-[12px] text-[#351018] outline-none placeholder:text-[#92867e]"
        type="search"
        placeholder="লেখক বা বই খুঁজুন..."
        aria-label={label}
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
      />
    </label>
  );
}

function AuthorCard({ author, index }) {
  return (
    <article className="flex h-full flex-col rounded-[18px] border border-white bg-[#e7e1d9] p-5 shadow-[0_4px_18px_rgba(55,17,25,.035)] transition duration-300 hover:-translate-y-1 hover:border-[#d5c6b5] hover:shadow-[0_12px_28px_rgba(55,17,25,.09)]">
      <img
        className="size-[82px] rounded-[12px] border border-white/70 object-cover object-top shadow-sm"
        src={withBasePath(author.image)}
        alt={author.name}
        loading={index < 3 ? "eager" : "lazy"}
      />
      <h2 className="mt-3 mb-0 font-serif text-[20px] font-medium leading-[1.45] text-[#351018]">{author.name}</h2>
      {author.qualifier && <span className="mt-0.5 text-xs font-medium text-[#8f2638]">({author.qualifier})</span>}
      {author.englishName && <p className="mb-0 mt-1 text-[11px] tracking-wide text-[#766861]">{author.englishName}</p>}

      <p className="mb-0 mt-2 text-[12px] leading-[1.65] text-[#4f4742] line-clamp-4">
        {author.biography[0]}
      </p>
      {author.biography.length > 1 && (
        <details className="mt-2 text-[12px] leading-[1.7] text-[#4f4742]">
          <summary className="w-fit cursor-pointer font-semibold text-[#8f2638] marker:text-[#8f2638]">সম্পূর্ণ পরিচিতি</summary>
          <div className="mt-2 space-y-2">
            {author.biography.slice(1).map((paragraph) => <p className="mb-0" key={paragraph}>{paragraph}</p>)}
          </div>
        </details>
      )}

      <div className="mt-3">
        <h3 className="mb-1.5 text-[10px] font-bold tracking-wide text-[#8f2638]">প্রকাশিত বই</h3>
        <div className="flex flex-wrap gap-1.5">
          {author.books.map((title) => (
            <span className="rounded-full border border-[#d9cfc2] bg-[#f7f3ed] px-2.5 py-1 text-[10px] font-medium text-[#5b4140]" key={title}>
              {title}
            </span>
          ))}
        </div>
        {author.featuredBook && <FeaturedBook book={author.featuredBook} />}
      </div>

      <div className="mt-auto pt-3">
        <SocialLinks authorName={author.name} />
      </div>
    </article>
  );
}

export default function AuthorsDirectory() {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function closeOnEscape(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const visibleAuthors = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    if (!normalizedQuery) return authors;
    return authors.filter((author) =>
      [author.name, author.englishName, author.biography.join(" "), author.books.join(" ")]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase()
        .includes(normalizedQuery),
    );
  }, [query]);

  return (
    <main className="min-h-screen bg-[#e2ddd5] text-[#351018]">
      <header className="sticky top-0 z-10 border-b border-[#d7d0c7] bg-[#e2ddd5]/95 backdrop-blur-xl">
        <div className="mx-auto flex min-h-[72px] max-w-[1240px] items-center justify-between gap-5 px-7 max-[640px]:px-4">
          <Link className="flex shrink-0 items-center gap-3" href="/" aria-label="অন্ত্যমিল প্রকাশনী — হোম">
            <span className="grid h-[48px] w-[58px] place-items-center overflow-hidden rounded-md bg-[#fffaf0] p-1">
              <img src={withBasePath("/ontomil-logo.svg")} alt="" className="h-full w-full object-contain" width="180" height="144" />
            </span>
            <span className="leading-tight">
              <span className="block font-serif text-[16px] font-bold text-[#351018]">অন্ত্যমিল প্রকাশনী</span>
              <span className="mt-1 block text-[9px] font-semibold tracking-[.16em] text-[#a27a36]">ONTY MIL PROKASHONI</span>
            </span>
          </Link>

          <nav className="flex items-center gap-6 text-[12px] font-medium text-[#473c37] max-[760px]:hidden" aria-label="প্রধান নেভিগেশন">
            <Link className="transition hover:text-[#8f2638]" href="/">হোম</Link>
            <Link className="transition hover:text-[#8f2638]" href="/#books">বইসমূহ</Link>
            <Link className="text-[#8f2638]" href="/authors/">লেখকবৃন্দ</Link>
            <Link className="transition hover:text-[#8f2638]" href="/#about">আমাদের সম্পর্কে</Link>
            <Link className="transition hover:text-[#8f2638]" href="/#visit">যোগাযোগ</Link>
          </nav>

          <button
            className="grid size-10 shrink-0 place-items-center rounded-lg border border-[#cfc5b9] text-[#45121b] min-[761px]:hidden"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-author-menu"
            aria-label={menuOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
        {menuOpen && (
          <div
            className="fixed inset-0 z-30 bg-[rgba(21,12,10,.5)] min-[761px]:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="মোবাইল নেভিগেশন"
            onClick={(event) => {
              if (event.target === event.currentTarget) setMenuOpen(false);
            }}
          >
            <aside id="mobile-author-menu" className="animate-drawer-in absolute top-0 right-0 flex h-full w-[min(88vw,360px)] flex-col overflow-y-auto border-l border-[#d7d0c7] bg-[#f5f1eb] px-5 py-5 shadow-2xl">
              <div className="mb-5 flex items-center justify-between border-b border-[#ded6cc] pb-4">
                <span className="font-serif text-lg font-semibold text-[#351018]">মেনু</span>
                <button
                  className="grid size-9 place-items-center rounded-full border border-[#d2c9bf] text-[#45121b]"
                  type="button"
                  aria-label="মেনু বন্ধ করুন"
                  onClick={() => setMenuOpen(false)}
                >
                  <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                    <path d="m6 6 12 12M18 6 6 18" />
                  </svg>
                </button>
              </div>
              <AuthorSearch query={query} onQueryChange={setQuery} label="মেনুতে লেখক বা বই খুঁজুন" />
              <nav className="mt-5 flex flex-col gap-1 text-sm" aria-label="মোবাইল নেভিগেশন">
                <Link className="rounded-lg px-3 py-3 hover:bg-white/70" href="/" onClick={() => setMenuOpen(false)}>হোম</Link>
                <Link className="rounded-lg px-3 py-3 hover:bg-white/70" href="/#books" onClick={() => setMenuOpen(false)}>বইসমূহ</Link>
                <Link className="rounded-lg px-3 py-3 font-semibold text-[#8f2638] hover:bg-white/70" href="/authors/" onClick={() => setMenuOpen(false)}>লেখকবৃন্দ</Link>
                <Link className="rounded-lg px-3 py-3 hover:bg-white/70" href="/#about" onClick={() => setMenuOpen(false)}>আমাদের সম্পর্কে</Link>
                <Link className="rounded-lg px-3 py-3 hover:bg-white/70" href="/#visit" onClick={() => setMenuOpen(false)}>যোগাযোগ</Link>
              </nav>
            </aside>
          </div>
        )}
      </header>

      <section className="bg-[#e2ddd5] px-6 pb-7 pt-9 text-center max-[640px]:px-4 max-[640px]:pt-8">
        <h1 className="mb-1 font-serif text-[clamp(36px,5vw,48px)] font-medium text-[#251615]">লেখকবৃন্দ</h1>
        <p className="mb-0 text-[14px] text-[#3f3531]">লেখা ও ভাবনার পেছনের মানুষদের সঙ্গে পরিচিত হোন।</p>
      </section>

      <section className="mx-auto max-w-[1240px] px-7 pb-12 max-[640px]:px-4" aria-label="লেখকদের পরিচিতি">
        <div className="mx-auto mb-6 max-w-[390px] max-[600px]:max-w-none">
          <AuthorSearch query={query} onQueryChange={setQuery} />
        </div>

        {visibleAuthors.length > 0 ? (
          <div className="grid grid-cols-3 items-stretch gap-4 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
            {visibleAuthors.map((author) => (
              <AuthorCard author={author} index={authors.indexOf(author)} key={author.name} />
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-[#d7d0c7] bg-[#f5f1eb] px-4 py-10 text-center text-sm text-[#766861]">
            এই নামে কোনো লেখক বা বই পাওয়া যায়নি।
          </p>
        )}
      </section>

      <footer className="border-t border-[#d7d0c7] bg-[#d9d3ca] px-6 py-6 text-center text-xs text-[#766861]">
        <Link className="font-semibold text-[#45121b] transition hover:text-[#8f2638]" href="/">অন্ত্যমিল প্রকাশনী</Link>
        <span className="px-2">·</span>
        <a className="transition hover:text-[#8f2638]" href="mailto:ontymilprokashoni@gmail.com">ইমেইল</a>
      </footer>
    </main>
  );
}
