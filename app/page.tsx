import {
  MainLayout,
  HeroContainer,
  FeatureSection,
  PromoSection,
} from "./components/shared";

export default function Home() {
  return (
    <MainLayout>
      <HeroContainer />
      <FeatureSection />
      <PromoSection />
    </MainLayout>
  );
}
