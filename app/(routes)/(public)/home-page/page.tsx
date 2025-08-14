
"use client";

import dynamic from "next/dynamic";

const MainLayout = dynamic(() => import("../../../components/shared/main-layout"), {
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
} from "../../../components/shared";
import CTASection from "../../../components/shared/cta-section/page";
import FooterSection from "../../../components/shared/footer-section";
import AppSection from "../../../components/shared/app-section/AppSection";
import { MobileBottomBar } from "@/app/components/shared/sticky-bottom-bar/MobileBottomBar";
import HomeCallNow from "@/app/components/shared/home/home-call-now/HomeCallNow";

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
      <AppSection />
<HomeCallNow />
<CTASection/>
      <FooterSection />
    
            <MobileBottomBar />

    </MainLayout>
  );
}