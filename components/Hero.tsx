import ReelSignature from "./ReelSignature";
import EarlyAccessForm from "./EarlyAccessForm";

export default function Hero() {
  return (
    <section className="border-b border-line-dark py-16 md:py-24">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-12 px-4 sm:px-8 md:grid-cols-2 md:gap-16">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand-red">
            Personal digital vault
          </p>
          <h1 className="mt-4 max-w-[15ch] font-display text-[38px] font-semibold leading-[1.04] md:text-[58px]">
            Everything you own, finally{" "}
            <em className="text-brand-green not-italic italic">yours</em> on every screen.
          </h1>
          <p className="mt-6 max-w-[44ch] text-lg text-paper/76">
            Upload your DVDs, photo albums, and important documents once. Stream them from any
            device, forever — no subscriptions, no re-buying, no one else&apos;s finger on the
            switch.
          </p>
          <div className="mt-8">
            <EarlyAccessForm variant="dark" />
          </div>
          <div className="mt-9 flex flex-wrap gap-5 font-mono text-xs tracking-wide text-paper/45">
            <span>ONE FLAT RATE</span>
            <span>·</span>
            <span>NO SUBSCRIPTIONS</span>
            <span>·</span>
            <span>ENCRYPTED IN TRANSIT &amp; AT REST</span>
          </div>
        </div>
        <ReelSignature />
      </div>
    </section>
  );
}

