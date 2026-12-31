"use client";

import Link from "next/link";
import { useState } from "react";
import { withBasePath } from "../lib/site";

export default function SiteHeader({ search = false }) {
  const [query, setQuery] = useState("");

  function submitSearch(event) {
    event.preventDefault();
    const value = query.trim();
    window.location.href = value ? `/?q=${encodeURIComponent(value)}#books` : "/#books";
  }

  return (
    <header id="top" className="sticky top-0 z-20 flex h-[78px] items-center justify-between border-b border-white/10 bg-[#401018]/95 px-[7.2%] text-[#fffaf0] backdrop-blur-xl max-[1000px]:px-[5%] max-[640px]:h-[68px] max-[640px]:px-[4%]">
      <Link className="group inline-flex shrink-0 items-center gap-3" href="#top" aria-label="অন্ত্যমিল প্রকাশনী — হোম">
        <span className="grid h-[56px] w-[70px] place-items-center overflow-hidden rounded-[8px] bg-[#fffaf0] p-1 shadow-[0_3px_9px_rgba(55,17,25,.2)] transition group-hover:-translate-y-0.5 max-[640px]:h-[48px] max-[640px]:w-[60px]">
          <img className="h-full w-full object-contain" src={withBasePath("/ontomil-logo.svg")} alt="অন্ত্যমিল প্রকাশনী" width="180" height="144" />
        </span>
        <span className="leading-tight">
          <span className="block font-serif text-[15px] font-semibold max-[640px]:text-[13px]">অন্ত্যমিল প্রকাশনী</span>
          <span className="mt-1 block text-[8px] font-semibold tracking-[.15em] text-[#d9b866] max-[640px]:text-[7px]">ONTYMIL PROKASHONI</span>
        </span>
      </Link>

      <nav className="flex gap-[27px] text-[13px] font-medium text-[#f3e7dd] max-[1050px]:gap-4 max-[760px]:hidden" aria-label="প্রধান নেভিগেশন">
        <Link className="transition-colors hover:text-[#d9b866]" href="/#top">হোম</Link>
        <Link className="transition-colors hover:text-[#d9b866]" href="/#books">বইসমূহ</Link>
        <Link className="transition-colors hover:text-[#d9b866]" href="/authors/">লেখকবৃন্দ</Link>
        <Link className="transition-colors hover:text-[#d9b866]" href="/#about">আমাদের সম্পর্কে</Link>
        <Link className="transition-colors hover:text-[#d9b866]" href="/#visit">যোগাযোগ</Link>
      </nav>

      <div className="flex shrink-0 items-center gap-3 max-[640px]:gap-2">
        {search && (
          <form
            className="flex h-[38px] w-[202px] items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 text-[#d9c9bd] max-[900px]:w-[165px] max-[760px]:hidden"
            onSubmit={submitSearch}
            role="search"
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.7" />
              <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
            <input
              className="w-full min-w-0 border-0 bg-transparent p-0 text-[11px] text-white outline-none placeholder:text-[#d0bfb4]"
              type="search"
              placeholder="বই বা লেখক খুঁজুন..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="বই বা লেখক খুঁজুন"
            />
          </form>
        )}
        <Link
          className="relative inline-flex h-[40px] items-center gap-2 rounded-full bg-[#cda653] px-4 text-[13px] font-semibold text-[#351018] transition hover:bg-[#dfbd72] max-[640px]:size-[38px] max-[640px]:justify-center max-[640px]:p-0"
          href="/#books"
          aria-label="বইয়ের সংগ্রহ"
        >
          <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none">
            <path d="M5 8h14l1 13H4L5 8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M9 9V6a3 3 0 0 1 6 0v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <span className="max-[640px]:hidden">কার্ট</span>
          <span className="absolute -top-1 -right-1 grid size-[18px] place-items-center rounded-full bg-[#fffaf0] text-[9px] font-bold text-[#45121b]">০</span>
        </Link>
      </div>
    </header>
  );
}
