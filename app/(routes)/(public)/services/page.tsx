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
import ServicesHeroContainer from "@/app/components/shared/services/hero-section/ServicesHeroContainer";
import ServiceHealthSection from "@/app/components/shared/services/health-section/ServicesHealthSection";
import ServiceConsultingSection from "@/app/components/shared/services/consulting-section/ServiceConsultingSection";
import ServiceEffectProduct from "@/app/components/shared/services/effective-product/ServiceEffectProduct";
import LaboratoryService from "@/app/components/shared/services/laboratory-service/LaboratoryService";
import { PromoBannerSection } from "@/app/components/shared";

export default function Home() {
  type HeadlinePart = {
    text: string;
    color: "softPeach" | "primaryDark";
  };

  // Example headline parts
  const headlineParts: HeadlinePart[] = [
    { text: "Featured ", color: "softPeach" },
    { text: "Services", color: "primaryDark" },
  ];

  const description: string =
    "Lorem ipsum dolor sit amet consectetur. Platea sed in velit pellentesque sodales sodales semper. Tempor donec mattis at varius aliquam quis tortor.";

  const serviceHeadlineParts: HeadlinePart[] = [
    { text: "Services For ", color: "softPeach" },
    { text: "Your Health", color: "primaryDark" },
  ];

  const serviceDescription: string =
    "Lorem ipsum dolor sit amet consectetur. Platea sed in velit pellentesque sodales sodales semper. Tempor donec mattis at varius aliquam quis tortor.";



  const effectiveProductHeadlineParts: HeadlinePart[] = [
    { text: "Most Effective  ", color: "softPeach" },
    { text: "Products", color: "primaryDark" },
  ];

  const effectiveProductDescription: string =
    "Lorem ipsum dolor sit amet consectetur. Platea sed in velit pellentesque sodales sodales semper. Tempor donec mattis at varius aliquam quis tortor.";


  return (
    <MainLayout>
      <ServicesHeroContainer />
      <ServiceHealthSection
        headlineParts={serviceHeadlineParts}
        description={serviceDescription}
      />

  

      <AboutUsFeatureSection
        headlineParts={headlineParts}
        description={description}
      />

          <ServiceConsultingSection />

            <ServiceEffectProduct
        headlineParts={effectiveProductHeadlineParts}
        description={effectiveProductDescription}
      />
      <LaboratoryService />
      <PromoBannerSection/>
      <AboutUsFAQSection />
      <HomeCallNow />
      <AboutUsCTASection />
      <FooterSection />

      <MobileBottomBar />
    </MainLayout>
  );
}
