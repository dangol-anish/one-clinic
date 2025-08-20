"use client";

import dynamic from "next/dynamic";

const MainLayout = dynamic(
  () => import("../../../components/shared/main-layout"),
  {
    ssr: false,
  }
);

import FooterSection from "../../../components/shared/footer-section";
import { MobileBottomBar } from "@/app/components/shared/sticky-bottom-bar/MobileBottomBar";
import HomeCallNow from "@/app/components/shared/home/home-call-now/HomeCallNow";
import AboutHeroContainer from "@/app/components/shared/about-us/hero-container/AboutHeroContainer";
import WhoWeAre from "@/app/components/shared/about-us/who-we-are/WhoWeAre";
import ImpactSection from "@/app/components/shared/about-us/impact-section/ImpactSection";
import MeetTheTeam from "@/app/components/shared/about-us/meet-the-team/MeetTheTeam";
import OurCoreValues from "@/app/components/shared/about-us/our-core-values/OurCoreValues";
import AccreditationsAndCertifications from "@/app/components/shared/about-us/accreditations-and-certificates/AccreditationsAndCertificates";
import AboutUsFeatureSection from "@/app/components/shared/about-us/features-section/FeaturesSection";
import AboutUsFAQSection from "@/app/components/shared/about-us/faq-section/AboutUsFAQSection";
import AboutUsCTASection from "@/app/components/shared/about-us/cta-section/AboutUsCTASection";
import ContactHeroContainer from "@/app/components/shared/contact-us/ContactHeroContainer";
import ContactHeadline from "@/app/components/shared/contact-us/contact-headline/ContactHeadline";
import ContactForm from "@/app/components/shared/contact-us/contact-form/ContactForm";
import MapImage from "@/public/contact-us/map.svg"
import { PromoBannerSection } from "@/app/components/shared";
import Image from "next/image";
import MapImageSection from "@/app/components/shared/contact-us/map-image/MapImage";

export default function Home() {
  type HeadlinePart = {
    text: string;
    color: "softPeach" | "primaryDark";
  };

  // Example headline parts
  const headlineParts: HeadlinePart[] = [
    { text: "Who we ", color: "softPeach" },
    { text: "Are", color: "primaryDark" },
  ];

  const description: string =
    "Lorem ipsum dolor sit amet consectetur. Platea sed in velit pellentesque sodales sodales semper. Tempor donec mattis at varius aliquam quis tortor.";

  return (
    <MainLayout>
      <ContactHeroContainer />
        <ContactHeadline/>
        <ContactForm/>
        <PromoBannerSection/>
      <AboutUsFAQSection />
  <MapImageSection/>




      <HomeCallNow />
      <AboutUsCTASection />
      <FooterSection />

      <MobileBottomBar />
    </MainLayout>
  );
}
