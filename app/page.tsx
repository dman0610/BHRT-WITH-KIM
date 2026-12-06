import BrandIntro from "@/components/layout/BrandIntro";
import HomeHero from "@/components/sections/HomeHero";
import TrustStrip from "@/components/sections/TrustStrip";
import SymptomBar from "@/components/sections/SymptomBar";
import HowItWorks from "@/components/sections/HowItWorks";
import BookingOptions from "@/components/sections/BookingOptions";
import MeetKim from "@/components/sections/MeetKim";
import ServicePreview from "@/components/sections/ServicePreview";
import TestimonialSection from "@/components/sections/TestimonialSection";
import HomeFaq from "@/components/sections/HomeFaq";
import CTASection from "@/components/sections/CTASection";

/**
 * Homepage, rebuilt 2026-11-11 for conversion: the ask comes first, then the
 * reasons. Sections alternate cream and mint, ending on the forest CTA band.
 *
 * The visitor's path (2026-12-06): the hook and a direct booking door → proof
 * and who Kim is → "is this me?" (symptoms) → how it works → choose where to
 * start, with every price → what patients say → her approach → questions →
 * one last ask.
 *
 * Meet Kim moved up when her headshot left the hero: hers is the only face on
 * the page, and for a one-provider practice it belongs near the top, not
 * ~6,400px down a phone. It follows the mint trust strip as one mint block;
 * testimonials moved up beside the prices and HomeFaq went mint to keep the
 * cream/mint alternation below.
 *
 * Every section is server-rendered and none fades in on scroll — content that
 * starts at opacity 0 and waits for JavaScript is invisible to a visitor whose
 * script fails and to any crawler that doesn't run it.
 */
export default function Home() {
  return (
    <>
      {/* Once per visit; decorative, aria-hidden, skippable. */}
      <BrandIntro />
      <HomeHero />
      <TrustStrip />
      <MeetKim />
      <SymptomBar />
      <HowItWorks />
      <BookingOptions />
      <TestimonialSection />
      <ServicePreview />
      <HomeFaq />
      <CTASection />
    </>
  );
}
