import {
  MainLayout,
  HeroContainer,
  FeatureSection,
  PromoSection,
  SpecialistSection,
  TestimonialSection,
  PromoBannerSection,
  FAQSection,
} from "./components/shared";
import CTASection from "./components/shared/cta-section/page";

export default function Home() {
  return (
    <MainLayout>
      <HeroContainer />
      <FeatureSection />
      <PromoSection />
      <SpecialistSection />
      <TestimonialSection />
      <PromoBannerSection />
      <FAQSection />
      <CTASection />
    </MainLayout>
  );
}
