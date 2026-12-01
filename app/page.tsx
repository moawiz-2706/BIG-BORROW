import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/motion/Marquee";
import { WhoFor } from "@/components/home/WhoFor";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { DebtIsATool } from "@/components/home/DebtIsATool";
import { RiskSection } from "@/components/home/RiskSection";
import { OpenByDesign } from "@/components/home/OpenByDesign";
import { FaqSection } from "@/components/home/FaqSection";
import { ClosingCta } from "@/components/home/ClosingCta";
import { EnquirySection } from "@/components/enquiry/EnquirySection";
import { JsonLd } from "@/components/seo/JsonLd";
import { Stats, Testimonials, CaseStudies } from "@/components/flagged/SocialProof";
import { tickerItems } from "@/content/categories";
import { homeFaqs } from "@/content/faqs";
import { faqJsonLd } from "@/lib/jsonld";

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="border-y border-rule py-6 md:py-8">
        <Marquee items={tickerItems} />
      </div>
      <WhoFor />
      <CategoryGrid />
      <ProcessTimeline />
      <DebtIsATool />
      <RiskSection />
      <OpenByDesign />
      {/* Flagged OFF until real, approved content exists (config/flags.ts). */}
      <Stats />
      <Testimonials />
      <CaseStudies />
      <FaqSection faqs={homeFaqs} />
      <EnquirySection n="09" />
      <ClosingCta />
      <JsonLd data={faqJsonLd(homeFaqs)} />
    </>
  );
}
