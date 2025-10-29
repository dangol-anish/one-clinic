"use client";

import dynamic from "next/dynamic";

const MainLayout = dynamic(
  () => import("../../../components/shared/main-layout/MainLayout"),
  {
    ssr: false,
  }
);

import AboutUsCTASection from "@/app/components/about-us/cta-section/AboutUsCTASection";
import ClinicHeadline from "@/app/components/gallery/clinic-headline/ClinicHeadline";
import ClinicGrid from "@/app/components/gallery/clinic/ClinicGrid";
import GalleryHeroContainer from "@/app/components/gallery/hero/GalleryHeroContainer";
import TeamGrid from "@/app/components/gallery/team/TeamGrid";
import VideoCarousel from "@/app/components/gallery/video-carousel/VideoCarousel";
import HomeCallNow from "@/app/components/home/home-call-now/HomeCallNow";
import { MobileBottomBar } from "@/app/components/shared/sticky-bottom-bar/MobileBottomBar";
import FooterSection from "../../../components/home-page/footer-section/FooterSection";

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
