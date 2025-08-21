"use client";

import dynamic from "next/dynamic";

const MainLayout = dynamic(
  () => import("../../../components/shared/main-layout/MainLayout"),
  {
    ssr: false,
  }
);

import {
  HeroContainer,
  FeatureSection,
  PromoSection,
  SpecialistSection,
  TestimonialSection,
  PromoBannerSection,
  FAQSection,
} from "../../../components/shared";
import CTASection from "@/app/components/home-page/cta-container/cta-section/CTASection";
import FooterSection from "../../../components/home-page/footer-section/FooterSection";
import AppSection from "../../../components/home-page/app-container/app-section/AppSection";
import { MobileBottomBar } from "@/app/components/shared/sticky-bottom-bar/MobileBottomBar";
import HomeCallNow from "@/app/components/home/home-call-now/HomeCallNow";

export default function Home() {
  type HeadlinePart = {
    text: string;
    color: "softPeach" | "primaryDark";
  };

  // Example headline parts
  const headlineParts: HeadlinePart[] = [
    { text: "Our Specialized ", color: "softPeach" },
    { text: "Treatments", color: "primaryDark" },
  ];

  const description: string =
    "Lorem ipsum dolor sit amet consectetur. Platea sed in velit pellentesque sodales sodales semper. Tempor donec mattis at varius aliquam quis tortor.";

  return (
    <MainLayout>
      <HeroContainer />
      <FeatureSection headlineParts={headlineParts} description={description} />
      <PromoSection />
      <SpecialistSection />
      <TestimonialSection />
      <PromoBannerSection />
      <FAQSection />
      <AppSection />
      <HomeCallNow />
      <CTASection />
      <FooterSection />

      <MobileBottomBar />
    </MainLayout>
  );
}
