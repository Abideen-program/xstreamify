"use client";

import { useState } from "react";

type FaqEntry = {
  idx: string;
  q: string;
  a: string;
};

const FAQS: FaqEntry[] = [
  {
    idx: "01",
    q: "What is X-Streamify?",
    a: "A personal digital vault. Upload movies, photos, and documents once and stream them from your own private cloud library — no one else's platform in between.",
  },
  {
    idx: "02",
    q: "Is this legal?",
    a: "Yes. X-Streamify is built to manage media you already own. Rules on personal digitization vary by region, so only upload content you have the right to store and stream.",
  },
  {
    idx: "03",
    q: "What devices can I use?",
    a: "Phones, tablets, laptops, and smart TVs — anywhere you have an internet connection.",
  },
  {
    idx: "04",
    q: "What file types are supported?",
    a: "Common video formats like MP4, MKV, AVI, and MOV, most standard image formats, and widely used document types.",
  },
  {
    idx: "05",
    q: "Who can see my library?",
    a: "Only you, by default. Files are encrypted in transit and at rest, and you decide if and when to invite family members in.",
  },
  {
    idx: "06",
    q: "Can I share it with family?",
    a: "Yes. Add family members to your account and set what each person can see, with their own personalized library view.",
  },
  {
    idx: "07",
    q: "How fast can I stream after upload?",
    a: "Once upload and processing finish, your content is ready to play within minutes.",
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<string | null>(null);

  return (
    <section id="faq-section" className="border-b border-line-dark bg-ink py-16 md:py-24">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand-red">Questions</p>
        <h2 className="mt-3.5 font-display text-[28px] font-semibold text-paper md:text-[36px]">
          Frequently asked
        </h2>

        <div className="mt-12 border-t border-line-dark">
          {FAQS.map((item) => {
            const isOpen = openIdx === item.idx;
            return (
              <div key={item.idx} className="border-b border-line-dark">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : item.idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-5 px-1 py-5 text-left text-[17px] font-semibold text-paper"
                >
                  <span className="font-mono text-xs font-normal text-brand-red">{item.idx}</span>
                  {item.q}
                  <span
                    className={`ml-auto font-mono text-lg text-paper transition-transform duration-200 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`overflow-hidden px-1 text-[15.5px] text-paper/68 transition-[max-height] duration-200 ease-in-out ${
                    isOpen ? "max-h-56" : "max-h-0"
                  }`}
                >
                  <p className="max-w-[66ch] pb-5 leading-relaxed">{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
