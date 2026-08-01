type Step = {
  num: string;
  title: string;
  body: string;
};

const STEPS: Step[] = [
  {
    num: "01",
    title: "Add your media",
    body: "Upload video files directly, or send in your DVDs and we'll digitize them for you. Photos and documents go straight into your vault.",
  },
  {
    num: "02",
    title: "Stream anywhere",
    body: "Open your vault on a phone, tablet, smart TV, or laptop. Same library, same place, wherever you are.",
  },
  {
    num: "03",
    title: "Store it for good",
    body: "Your files stay backed up and ready to play — no discs to scratch, no drives to lose, nothing to re-download.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="py-16 md:py-24">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand-red">How it works</p>
        <h2 className="mt-3.5 font-display text-[30px] font-semibold md:text-[42px]">
          From shelf to stream in three steps.
        </h2>

        <div className="mt-14 flex flex-col">
          {STEPS.map((step, i) => (
            <div
              key={step.num}
              className={`grid grid-cols-[60px_1fr] gap-8 border-t border-line-dark py-9 md:grid-cols-[110px_1fr] ${
                i === STEPS.length - 1 ? "border-b" : ""
              }`}
            >
              <div className="pt-1 font-mono text-[15px] tracking-wide text-brand-red">
                {step.num}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-paper md:text-2xl">{step.title}</h3>
                <p className="mt-2 max-w-[58ch] text-[15.5px] text-paper/66">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
