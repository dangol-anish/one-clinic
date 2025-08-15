"use client";

import dynamic from "next/dynamic";

const MainLayout = dynamic(
  () => import("../../../components/shared/main-layout"),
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
import CTASection from "../../../components/shared/cta-section/page";
import FooterSection from "../../../components/shared/footer-section";
import AppSection from "../../../components/shared/app-section/AppSection";
import { MobileBottomBar } from "@/app/components/shared/sticky-bottom-bar/MobileBottomBar";
import HomeCallNow from "@/app/components/shared/home/home-call-now/HomeCallNow";
import AboutHeroContainer from "@/app/components/shared/about-us/hero-container/AboutHeroContainer";
import WhoWeAre from "@/app/components/shared/about-us/who-we-are/WhoWeAre";
import ImpactSection from "@/app/components/shared/about-us/impact-section/ImpactSection";
import MeetTheTeam from "@/app/components/shared/about-us/meet-the-team/MeetTheTeam";
import OurCoreValues from "@/app/components/shared/about-us/our-core-values/OurCoreValues";
import AccreditationsAndCertifications from "@/app/components/shared/about-us/accreditations-and-certificates/AccreditationsAndCertificates";

export default function Home() {
  type HeadlinePart = {
    text: string;
    color: "softPeach" | "primaryDark";
  };

  // Example headline parts
  const headlineParts: HeadlinePart[] = [
    { text: "Related ", color: "softPeach" },
    { text: "Treatments", color: "primaryDark" },
  ];

  const description: string =
    "Lorem ipsum dolor sit amet consectetur. Platea sed in velit pellentesque sodales sodales semper. Tempor donec mattis at varius aliquam quis tortor.";

  return (
    <MainLayout>
      <AboutHeroContainer />
      <WhoWeAre />
      <ImpactSection />
      <MeetTheTeam/>
      <OurCoreValues/>
      <AccreditationsAndCertifications/>
      <FeatureSection headlineParts={headlineParts} description={description} />

      <FAQSection />

      <HomeCallNow />
      <CTASection />
      <FooterSection />

      <MobileBottomBar />
    </MainLayout>
  );
}
