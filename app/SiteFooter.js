import Link from "next/link";
import { withBasePath } from "../lib/site";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#351018] text-[#f3e7dd]">
      <div className="mx-auto grid w-full grid-cols-[1fr_.8fr_1.2fr_.9fr] items-start gap-8 px-[7.2%] py-9 max-[1000px]:gap-5 max-[1000px]:px-[5%] max-[760px]:grid-cols-2 max-[760px]:gap-x-5 max-[760px]:gap-y-7 max-[640px]:px-[6%] max-[640px]:py-7">
        <div className="flex items-center gap-3 max-[760px]:col-span-2">
          <Link className="grid h-[52px] w-[65px] shrink-0 place-items-center overflow-hidden rounded-[7px] bg-[#fffaf0] p-1" href="#top" aria-label="অন্ত্যমিল প্রকাশনী — হোম">
            <img className="h-full w-full object-contain" src={withBasePath("/ontomil-logo.svg")} alt="অন্ত্যমিল প্রকাশনী" width="180" height="144" />
          </Link>
          <p className="mb-0 max-w-[175px] border-l border-white/20 pl-3 text-[11px] leading-[1.7] text-[#d7c6ba] max-[640px]:max-w-[150px] max-[640px]:text-[10px]">বইয়ের পাতায় খুঁজে নিন আপনার পরের গল্প।</p>
        </div>

        <nav className="flex flex-col items-start gap-2.5 text-sm font-normal max-[760px]:col-start-1 max-[760px]:row-start-2" aria-label="ফুটার নেভিগেশন">
          <span className="mb-1 text-[11px] font-semibold text-[#d9b866]">দ্রুত লিংক</span>
          <Link className="transition hover:text-[#cda653]" href="/#top">হোম</Link>
          <Link className="transition hover:text-[#cda653]" href="/#books">বইয়ের সংগ্রহ</Link>
          <Link className="transition hover:text-[#cda653]" href="/authors/">লেখকবৃন্দ</Link>
          <Link className="transition hover:text-[#cda653]" href="/#about">আমাদের সম্পর্কে</Link>
          <Link className="transition hover:text-[#cda653]" href="/#visit">যোগাযোগ</Link>
        </nav>

        <div className="flex flex-col items-start gap-2 text-[11px] max-[760px]:col-start-2 max-[760px]:row-start-2">
          <span className="text-[11px] font-semibold text-[#d9b866]">যোগাযোগ</span>
          <a className="inline-flex items-center break-all text-[11px] transition hover:text-[#d9b866] max-[640px]:text-[9px]" href="mailto:ontymilprokashoni@gmail.com">ontymilprokashoni@gmail.com</a>
          <span className="mt-1 text-[11px] leading-5 text-[#d7c6ba]">ঠিকানা: চকবাজার, চট্টগ্রাম-৪২০৩</span>
          <a className="transition hover:text-[#d9b866]" href="tel:+8801537364363">01537-364363</a>
          <a className="transition hover:text-[#d9b866]" href="tel:+8801575854109">01575-854109</a>
          <a className="transition hover:text-[#d9b866]" href="tel:+8801863489113">018634-89113</a>
        </div>

        <div className="flex flex-col items-start gap-2 text-[11px] max-[760px]:col-start-1 max-[760px]:row-start-3">
          <span className="mb-1 text-[11px] font-semibold text-[#d9b866]">সামাজিক যোগাযোগ</span>
          <a className="transition hover:text-[#d9b866]" href="https://www.facebook.com/ontymilprokashon" target="_blank" rel="noopener noreferrer">Facebook ↗</a>
          <a className="transition hover:text-[#d9b866]" href="https://www.instagram.com/ontymil_prokashon" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
          <span className="mt-3 text-[10px] text-[#d7c6ba]">Developed with care by</span>
          <a className="group flex min-h-12 min-w-[158px] items-center justify-between gap-2 rounded-lg border border-white/15 bg-[#fffdf8] px-3 py-1.5 text-[#77766d]" href="https://codervive.com" target="_blank" rel="noopener noreferrer">
            <img className="h-9 w-[116px] object-contain" src={withBasePath("/codervive-logo.svg")} alt="CoderVive" width="116" height="36" />
            <span className="text-sm text-[#8d7a73]" aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="col-span-4 flex items-center justify-between border-t border-white/15 pt-4 text-[10px] text-[#d7c6ba] max-[760px]:col-span-2">
          <span>বইয়ের প্রতি ভালোবাসায় তৈরি। © {year}</span>
          <Link className="transition hover:text-[#d9b866]" href="#top">উপরে ফিরুন ↑</Link>
        </div>
      </div>
    </footer>
  );
}
