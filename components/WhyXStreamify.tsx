type DiffCard = {
  mark: string;
  title: string;
  body: string;
};

const CARDS: DiffCard[] = [
  {
    mark: "OWN IT",
    title: "You own it. You control it.",
    body: "Upload your movies, memories, and documents once. No subscriptions to keep paying, no licensing windows that quietly close.",
  },
  {
    mark: "PRIVATE",
    title: "A vault, not a feed.",
    body: "Nothing here is public by default. Your library is visible only to you and the people you personally invite in.",
  },
  {
    mark: "ONE PRICE",
    title: "One flat rate. No traps.",
    body: "No upgrade prompts, no storage tiers that creep upward. One clear price, full access to your library.",
  },
];

export default function WhyXStreamify() {
  return (
    <section id="why-xstreamify" className="border-b border-line-dark bg-ink py-16 md:py-24">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
        <div className="max-w-[640px]">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand-red">
            The X-Streamify difference
          </p>
          <h2 className="mt-3.5 font-display text-[30px] font-semibold text-paper md:text-[42px]">
            One vault. Every format. No expiration date.
          </h2>
          <p className="mt-4 max-w-[56ch] text-[17px] text-paper/68">
            Streaming services can pull a title tomorrow. A hard drive can fail tonight. Your
            vault is neither — it&apos;s a private library built from media you already own, kept
            in one place you control.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded border border-line-dark bg-line-dark md:grid-cols-3">
          {CARDS.map((card) => (
            <div key={card.mark} className="bg-ink-soft p-6 sm:p-9">
              <p className="font-mono text-xs tracking-wider text-brand-red">{card.mark}</p>
              <h3 className="mt-3.5 text-xl font-semibold text-paper">{card.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-paper/66">{card.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
