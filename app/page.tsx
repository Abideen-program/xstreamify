import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import WhyXStreamify from "@/components/WhyXStreamify";
import HowItWorks from "@/components/HowItWorks";
import FAQ from "@/components/FAQ";
import CTABand from "@/components/CTABand";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <WhyXStreamify />
      <HowItWorks />
      <FAQ />
      <CTABand />
      <Footer />
    </main>
  );
}
