"use client";

import dynamic from "next/dynamic";

const MainLayout = dynamic(() => import("./components/shared/main-layout"), {
  ssr: false,
});

import {
  HeroContainer,
  FeatureSection,
  PromoSection,
  SpecialistSection,
  TestimonialSection,
  PromoBannerSection,
  FAQSection,
} from "./components/shared";
import CTASection from "./components/shared/cta-section/page";
import FooterSection from "./components/shared/footer-section";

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
      <FooterSection />
    </MainLayout>
  );
}
