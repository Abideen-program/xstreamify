import Image from "next/image";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line-dark bg-ink/90 backdrop-blur-md">
      <nav className="mx-auto flex h-[74px] max-w-[1180px] items-center justify-between px-8">
        <a href="#" className="flex items-center">
          <Image
            src="/logo.png"
            alt="X-Streamify"
            width={905}
            height={212}
            priority
            className="h-8 w-auto md:h-9"
          />
        </a>
        <div className="hidden items-center gap-8 text-sm text-paper/70 md:flex">
          <a href="#how" className="transition-colors hover:text-paper">
            How it works
          </a>
          <a href="#why-xstreamify" className="transition-colors hover:text-paper">
            Why X-Streamify
          </a>
          <a href="#faq-section" className="transition-colors hover:text-paper">
            FAQ
          </a>
          <a href="#" className="transition-colors hover:text-paper">
            Business
          </a>
        </div>
        <a
          href="#early-access"
          className="inline-flex items-center gap-2 rounded-full bg-brand-red px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-px hover:bg-brand-red-light"
        >
          Get Early Access
        </a>
      </nav>
    </header>
  );
}
