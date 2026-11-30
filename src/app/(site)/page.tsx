import { Hero } from "@/components/Hero";
import { CtaBand, FeaturedWork, Highlights, PricingPreview, ServicesPreview, StackMarquee } from "@/components/Sections";
import { caseStudies, moreProjects } from "@/lib/data";

export default function Home() {
  const liveCount = caseStudies.length + moreProjects.length;
  return (
    <>
      <Hero liveCount={liveCount} />
      <StackMarquee />
      <ServicesPreview />
      <FeaturedWork />
      <PricingPreview />
      <Highlights liveCount={liveCount} />
      <div className="pt-24 sm:pt-32">
        <CtaBand />
      </div>
    </>
  );
}
