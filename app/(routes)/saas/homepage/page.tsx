"use client";

import dynamic from "next/dynamic";

const MainLayout = dynamic(() => import("../../../components/shared/main-layout"), {
  ssr: false,
});

import { HeroContainer } from "@/app/components/shared";
import {FeatureSection} from "@/app/components/shared";
import {PromoSection} from "@/app/components/shared";
import {SpecialistSection} from "@/app/components/shared";
import TestimonialSection from "@/app/components/shared/testimonial-section";
import {PromoBannerSection} from "@/app/components/shared";
import {FAQSection} from "@/app/components/shared";
import CTASection from "@/app/components/shared/cta-section/page";
import FooterSection from "@/app/components/shared/footer-section";
import SaasMainLayout from "@/app/components/saas/shared/main-layout/SaasMainLayout";

export default function Home() {
  return (
    <SaasMainLayout>
      <HeroContainer />
      <FeatureSection />
      <PromoSection />
      <SpecialistSection />
      <TestimonialSection />
      <PromoBannerSection />
      <FAQSection />
      <CTASection />
      <FooterSection />
    </SaasMainLayout>
  );
}
