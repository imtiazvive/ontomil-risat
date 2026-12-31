import Link from "next/link";
import { withBasePath } from "../lib/site";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#351018] text-[#f3e7dd]">
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-[1fr_.8fr_1.2fr_.9fr] items-start gap-8 px-7 py-9 max-[760px]:grid-cols-2 max-[760px]:gap-x-5 max-[760px]:gap-y-7 max-[640px]:px-4 max-[640px]:py-7">
        <div className="flex items-center gap-3 max-[760px]:col-span-2">
          <Link className="grid h-[52px] w-[65px] shrink-0 place-items-center overflow-hidden rounded-[7px] bg-[#fffaf0] p-1" href="/" aria-label="অন্ত্যমিল প্রকাশনী — হোম">
            <img className="h-full w-full object-contain" src={withBasePath("/ontomil-logo.svg")} alt="অন্ত্যমিল প্রকাশনী" width="180" height="144" />
          </Link>
          <p className="mb-0 max-w-[175px] border-l border-white/20 pl-3 text-[11px] leading-[1.7] text-[#d7c6ba]">বইয়ের পাতায় খুঁজে নিন আপনার পরের গল্প।</p>
        </div>

        <nav className="flex flex-col items-start gap-2.5 text-[12px]" aria-label="ফুটার নেভিগেশন">
          <span className="mb-1 text-[11px] font-semibold text-[#d9b866]">দ্রুত লিংক</span>
          <Link className="transition hover:text-[#d9b866]" href="/">হোম</Link>
          <Link className="transition hover:text-[#d9b866]" href="/#books">বইয়ের সংগ্রহ</Link>
          <Link className="transition hover:text-[#d9b866]" href="/authors/">লেখকবৃন্দ</Link>
        </nav>

        <div className="flex flex-col items-start gap-2 text-[11px]">
          <span className="text-[11px] font-semibold text-[#d9b866]">যোগাযোগ</span>
          <a className="break-all transition hover:text-[#d9b866]" href="mailto:ontymilprokashoni@gmail.com">ontymilprokashoni@gmail.com</a>
          <span className="text-[#d7c6ba]">চকবাজার, চট্টগ্রাম-৪২০৩</span>
          <a className="transition hover:text-[#d9b866]" href="tel:+8801537364363">01537-364363</a>
          <a className="transition hover:text-[#d9b866]" href="tel:+8801575854109">01575-854109</a>
        </div>

        <div className="flex flex-col items-start gap-2 text-[11px]">
          <span className="mb-1 text-[11px] font-semibold text-[#d9b866]">সামাজিক যোগাযোগ</span>
          <a className="transition hover:text-[#d9b866]" href="https://www.facebook.com/ontymilprokashon" target="_blank" rel="noopener noreferrer">Facebook ↗</a>
          <a className="transition hover:text-[#d9b866]" href="https://www.instagram.com/ontymil_prokashon" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
        </div>

        <div className="col-span-4 flex items-center justify-between border-t border-white/15 pt-4 text-[10px] text-[#d7c6ba] max-[760px]:col-span-2">
          <span>বইয়ের প্রতি ভালোবাসায় তৈরি। © {year}</span>
          <a className="transition hover:text-[#d9b866]" href="#">উপরে ফিরুন ↑</a>
        </div>
      </div>
    </footer>
  );
}
