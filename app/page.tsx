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
    </MainLayout>
  );
}
