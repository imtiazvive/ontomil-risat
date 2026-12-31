"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { getBookUrl, getWhatsAppUrl } from "../lib/whatsapp";
import { withBasePath } from "../lib/site";
import books from "../lib/books";
import authors from "../lib/authors";

const categories = [
  "সব বই",
  "উপন্যাস",
  "বাংলা সাহিত্য",
  "শিশু-কিশোর",
  "মন ও জীবন",
  "মুক্তিযুদ্ধ",
];

const publishingEmail = "ontymilprokashoni@gmail.com";

function formatPrice(price) {
  return `৳${price.toLocaleString("bn-BD")}`;
}

function getDiscountPercent(price, oldPrice) {
  return Math.round(((oldPrice - price) / oldPrice) * 100).toLocaleString("bn-BD");
}

function formatNumber(number) {
  return number.toLocaleString("bn-BD");
}

function WhatsAppIcon({ size = 18 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M20.52 3.48A11.83 11.83 0 0 0 12.1 0C5.55 0 .22 5.32.22 11.87c0 2.09.55 4.13 1.59 5.93L.12 24l6.36-1.67a11.9 11.9 0 0 0 5.61 1.43h.01c6.54 0 11.87-5.33 11.87-11.88 0-3.17-1.23-6.15-3.45-8.4ZM12.1 21.75a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.77.99 1.01-3.67-.24-.38a9.87 9.87 0 0 1-1.52-5.23c0-5.46 4.45-9.9 9.92-9.9a9.83 9.83 0 0 1 7.01 2.9 9.83 9.83 0 0 1 2.9 7.01c0 5.47-4.45 9.92-9.91 9.92Zm5.44-7.42c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.81-1.51-1.81-1.69-2.11-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.62-.93-2.22-.24-.58-.49-.5-.68-.51l-.58-.01c-.2 0-.53.07-.81.38s-1.06 1.04-1.06 2.52 1.08 2.92 1.23 3.12c.15.2 2.12 3.24 5.13 4.54.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.7" />
      <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none">
      <path d="M5 8h14l1 13H4L5 8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9 9V6a3 3 0 0 1 6 0v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function EmailIcon({ size = 16 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BookSymbol() {
  return (
    <svg className="block size-[1em]" aria-hidden="true" viewBox="0 0 32 32" fill="none">
      <path d="M16 8.5c-3.1-2.2-7.3-2.7-12-1.6v17c4.7-1.1 8.9-.6 12 1.6m0-17c3.1-2.2 7.3-2.7 12-1.6v17c-4.7-1.1-8.9-.6-12 1.6m0-17v17" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 11.5c1.8-.2 3.4.1 4.8.8m-4.8 3c1.8-.2 3.4.1 4.8.8m10.4-4.6c-1.8-.2-3.4.1-4.8.8m4.8 3c-1.8-.2-3.4.1-4.8.8" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
    </svg>
  );
}

function BookCover({ book }) {
  return (
    <div className="relative aspect-[.7] w-full overflow-hidden shadow-[5px_7px_12px_rgba(35,42,33,.19)] transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[8px_13px_18px_rgba(35,42,33,.2)]">
      <img className="h-full w-full object-contain" src={withBasePath(book.cover)} alt={`${book.title} বইয়ের প্রচ্ছদ`} />
    </div>
  );
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("সব বই");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initialSearch = params.get("q");
    if (initialSearch) setSearch(initialSearch);
  }, []);

  const visibleBooks = useMemo(() => {
    const query = search.trim().toLowerCase();
    return books.filter((book) => {
      const matchesCategory =
        activeCategory === "সব বই" || book.category === activeCategory;
      const matchesSearch =
        !query ||
        `${book.title} ${book.author} ${book.category}`.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const cartItems = books.filter((book) => cart[book.id]);
  const cartCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const cartTotal = cartItems.reduce(
    (sum, book) => sum + book.price * cart[book.id],
    0,
  );

  function orderOnWhatsApp(message) {
    const url = getWhatsAppUrl(message);
    if (!url) {
      window.alert(
        "হোয়াটসঅ্যাপ নম্বরটি সঠিকভাবে সেট করা নেই। অনুগ্রহ করে বিক্রেতার সঙ্গে যোগাযোগ করুন।",
      );
      return;
    }

    window.open(url, "_blank", "noopener,noreferrer");
  }

  function orderBook(book) {
    orderOnWhatsApp(
      `আসসালামু আলাইকুম অন্ত্যমিল প্রকাশনী,\n\nআমি এই বইটি অর্ডার করতে চাই:\n${book.title} — ${book.author}\nদাম: ${formatPrice(book.price)}\nবইটির পেজ: ${getBookUrl(book.id)}\n\nবইটির প্রাপ্যতা ও ডেলিভারির তথ্য জানাবেন।`,
    );
  }

  function orderCart() {
    if (!cartItems.length) return;
    const lines = cartItems.map(
      (book) =>
        `• ${book.title} × ${formatNumber(cart[book.id])} — ${formatPrice(book.price * cart[book.id])}\n  বইটির পেজ: ${getBookUrl(book.id)}`,
    );
    orderOnWhatsApp(
      `আসসালামু আলাইকুম অন্ত্যমিল প্রকাশনী,\n\nআমি নিচের বইগুলো অর্ডার করতে চাই:\n\n${lines.join("\n")}\n\nসর্বমোট: ${formatPrice(cartTotal)}\n\nবইগুলোর প্রাপ্যতা ও ডেলিভারির তথ্য জানাবেন।`,
    );
  }

  function submitPublishingProposal(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const authorName = formData.get("authorName");
    const email = formData.get("email");
    const category = formData.get("category");
    const summary = formData.get("summary");
    const subject = `পাণ্ডুলিপি প্রকাশের প্রস্তাব — ${authorName}`;
    const body = [
      "আসসালামু আলাইকুম অন্ত্যমিল প্রকাশনী,",
      "",
      "আমি লেখক হিসেবে বই প্রকাশের প্রস্তাব পাঠাচ্ছি।",
      "",
      `লেখকের নাম: ${authorName}`,
      `ইমেইল: ${email}`,
      `বইয়ের ধরন: ${category}`,
      `পাণ্ডুলিপির সংক্ষিপ্ত বিবরণ: ${summary}`,
      "",
      "পাণ্ডুলিপির ফাইলটি এই ইমেইলে সংযুক্ত করে পাঠাব।",
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${publishingEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function changeQuantity(bookId, change) {
    setCart((current) => {
      const quantity = (current[bookId] || 0) + change;
      if (quantity <= 0) {
        const next = { ...current };
        delete next[bookId];
        return next;
      }
      return { ...current, [bookId]: quantity };
    });
  }

  return (
    <main className="min-h-screen">
      <header id="top" className="sticky top-0 z-10 flex h-[78px] items-center justify-between border-b border-white/10 bg-[#401018]/95 px-[7.2%] text-[#fffaf0] backdrop-blur-xl max-[1000px]:px-[5%] max-[640px]:h-[68px] max-[640px]:px-[4%]">
        <a className="group inline-flex shrink-0 items-center gap-3" href="#top" aria-label="অন্ত্যমিল প্রকাশনী — হোম">
          <span className="grid h-[56px] w-[70px] place-items-center overflow-hidden rounded-[8px] bg-[#fffaf0] p-1 shadow-[0_3px_9px_rgba(55,17,25,.2)] transition group-hover:-translate-y-0.5 max-[640px]:h-[48px] max-[640px]:w-[60px]">
            <img className="h-full w-full object-contain" src={withBasePath("/ontomil-logo.svg")} alt="অন্ত্যমিল প্রকাশনী" width="180" height="144" />
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-[15px] font-semibold max-[640px]:text-[13px]">অন্ত্যমিল প্রকাশনী</span>
            <span className="mt-1 block text-[8px] font-semibold tracking-[.15em] text-[#d9b866] max-[640px]:text-[7px]">ONTYMIL PROKASHONI</span>
          </span>
        </a>
        <nav className="flex gap-[27px] text-[13px] font-medium text-[#f3e7dd] max-[1050px]:gap-4 max-[760px]:hidden" aria-label="প্রধান নেভিগেশন">
          <a className="transition-colors hover:text-[#d9b866]" href="#top">হোম</a>
          <a className="transition-colors hover:text-[#d9b866]" href="#books">বইসমূহ</a>
          <a className="transition-colors hover:text-[#d9b866]" href="/authors/">লেখকবৃন্দ</a>
          <a className="transition-colors hover:text-[#d9b866]" href="#about">আমাদের সম্পর্কে</a>
          <a className="transition-colors hover:text-[#d9b866]" href="#visit">যোগাযোগ</a>
        </nav>
        <div className="flex shrink-0 items-center gap-3 max-[640px]:gap-2">
          <label className="flex h-[38px] w-[202px] items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 text-[#d9c9bd] max-[900px]:w-[165px] max-[640px]:hidden">
            <SearchIcon />
            <input
              className="w-full min-w-0 border-0 bg-transparent p-0 text-[11px] text-white outline-none placeholder:text-[#d0bfb4]"
              type="search"
              placeholder="বই বা লেখক খুঁজুন..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="বই বা লেখক খুঁজুন"
            />
          </label>
          <button
            className="relative inline-flex h-[40px] items-center gap-2 rounded-full bg-[#cda653] px-4 text-[13px] font-semibold text-[#351018] transition hover:bg-[#dfbd72] max-[640px]:size-[38px] max-[640px]:justify-center max-[640px]:p-0"
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`কার্ট খুলুন, ${formatNumber(cartCount)}টি বই`}
          >
            <BagIcon />
            <span className="max-[640px]:hidden">কার্ট</span>
            <span className="absolute -top-1 -right-1 grid size-[18px] place-items-center rounded-full bg-[#fffaf0] text-[9px] font-bold text-[#45121b]">{formatNumber(cartCount)}</span>
          </button>
        </div>
      </header>

      <section className="relative isolate grid min-h-[590px] grid-cols-[1.08fr_.92fr] items-center gap-[5%] overflow-hidden bg-[#401018] px-[7.2%] py-[55px] text-[#fffaf0] max-[1000px]:min-h-[550px] max-[1000px]:px-[5%] max-[760px]:grid-cols-1 max-[760px]:gap-6 max-[760px]:px-[8%] max-[640px]:min-h-0 max-[640px]:gap-2 max-[640px]:px-[6%] max-[640px]:pt-12 max-[640px]:pb-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[.16]" style={{ backgroundImage: "radial-gradient(rgba(222,181,103,.55) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_82%_40%,rgba(117,45,38,.44),transparent_54%)]" />
        <div className="relative z-[1] pl-[2%] max-[760px]:pl-0">
          <span className="animate-settle-in inline-flex items-center gap-2 rounded-full border border-[#c69b58]/35 bg-[#f2d189]/10 px-3.5 py-2 text-[11px] font-semibold text-[#e2c47d] [animation-delay:80ms]">
            <BookSymbol /> সৃজনশীল ও মননশীল বাংলা প্রকাশনা
          </span>
          <h1 className="animate-settle-in mt-6 mb-4 font-serif text-[clamp(47px,5.3vw,72px)] font-semibold leading-[1.23] text-[#fffaf0] [animation-delay:160ms] max-[640px]:mt-5 max-[640px]:text-[clamp(43px,11vw,60px)]">
            শব্দের বুননে,<br /><em className="text-[#d4ad61] not-italic">চিন্তার ছন্দে</em>
          </h1>
          <p className="animate-settle-in mb-7 max-w-[510px] text-[15px] leading-[1.9] text-[#e6d9cd] [animation-delay:240ms] max-[640px]:mb-5 max-[640px]:text-[13px]">
            অন্ত্যমিল প্রকাশনী পাঠকদের হাতে তুলে দেয় সমসাময়িক ও কালজয়ী বাংলা সাহিত্য। গল্প, উপন্যাস, কবিতা ও প্রবন্ধের এক অনন্য সংগ্রহশালা।
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a className="inline-flex min-h-[49px] items-center justify-center gap-[10px] rounded-[10px] bg-[#cda653] px-5 text-[13px] font-bold text-[#351018] shadow-[0_5px_16px_rgba(15,4,7,.16)] transition hover:-translate-y-0.5 hover:bg-[#dfbd72]" href="#books">
              <BookSymbol /> বই দেখুন
            </a>
            <a className="inline-flex min-h-[49px] items-center justify-center gap-[9px] rounded-[10px] border border-[#e9d8d0]/45 px-4 text-[13px] font-semibold text-[#fffaf0] transition hover:-translate-y-0.5 hover:bg-white/10" href="#publish">
              <BookSymbol /> পাণ্ডুলিপি পাঠান
            </a>
          </div>
        </div>
        <div className="relative mx-auto h-[430px] w-full max-w-[510px] max-[1000px]:h-[390px] max-[760px]:h-[340px] max-[640px]:h-[300px]">
          <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d6b66e]/10 max-[640px]:h-[240px] max-[640px]:w-[240px]" />
          <div className="absolute left-[7%] top-[17%] z-[1] aspect-[.7] w-[34%] rotate-[-12deg] overflow-hidden rounded-[3px] shadow-[0_20px_40px_rgba(13,3,7,.42)] transition duration-500 hover:-translate-y-2 max-[640px]:left-[5%]">
            <img className="h-full w-full object-cover" src={withBasePath(books[1].cover)} alt={`${books[1].title} বইয়ের প্রচ্ছদ`} />
          </div>
          <div className="absolute right-[7%] top-[15%] z-[2] aspect-[.7] w-[34%] rotate-[11deg] overflow-hidden rounded-[3px] shadow-[0_20px_40px_rgba(13,3,7,.42)] transition duration-500 hover:-translate-y-2 max-[640px]:right-[5%]">
            <img className="h-full w-full object-cover" src={withBasePath(books[0].cover)} alt={`${books[0].title} বইয়ের প্রচ্ছদ`} />
          </div>
          <div className="absolute left-1/2 top-[11%] z-[3] aspect-[.7] w-[37%] -translate-x-1/2 rotate-[-2deg] overflow-hidden rounded-[3px] shadow-[0_24px_48px_rgba(13,3,7,.5)] transition duration-500 hover:-translate-y-2 max-[640px]:top-[10%] max-[640px]:w-[39%]">
            <img className="h-full w-full object-cover" src={withBasePath(books[2].cover)} alt={`${books[2].title} বইয়ের প্রচ্ছদ`} />
          </div>
          <span className="absolute right-[2%] bottom-[10%] rotate-[8deg] font-serif text-[13px] text-[#e4c981] max-[640px]:right-[0] max-[640px]:bottom-[7%] max-[640px]:text-[11px]">পাতা ওল্টান, গল্প খুঁজে নিন</span>
        </div>
      </section>

       <section className="px-[9.5%] pt-[92px] pb-[104px] max-[900px]:px-[6%] max-[640px]:px-[5%] max-[640px]:pt-[66px] max-[640px]:pb-[72px]" id="books">
        <div className="mb-[34px] flex items-end justify-between max-[640px]:mb-6 max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-3">
          <div>
            <span className="text-[11px] font-bold text-[#8f2638]">আমাদের বইয়ের সংগ্রহ</span>
            <h2 className="mt-3 font-serif text-[clamp(35px,3.4vw,47px)] font-medium leading-[1.35] max-[640px]:text-[37px]">খুঁজে নিন <em className="text-orange not-italic">আপনার গল্প।</em></h2>
          </div>
          <p className="mb-1 mr-[1%] text-[13px] leading-[1.8] text-muted max-[640px]:[&_br]:hidden">ভালো গল্প ঠিক খুঁজে নেয় তার পাঠককে।<br />এবার খুঁজে নিই আপনার গল্প।</p>
        </div>

        <div className="mb-[27px] flex items-center justify-between gap-5 max-[640px]:flex-col max-[640px]:items-stretch max-[640px]:gap-[13px]">
          <div className="flex flex-wrap gap-2 max-[640px]:gap-1.5" role="group" aria-label="বইয়ের ধরন বেছে নিন">
            {categories.map((category) => (
              <button
                className={`rounded-full border px-[14px] py-[9px] text-xs transition-all hover:border-green hover:bg-green hover:text-white max-[640px]:px-[11px] max-[640px]:py-2 max-[640px]:text-[9px] ${activeCategory === category ? "border-green bg-green text-white" : "border-line bg-transparent text-[#6b5d59]"}`}
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <label className="flex h-[37px] w-[224px] items-center gap-2 border border-line px-2.5 text-[#8c7d78] focus-within:border-green max-[640px]:h-10 max-[640px]:w-full">
            <SearchIcon />
            <input
              className="w-full border-0 bg-transparent p-0 text-xs text-ink outline-none placeholder:text-[#93958c]"
              type="search"
              placeholder="বই বা লেখকের নাম লিখুন"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="বই বা লেখক খুঁজুন"
            />
          </label>
        </div>

        {visibleBooks.length ? (
          <div className="grid grid-cols-4 gap-x-[22px] gap-y-9 max-[900px]:grid-cols-3 max-[640px]:grid-cols-2 max-[640px]:gap-x-[13px] max-[640px]:gap-y-[26px]">
            {visibleBooks.map((book, index) => (
              <article className="group min-w-0 animate-settle-in rounded-[3px_3px_38px_3px] bg-white/40 p-2 pb-3.5 shadow-[0_2px_9px_rgba(55,53,38,.025)] transition duration-300 hover:-translate-y-1 hover:rotate-[-.25deg] hover:bg-[#fffdf8] hover:shadow-[0_12px_26px_rgba(55,53,38,.09)] max-[640px]:p-[5px] max-[640px]:pb-[11px]" key={book.id} style={{ animationDelay: `${index * 65}ms` }}>
                <div className={`relative overflow-hidden bg-[#f0ede5] p-3 pt-3 max-[640px]:px-[11px] max-[640px]:pt-[9px] ${index % 4 === 1 ? "bg-[#eee9df]" : index % 4 === 2 ? "bg-[#f1e9e1]" : index % 4 === 3 ? "bg-[#ecece3]" : ""}`}>
                  <Link className="block" href={`/read/${book.id}`} aria-label={`${book.title} নমুনা পড়ুন`}>
                    <BookCover book={book} />
                  </Link>
                  <span className="absolute top-[21px] left-2 rounded-full bg-[#9f2d3d] px-2 py-1.5 text-[10px] font-semibold text-white shadow-sm max-[640px]:top-4 max-[640px]:left-[5px] max-[640px]:px-1.5 max-[640px]:py-[5px] max-[640px]:text-[9px]">{getDiscountPercent(book.price, book.oldPrice)}% ছাড়</span>
                  <button
                    className="absolute right-2 bottom-2 grid size-[31px] place-items-center rounded-full bg-paper text-xl text-green shadow-md transition hover:rotate-90 hover:bg-green hover:text-white max-[640px]:right-1.5 max-[640px]:bottom-1.5 max-[640px]:size-7"
                    type="button"
                    onClick={() => changeQuantity(book.id, 1)}
                    aria-label={`ব্যাগে যোগ করুন: ${book.title}`}
                  >
                    +
                  </button>
                </div>
                <div className="pt-[13px]">
                  <span className="text-[10px] font-semibold text-[#8f2638]">{book.category}</span>
                  <h3 className="mt-1.5 mb-1 font-serif text-[15px] font-semibold leading-[1.5] max-[640px]:text-sm"><Link className="hover:text-orange" href={`/read/${book.id}`}>{book.title}</Link></h3>
                  <p className="mb-[11px] min-h-[15px] text-[11px] text-muted max-[640px]:min-h-[26px] max-[640px]:text-[10px] max-[640px]:leading-[1.4]">লেখক: {book.author}</p>
                  <Link className="mb-[11px] mt-[-4px] inline-flex items-center gap-[5px] text-[11px] text-[#735b50] hover:text-orange max-[640px]:mt-[-5px] max-[640px]:text-[10px]" href={`/read/${book.id}`}>৫ পৃষ্ঠা নমুনা পড়ুন <span className="text-orange" aria-hidden="true">↗</span></Link>
                  <div className="flex items-center justify-between max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-2">
                    <div className="flex items-center gap-[7px]">
                      <strong className="text-[13px]">{formatPrice(book.price)}</strong>
                      {book.oldPrice && <del className="text-[11px] text-[#9c9b91]">{formatPrice(book.oldPrice)}</del>}
                    </div>
                    <button className="border-0 bg-transparent text-xs font-semibold text-green" type="button" onClick={() => orderBook(book)}>
                      অর্ডার <span aria-hidden="true">↗</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="px-5 py-[70px] text-center">
            <span className="mx-auto block w-8 text-3xl text-orange"><BookSymbol /></span>
            <h3 className="mt-3 mb-1 font-serif text-2xl">এই নামে কোনো বই পাওয়া যায়নি।</h3>
            <p className="text-xs text-muted">অন্য নাম, লেখক বা বিভাগ দিয়ে খুঁজে দেখুন।</p>
            <button className="border-0 border-b border-green bg-transparent text-[11px]" type="button" onClick={() => { setSearch(""); setActiveCategory("সব বই"); }}>
              সব বই দেখুন
            </button>
          </div>
        )}
      </section>

      <section className="flex min-h-[82px] items-center justify-around border-y border-line bg-[#f6f3ec] px-[10%] py-5 max-[640px]:min-h-0 max-[640px]:flex-wrap max-[640px]:justify-center max-[640px]:gap-5 max-[640px]:px-[5%]" aria-label="আমাদের অঙ্গীকার">
        <div className="flex items-center gap-2.5 text-xs text-[#5f514e] max-[640px]:gap-1.5"><span className="text-[17px] text-orange"><BookSymbol /></span><span>লেখকের পাণ্ডুলিপি</span></div>
        <div className="flex items-center gap-2.5 text-xs text-[#5f514e] max-[640px]:gap-1.5"><span className="text-[17px] text-orange">↗</span><span>প্রকাশনা ও বইয়ের অর্ডার</span></div>
        <div className="flex items-center gap-2.5 text-xs text-[#5f514e] max-[640px]:hidden"><span className="text-[17px] text-orange">♡</span><span>লেখক ও পাঠকের জন্য</span></div>
      </section>

      <section className="bg-[#f3f0e8] px-[9.5%] py-[88px] max-[900px]:px-[6%] max-[640px]:px-[5%] max-[640px]:py-[62px]" id="publish">
        <div className="mx-auto grid max-w-[1180px] grid-cols-[.9fr_1.1fr] items-center gap-[8%] max-[900px]:gap-[5%] max-[760px]:grid-cols-1 max-[760px]:gap-8">
          <div>
            <span className="text-[11px] font-bold text-[#8f2638]">আমাদের সম্পর্কে</span>
            <h2 className="mt-3 mb-4 font-serif text-[clamp(35px,3.4vw,47px)] font-medium leading-[1.4] max-[640px]:text-[37px]">শুধু বই ছাপা নয়,<br />মননশীল পাঠক তৈরির<br /><em className="text-orange not-italic">নিরন্তর প্রয়াস।</em></h2>
            <p className="mb-5 max-w-[510px] text-[13px] leading-[1.9] text-[#716662]">
              অন্ত্যমিল প্রকাশনী বাংলা সাহিত্যের বৈচিত্র্য ও সৃজনশীল লেখাকে
              পাঠকের কাছে পৌঁছে দিতে কাজ করে। আমরা বিশ্বাস করি, একটি ভালো
              বই ভাবনার জগৎকে প্রসারিত করে এবং সমাজের একাকিত্ব দূর করতে সাহায্য করে।
            </p>
            <p className="mb-7 max-w-[510px] text-[13px] leading-[1.9] text-[#716662]">
              প্রবন্ধ, অনুবাদ, কবিতা, গল্প—বিভিন্ন ধরনের লেখা নিয়ে আমরা
              মননশীল পাঠকের জন্য বই প্রকাশের চেষ্টা করি।
            </p>
            <div className="grid grid-cols-3 gap-3 max-[520px]:gap-2">
              <div className="rounded-lg border border-[#e4ddcf] bg-[#fcfaf5]/70 px-3 py-4 text-center max-[520px]:px-2">
                <strong className="block font-serif text-[25px] font-semibold text-[#351018]">{formatNumber(books.length)}টি</strong>
                <span className="text-[10px] text-muted">প্রকাশিত বই</span>
              </div>
              <div className="rounded-lg border border-[#e4ddcf] bg-[#fcfaf5]/70 px-3 py-4 text-center max-[520px]:px-2">
                <strong className="block font-serif text-[25px] font-semibold text-[#351018]">১২ জন</strong>
                <span className="text-[10px] text-muted">গুণী লেখক</span>
              </div>
              <div className="rounded-lg border border-[#e4ddcf] bg-[#fcfaf5]/70 px-3 py-4 text-center max-[520px]:px-2">
                <strong className="block font-serif text-[25px] font-semibold text-[#351018]">৬টি</strong>
                <span className="text-[10px] text-muted">পাণ্ডুলিপি পুরস্কার</span>
              </div>
            </div>
          </div>

          <form className="rounded-[18px] border border-[#d9b866]/25 bg-[#3b1018] p-7 text-[#fffaf0] shadow-[0_14px_40px_rgba(55,16,24,.2)] max-[640px]:p-5" onSubmit={submitPublishingProposal}>
            <div className="mb-5">
              <span className="text-[10px] font-bold text-[#d9b866]">প্রাথমিক তথ্য</span>
              <h3 className="mt-1 mb-2 font-serif text-[27px] font-semibold text-[#d9b866]">পাণ্ডুলিপি পাঠান</h3>
              <p className="mb-0 text-[11px] leading-[1.7] text-[#e2d1c5]">
                আপনার লেখা বই হিসেবে প্রকাশ করতে চান? নিচের তথ্যগুলো দিন,
                প্রস্তাবটি আমরা পর্যালোচনা করে যোগাযোগ করব।
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 max-[520px]:grid-cols-1">
              <label className="col-span-2 grid gap-1.5 text-[11px] font-semibold text-[#f0dfd4] max-[520px]:col-span-1">
                লেখকের নাম
                <input className="min-h-11 w-full rounded-md border border-[#e1c98d]/30 bg-[#4b1a24] px-3 text-[13px] font-normal text-white outline-none transition placeholder:text-white/55 focus:border-[#d9b866]" name="authorName" autoComplete="name" placeholder="আপনার পূর্ণ নাম" required />
              </label>
              <label className="grid gap-1.5 text-[11px] font-semibold text-[#f0dfd4]">
                ইমেইল ঠিকানা
                <input className="min-h-11 w-full rounded-md border border-[#e1c98d]/30 bg-[#4b1a24] px-3 text-[13px] font-normal text-white outline-none transition placeholder:text-white/55 focus:border-[#d9b866]" name="email" type="email" autoComplete="email" placeholder="example@email.com" required />
              </label>
              <label className="grid gap-1.5 text-[11px] font-semibold text-[#f0dfd4]">
                আপনার বইয়ের ধরন
                <select className="min-h-11 w-full rounded-md border border-[#e1c98d]/30 bg-[#4b1a24] px-3 text-[13px] font-normal text-white outline-none transition focus:border-[#d9b866]" name="category" defaultValue="" required>
                  <option value="" disabled>ধরন বেছে নিন</option>
                  <option>উপন্যাস</option>
                  <option>গল্প</option>
                  <option>কবিতা</option>
                  <option>শিশু-কিশোর</option>
                  <option>প্রবন্ধ / গবেষণা</option>
                  <option>অন্যান্য</option>
                </select>
              </label>
              <label className="col-span-2 grid gap-1.5 text-[11px] font-semibold text-[#f0dfd4] max-[520px]:col-span-1">
                পাণ্ডুলিপির সংক্ষিপ্ত বিবরণ
                <textarea className="min-h-[112px] w-full resize-y rounded-md border border-[#e1c98d]/30 bg-[#4b1a24] px-3 py-2.5 text-[13px] font-normal leading-[1.7] text-white outline-none transition placeholder:text-white/55 focus:border-[#d9b866]" name="summary" maxLength={700} placeholder="বইটির মূল বিষয়বস্তু ও পাঠক সম্পর্কে লিখুন" required />
              </label>
            </div>
            <button className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-md bg-[#cda653] px-5 text-[13px] font-bold text-[#351018] transition hover:-translate-y-0.5 hover:bg-[#dfbd72]" type="submit">
              <EmailIcon /> পাণ্ডুলিপি জমা দিন <span aria-hidden="true">↗</span>
            </button>
            <p className="mt-3 mb-0 text-center text-[10px] leading-[1.7] text-[#e2d1c5]">সাবমিট করলে আপনার ইমেইল অ্যাপে খসড়া খুলবে। ফাইলটি সংযুক্ত করে Send করুন।</p>
            <a className="mt-2 inline-flex w-full items-center justify-center gap-1.5 text-[11px] text-[#e5c779] transition hover:text-white" href={`mailto:${publishingEmail}`}>
              <EmailIcon size={14} /> {publishingEmail}
            </a>
          </form>
        </div>
      </section>

      <section className="bg-[#e7e1d9] px-[9.5%] py-[88px] max-[900px]:px-[6%] max-[640px]:px-[5%] max-[640px]:py-[62px]" id="authors">
        <div className="mb-[34px] text-center max-[640px]:mb-7">
          <span className="text-[11px] font-bold text-[#8f2638]">অন্ত্যমিলের কলমযাত্রা</span>
          <h2 className="mt-3 mb-3 font-serif text-[clamp(35px,3.4vw,47px)] font-medium leading-[1.35] max-[640px]:text-[37px]">
            আমাদের <em className="text-orange not-italic">লেখকবৃন্দ</em>
          </h2>
          <p className="mx-auto mb-0 max-w-[520px] text-[13px] leading-[1.8] text-[#716662]">
            লেখা ও ভাবনার পেছনের মানুষদের পরিচিত হোন।
          </p>
        </div>

        <div className="author-marquee" aria-label="লেখকবৃন্দ">
          <div className="author-marquee-track">
            {[...authors, ...authors].map((author, index) => (
              <Link
                className="author-marquee-card group"
                href={`/authors/${author.slug}/`}
                key={`${author.slug}-${index}`}
                aria-label={`${author.name} — বিস্তারিত দেখুন`}
              >
                <span className="author-marquee-avatar">
                  <img
                    className="size-full rounded-full object-cover"
                    src={withBasePath(author.image)}
                    alt={author.name}
                    style={{ objectPosition: "center 28%" }}
                    loading={index < 8 ? "eager" : "lazy"}
                  />
                </span>
                <h3 className="mt-4 mb-0 font-serif text-[16px] font-semibold leading-[1.45] text-[#351018] transition group-hover:text-[#8f2638] max-[640px]:text-[15px]">
                  {author.name}
                </h3>
                {author.qualifier && <span className="mt-1 text-[10px] font-medium text-[#8f2638]">({author.qualifier})</span>}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center">
          <a className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#8f2638] px-5 text-[12px] font-semibold text-[#8f2638] transition hover:bg-[#8f2638] hover:text-white" href="/authors/">
            সব লেখকের পরিচিতি দেখুন <span className="ml-2" aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className="relative grid grid-cols-2 items-center gap-[10%] bg-[#f1eee6] px-[11%] pt-[88px] pb-[94px] max-[900px]:gap-[7%] max-[900px]:px-[8%] max-[640px]:grid-cols-1 max-[640px]:gap-8 max-[640px]:px-[6%] max-[640px]:pt-[70px] max-[640px]:pb-[62px]" id="about">
        <span className="absolute top-[26px] right-[7%] rotate-1 font-serif text-[13px] text-[#b98569]">আমাদের গল্প</span>
        <div className="story-image relative min-h-[340px] rounded-[4px_44%_4px_4px] shadow-[12px_14px_0_#e5dfd3] transition hover:-translate-y-1 max-[640px]:min-h-[280px]">
          <div className="absolute bottom-[25px] left-[25px] text-white">
            <span className="mb-2 block text-[11px]">আমাদের বিশ্বাস</span>
            <strong className="font-serif text-2xl font-medium leading-[1.4]">ঠিক সময়ে<br />ঠিক বইটি।</strong>
          </div>
          <span className="absolute top-[17px] right-[18px] grid size-[42px] place-items-center rounded-full border border-white/75 font-serif text-[22px] text-white">অ</span>
        </div>
        <div>
          <span className="text-[11px] font-bold text-[#8f2638]">প্রকাশক ও পাঠকের পাশে</span>
          <h2 className="mt-3 mb-[17px] font-serif text-[clamp(34px,3.1vw,43px)] font-medium leading-[1.35] max-[640px]:text-[38px]">লেখার যত্ন,<br /><em className="text-orange not-italic">পাঠকের ভালোবাসা।</em></h2>
          <p className="mb-5 max-w-[430px] text-[13px] leading-[1.9] text-[#716662]">
            অন্ত্যমিল প্রকাশনী (Ontymil; Ontomil ও Ontymel বানানেও খুঁজুন)
            বাংলাদেশের বাংলা বই প্রকাশনী। এখানে পছন্দের বাংলা বই কিনুন, আর
            লেখক হিসেবে বই প্রকাশনার জন্য পাণ্ডুলিপি জমা দেওয়ার প্রস্তাব দিন।
          </p>
          <div className="flex flex-wrap gap-5">
            <a className="border-b border-[#866761] pb-1 text-xs font-semibold" href="#publish">প্রকাশনার প্রস্তাব দিন <span className="pl-2 text-orange" aria-hidden="true">↗</span></a>
            <a className="border-b border-[#866761] pb-1 text-xs font-semibold" href="#books">বইয়ের সংগ্রহ দেখুন <span className="pl-2 text-orange" aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#351018] text-[#f3e7dd]">
        <div className="mx-auto grid w-full grid-cols-[1fr_.8fr_1.2fr_.9fr] items-start gap-8 px-[7.2%] py-9 max-[1000px]:gap-5 max-[1000px]:px-[5%] max-[760px]:grid-cols-2 max-[760px]:gap-x-5 max-[760px]:gap-y-7 max-[640px]:px-[6%] max-[640px]:py-7">
          <div className="flex items-center gap-3 max-[760px]:col-span-2">
            <a className="inline-flex shrink-0 items-center" href="#top" aria-label="অন্ত্যমিল প্রকাশনী — হোম">
              <span className="grid h-[52px] w-[65px] place-items-center overflow-hidden rounded-[7px] bg-[#fffaf0] p-1">
                <img className="h-full w-full object-contain" src={withBasePath("/ontomil-logo.svg")} alt="অন্ত্যমিল প্রকাশনী" width="180" height="144" />
              </span>
            </a>
            <p className="mb-0 max-w-[175px] border-l border-white/20 pl-3 text-[11px] leading-[1.7] text-[#d7c6ba] max-[640px]:max-w-[150px] max-[640px]:text-[10px]">বইয়ের পাতায় খুঁজে নিন আপনার পরের গল্প।</p>
          </div>
          <nav className="flex flex-col items-start gap-2.5 text-sm font-normal text-[#f3e7dd] max-[760px]:col-start-1 max-[760px]:row-start-2" aria-label="ফুটার নেভিগেশন">
            <span className="mb-1 text-[11px] font-semibold text-[#d9b866]">দ্রুত লিংক</span>
            <a className="transition-colors hover:text-orange" href="#top">হোম</a>
            <a className="transition-colors hover:text-orange" href="#books">বইয়ের সংগ্রহ</a>
            <a className="transition-colors hover:text-orange" href="/authors/">লেখকবৃন্দ</a>
            <a className="transition-colors hover:text-orange" href="#publish">পাণ্ডুলিপি পাঠান</a>
            <a className="transition-colors hover:text-orange" href="#about">আমাদের কথা</a>
            <a className="transition-colors hover:text-orange" href="#visit">যোগাযোগ</a>
          </nav>
          <div id="visit" className="flex flex-col items-start gap-2 max-[760px]:col-start-2 max-[760px]:row-start-2">
            <span className="text-[11px] font-semibold text-[#d9b866]">যোগাযোগ</span>
            <a className="inline-flex items-center gap-1.5 break-all text-[11px] text-[#f3e7dd] transition hover:text-[#d9b866] max-[640px]:text-[9px]" href={`mailto:${publishingEmail}`}>
              <EmailIcon /> {publishingEmail}
            </a>
            <span className="mt-1 text-[11px] leading-5 text-[#d7c6ba]">ঠিকানা: চকবাজার, চট্টগ্রাম-৪২০৩</span>
            <a className="text-[11px] text-[#f3e7dd] transition hover:text-[#d9b866]" href="tel:+8801537364363">01537-364363</a>
            <a className="text-[11px] text-[#f3e7dd] transition hover:text-[#d9b866]" href="tel:+8801575854109">01575-854109</a>
            <a className="text-[11px] text-[#f3e7dd] transition hover:text-[#d9b866]" href="tel:+8801863489113">018634-89113</a>
          </div>
          <div className="flex flex-col items-start gap-2 text-[11px] max-[760px]:col-start-1 max-[760px]:row-start-3">
            <span className="mb-1 text-[11px] font-semibold text-[#d9b866]">সামাজিক যোগাযোগ</span>
            <a className="transition-colors hover:text-orange" href="https://www.facebook.com/ontymilprokashon" target="_blank" rel="noopener noreferrer">Facebook ↗</a>
            <a className="transition-colors hover:text-orange" href="https://www.instagram.com/ontymil_prokashon?evlk=MXVham4xMXdscm1paA==" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
            <span className="mt-3 text-[10px] text-[#d7c6ba]">Developed with care by</span>
            <a
              className="group flex min-h-12 min-w-[158px] items-center justify-between gap-2 rounded-lg border border-white/15 bg-[#fffdf8] px-3 py-1.5 text-[#77766d] shadow-[0_3px_10px_rgba(55,53,38,.045)] transition hover:-translate-y-0.5 hover:border-[#c9b8a4] hover:shadow-[0_7px_17px_rgba(55,53,38,.1)] max-[640px]:min-w-[142px] max-[640px]:px-2.5"
              href="https://codervive.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CoderVive-এর ওয়েবসাইট নতুন ট্যাবে খুলুন"
            >
              <img className="h-9 w-[116px] object-contain max-[640px]:h-[33px] max-[640px]:w-[106px]" src={withBasePath("/codervive-logo.svg")} alt="CoderVive" width="116" height="36" />
              <span className="text-sm text-[#8d7a73] transition group-hover:translate-x-0.5 group-hover:text-orange" aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="col-span-4 flex items-center justify-between border-t border-white/15 pt-4 text-[10px] text-[#d7c6ba] max-[760px]:col-span-2 max-[760px]:row-start-4 max-[640px]:text-[9px]">
            <span>বইয়ের প্রতি ভালোবাসায় তৈরি। © {formatNumber(new Date().getFullYear())}</span>
            <a className="transition-colors hover:text-orange" href="#">উপরে ফিরুন ↑</a>
          </div>
        </div>
      </footer>

      <button
        className="animate-float-soft fixed right-[23px] bottom-[22px] z-[5] grid size-[47px] place-items-center rounded-full border-0 bg-[#45121b] text-[#d9b866] shadow-[0_5px_18px_rgba(55,17,25,.3)] transition hover:-translate-y-[3px] hover:bg-[#5a1b27] max-[640px]:right-[15px] max-[640px]:bottom-[15px] max-[640px]:size-11"
        type="button"
        onClick={() => orderOnWhatsApp("আসসালামু আলাইকুম অন্ত্যমিল প্রকাশনী, আপনাদের বই সম্পর্কে আরও জানতে চাই।")}
        aria-label="হোয়াটসঅ্যাপে অন্ত্যমিল প্রকাশনীর সঙ্গে কথা বলুন"
      >
        <WhatsAppIcon size={21} />
      </button>

      {cartOpen && (
        <div className="animate-fade-in fixed inset-0 z-10 flex justify-end bg-[rgba(34,8,13,.55)]" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setCartOpen(false);
        }}>
          <aside className="animate-slide-in flex h-full w-[min(460px,100%)] flex-col bg-paper p-[30px] shadow-[-10px_0_35px_rgba(0,0,0,.1)] max-[640px]:px-5 max-[640px]:py-[23px]" role="dialog" aria-modal="true" aria-labelledby="cart-title">
            <div className="flex items-start justify-between border-b border-line pb-[22px]">
              <div><span className="text-[11px] font-bold text-[#8f2638]">আপনার পছন্দের বই</span><h2 id="cart-title" className="mt-[7px] font-serif text-[29px] font-medium">আপনার ব্যাগ <span className="font-sans text-[15px] text-[#87877c]">({formatNumber(cartCount)})</span></h2></div>
              <button className="grid size-9 place-items-center rounded-full border border-line bg-transparent text-[23px]" type="button" onClick={() => setCartOpen(false)} aria-label="ব্যাগ বন্ধ করুন">×</button>
            </div>
            {cartItems.length ? (
              <>
                <div className="flex-1 overflow-y-auto">
                  {cartItems.map((book) => (
                    <div className="flex items-center gap-[13px] border-b border-line py-[17px]" key={book.id}>
                      <img className="h-[72px] w-[54px] shrink-0 rounded-sm object-cover shadow-[2px_3px_6px_rgba(0,0,0,.12)]" src={withBasePath(book.cover)} alt="" />
                      <div className="flex flex-1 flex-col gap-[5px]">
                        <strong className="font-serif text-[13px]">{book.title}</strong><span className="text-xs">{formatPrice(book.price)}</span>
                        <div className="mt-1 flex w-max items-center border border-line">
                          <button className="h-6 w-[26px] border-0 bg-transparent" type="button" onClick={() => changeQuantity(book.id, -1)} aria-label={`${book.title} একটি কমান`}>−</button>
                          <span className="min-w-[21px] text-center text-[10px]">{formatNumber(cart[book.id])}</span>
                          <button className="h-6 w-[26px] border-0 bg-transparent" type="button" onClick={() => changeQuantity(book.id, 1)} aria-label={`${book.title} একটি বাড়ান`}>+</button>
                        </div>
                      </div>
                      <strong className="self-start text-xs">{formatPrice(book.price * cart[book.id])}</strong>
                    </div>
                  ))}
                </div>
                <div className="border-t border-line pt-[18px]">
                  <div className="flex justify-between text-[15px]"><span>সর্বমোট</span><strong>{formatPrice(cartTotal)}</strong></div>
                  <p className="mt-[9px] mb-[17px] text-xs text-muted">ডেলিভারির তথ্য হোয়াটসঅ্যাপে নিশ্চিত করা যাবে।</p>
                  <button className="inline-flex min-h-[47px] w-full items-center justify-center gap-[11px] rounded-sm bg-green px-[19px] text-[13px] font-semibold text-white transition hover:bg-[#5a1b27]" type="button" onClick={orderCart}>
                    <WhatsAppIcon /> হোয়াটসঅ্যাপে অর্ডার করুন <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="my-auto text-center">
                <span className="mx-auto block w-[34px] text-[34px] text-orange"><BookSymbol /></span><h3 className="mt-[15px] mb-[7px] font-serif text-[23px]">আপনার পরের প্রিয় বইটি অপেক্ষায়।</h3>
                <p className="mb-[18px] text-xs text-muted">শুরু করতে পছন্দের বইটি ব্যাগে যোগ করুন।</p>
                <button className="inline-flex min-h-[47px] items-center justify-center gap-[11px] rounded-sm bg-green px-[19px] text-[13px] font-semibold text-white" type="button" onClick={() => { setCartOpen(false); document.getElementById("books")?.scrollIntoView({ behavior: "smooth" }); }}>
                  বইয়ের সংগ্রহ দেখুন
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </main>
  );
}
