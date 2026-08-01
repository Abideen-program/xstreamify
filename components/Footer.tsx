import Image from "next/image";

type FooterCol = {
  heading: string;
  links: { label: string; href: string }[];
};

const COLS: FooterCol[] = [
  {
    heading: "Company",
    links: [
      { label: "Corporate information", href: "#" },
      { label: "Investor relations", href: "#" },
      { label: "Jobs", href: "#" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Help center", href: "#faq-section" },
      { label: "Why X-Streamify", href: "#why-xstreamify" },
      { label: "Ways to watch", href: "#" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms of service", href: "/terms" },
      { label: "Do not sell my info", href: "/do-not-sell" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="py-14 text-[13.5px] text-paper/50">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-line-dark pb-9 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Image src="/logo.png" alt="X-Streamify" width={905} height={212} className="h-7 w-auto" />
            <p className="mt-3.5 max-w-[34ch] text-paper/50">
              Questions? Call{" "}
              <a href="tel:1-800-555-1234" className="hover:text-paper">
                1-800-555-1234
              </a>{" "}
              or email{" "}
              <a href="mailto:support@xstreamify.com" className="hover:text-paper">
                support@xstreamify.com
              </a>
            </p>
          </div>
          {COLS.map((col) => (
            <div key={col.heading}>
              <h4 className="mb-3.5 font-mono text-[11px] uppercase tracking-[0.1em] text-paper/40">
                {col.heading}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-paper/62 transition-colors hover:text-paper">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-6">
          <div>© {new Date().getFullYear()} X-Streamify, Inc. All rights reserved.</div>
          <div className="flex gap-3.5">
            <a href="#" className="hover:text-paper">
              English
            </a>
            <a href="#" className="hover:text-paper">
              Español
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
