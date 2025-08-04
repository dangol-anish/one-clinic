import {
  MainLayout,
  HeroContainer,
  FeatureSection,
  PromoSection,
  SpecialistSection,
  TestimonialSection,
} from "./components/shared";

export default function Home() {
  return (
    <MainLayout>
      <HeroContainer />
      <FeatureSection />
      <PromoSection />
      <SpecialistSection />
      <TestimonialSection />
    </MainLayout>
  );
}
