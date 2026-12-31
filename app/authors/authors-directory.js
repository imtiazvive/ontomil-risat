"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import authors from "../../lib/authors";
import { withBasePath } from "../../lib/site";
import SiteFooter from "../SiteFooter";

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
    <Link
      className="group flex h-full flex-col items-center rounded-[18px] border border-white bg-[#e7e1d9] p-5 text-center shadow-[0_4px_18px_rgba(55,17,25,.035)] transition duration-300 hover:-translate-y-1 hover:border-[#d5c6b5] hover:shadow-[0_12px_28px_rgba(55,17,25,.09)]"
      href={`/authors/${author.slug}/`}
      aria-label={`${author.name} — বিস্তারিত দেখুন`}
    >
      <div className="mx-auto grid size-[132px] place-items-center overflow-hidden rounded-full bg-[#d8cbb9] p-[5px] shadow-[0_7px_18px_rgba(55,17,25,.12)]">
        <img
          className="size-full rounded-full border-2 border-[#fffaf0] object-cover object-top"
          src={withBasePath(author.image)}
          alt={author.name}
          style={{ objectPosition: "center 28%" }}
          loading={index < 3 ? "eager" : "lazy"}
        />
      </div>
      <h2 className="mt-4 mb-0 font-serif text-[20px] font-medium leading-[1.45] text-[#351018] transition group-hover:text-[#8f2638]">{author.name}</h2>
      {author.qualifier && <span className="mt-0.5 text-xs font-medium text-[#8f2638]">({author.qualifier})</span>}
      {author.englishName && <p className="mb-0 mt-1 text-[11px] tracking-wide text-[#766861]">{author.englishName}</p>}
    </Link>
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
    <main className="min-h-screen bg-[#f3f0e8] text-[#351018]">
      <header className="sticky top-0 z-10 border-b border-[#d7d0c7] bg-[#401018] text-[#fffaf0] backdrop-blur-xl">
        <div className="mx-auto flex min-h-[72px] max-w-[1240px] items-center justify-between gap-5 px-7 max-[640px]:px-4">
          <Link className="flex shrink-0 items-center gap-3" href="/" aria-label="অন্ত্যমিল প্রকাশনী — হোম">
            <span className="grid h-[48px] w-[58px] place-items-center overflow-hidden rounded-md bg-[#fffaf0] p-1">
              <img src={withBasePath("/ontomil-logo.svg")} alt="" className="h-full w-full object-contain" width="180" height="144" />
            </span>
            <span className="leading-tight">
              <span className="block font-serif text-[16px] font-bold text-[#fffaf0]">অন্ত্যমিল প্রকাশনী</span>
              <span className="mt-1 block text-[9px] font-semibold tracking-[.16em] text-[#d9b866]">ONTY MIL PROKASHONI</span>
            </span>
          </Link>

          <nav className="flex items-center gap-6 text-[12px] font-medium text-[#f3e7dd] max-[760px]:hidden" aria-label="প্রধান নেভিগেশন">
            <Link className="transition hover:text-[#d9b866]" href="/">হোম</Link>
            <Link className="transition hover:text-[#d9b866]" href="/#books">বইসমূহ</Link>
            <Link className="text-[#d9b866]" href="/authors/">লেখকবৃন্দ</Link>
            <Link className="transition hover:text-[#d9b866]" href="/#about">আমাদের সম্পর্কে</Link>
            <Link className="transition hover:text-[#d9b866]" href="/#visit">যোগাযোগ</Link>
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

      <section className="bg-[#f3f0e8] px-6 pb-7 pt-9 text-center max-[640px]:px-4 max-[640px]:pt-8">
        <h1 className="mb-1 font-serif text-[clamp(36px,5vw,48px)] font-medium text-[#351018]">লেখকবৃন্দ</h1>
        <p className="mb-0 text-[14px] text-[#716662]">লেখা ও ভাবনার পেছনের মানুষদের সঙ্গে পরিচিত হোন।</p>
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

      <SiteFooter />
    </main>
  );
}
