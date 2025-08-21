"use client";

import dynamic from "next/dynamic";

const MainLayout = dynamic(
  () => import("../../../components/shared/main-layout/MainLayout"),
  {
    ssr: false,
  }
);

import FooterSection from "../../../components/home-page/footer-section/FooterSection";
import { MobileBottomBar } from "@/app/components/shared/sticky-bottom-bar/MobileBottomBar";
import HomeCallNow from "@/app/components/home/home-call-now/HomeCallNow";
import AboutUsFeatureSection from "@/app/components/about-us/features-section/FeaturesSection";
import AboutUsFAQSection from "@/app/components/about-us/faq-section/AboutUsFAQSection";
import AboutUsCTASection from "@/app/components/about-us/cta-section/AboutUsCTASection";
import ServicesHeroContainer from "@/app/components/services/hero-section/ServicesHeroContainer";
import ServiceHealthSection from "@/app/components/services/health-section/ServicesHealthSection";
import ServiceConsultingSection from "@/app/components/services/consulting-section/ServiceConsultingSection";
import ServiceEffectProduct from "@/app/components/services/effective-product/ServiceEffectProduct";
import LaboratoryService from "@/app/components/services/laboratory-service/LaboratoryService";
import { PromoBannerSection } from "@/app/components/shared";
import ClinicGrid from "@/app/components/gallery/clinic/ClinicGrid";
import TeamGrid from "@/app/components/gallery/team/TeamGrid";
import VideoCarousel from "@/app/components/gallery/video-carousel/VideoCarousel";
import ClinicHeadline from "@/app/components/gallery/clinic-headline/ClinicHeadline";
import GalleryHeroSection from "@/app/components/gallery/hero/GalleryHeroContainer";
import GalleryHeroContainer from "@/app/components/gallery/hero/GalleryHeroContainer";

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
      <ClinicHeadline />
      <ClinicGrid />
      <TeamGrid />
      <VideoCarousel />

      <HomeCallNow />
      <AboutUsCTASection />
      <FooterSection />

      <MobileBottomBar />
    </MainLayout>
  );
}
