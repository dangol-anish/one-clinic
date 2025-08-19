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
import AboutUsFeatureSection from "@/app/components/shared/about-us/features-section/FeaturesSection";
import AboutUsFAQSection from "@/app/components/shared/about-us/faq-section/AboutUsFAQSection";
import AboutUsCTASection from "@/app/components/shared/about-us/cta-section/AboutUsCTASection";
import ServicesHeroContainer from "@/app/components/shared/services/hero-section/ServicesHeroContainer";
import ServiceHealthSection from "@/app/components/shared/services/health-section/ServicesHealthSection";
import ServiceConsultingSection from "@/app/components/shared/services/consulting-section/ServiceConsultingSection";
import ServiceEffectProduct from "@/app/components/shared/services/effective-product/ServiceEffectProduct";
import LaboratoryService from "@/app/components/shared/services/laboratory-service/LaboratoryService";
import { PromoBannerSection } from "@/app/components/shared";
import ClinicGrid from "@/app/components/shared/gallery/clinic/ClinicGrid";
import TeamGrid from "@/app/components/shared/gallery/team/TeamGrid";
import VideoCarousel from "@/app/components/shared/gallery/video-carousel/VideoCarousel";
import ClinicHeadline from "@/app/components/shared/gallery/clinic-headline/ClinicHeadline";
import GalleryHeroSection from "@/app/components/shared/gallery/hero/GalleryHeroContainer";
import GalleryHeroContainer from "@/app/components/shared/gallery/hero/GalleryHeroContainer";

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
      <GalleryHeroContainer />
      <ClinicHeadline/>
    <ClinicGrid/>
    <TeamGrid/>
    <VideoCarousel/>

      <HomeCallNow />
      <AboutUsCTASection />
      <FooterSection />

      <MobileBottomBar />
    </MainLayout>
  );
}
