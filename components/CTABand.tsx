import EarlyAccessForm from "./EarlyAccessForm";

export default function CTABand() {
  return (
    <section className="border-b border-line-dark bg-ink-soft py-16 text-center md:py-20">
      <div className="mx-auto flex max-w-[1180px] flex-col items-center px-4 sm:px-8">
        <h2 className="font-display text-[28px] font-semibold text-paper md:text-[38px]">
          Your media. Your vault. Your <span className="text-brand-green">rules</span>.
        </h2>
        <p className="mt-4 mb-8 text-paper/70">
          Early access is open now — bring your first DVD, album, or file box.
        </p>
        <EarlyAccessForm variant="dark" />
      </div>
    </section>
  );
}
