"use client";

import dynamic from "next/dynamic";

import styled from "@emotion/styled";
import BackButton from "@/app/components/shared/service-detail-page/BackButton";
import ImageSection from "@/app/components/shared/service-detail-page/ImageSection";
import HeadingSection from "@/app/components/shared/service-detail-page/heading-section/HeadingSection";
import WhatWeOffer from "@/app/components/shared/service-detail-page/heading-section/WhatWeOffer";
import SpecializedDoctor from "@/app/components/shared/service-detail-page/heading-section/SpecializedDoctor";

import DescriptionNav from "@/app/components/shared/service-detail-page/description-section/DescriptionNav";
import FeatureSection from "@/app/components/shared/about-us/features-section/FeaturesSection";
import FAQSection from "@/app/components/shared/about-us/faq-section/AboutUsFAQSection";
import HomeCallNow from "@/app/components/shared/home/home-call-now/HomeCallNow";
import AboutUsCTASection from "@/app/components/shared/about-us/cta-section/AboutUsCTASection";
import FooterSection from "@/app/components/shared/footer-section";
import ButtonSection from "@/app/components/shared/service-detail-page/button-section/ButtonSection";
import DesktopContent from "@/app/components/shared/service-detail-page/heading-section/DesktopContent";
import MainLayoutDetails from "@/app/components/shared/main-layout-details";
import NavbarWhite from "@/app/components/shared/navbar/NavbarWhite";
import ServiceCallNow from "@/app/components/shared/service-detail-page/call-now/ServiceCallNow";
import DoctorBanner from "@/app/components/shared/doctor/doctor-banner/DoctorBanner";
import DoctorGrid from "@/app/components/shared/doctor/doctor-grid/DoctorGrid";
import DoctorSpecialist from "@/app/components/shared/doctor/doctor-specialist/DoctorSpecialist";
import DiscussionSection from "@/app/components/shared/doctor/doctor-discussion/DiscussionSection";

const Layout = styled.div`
  background: white;
  margin: 0;

  position: relative;

  @media (max-width: 768px) {
    min-height: 100vh;
    padding: 1em 0;
    padding-bottom: 0px;
  }
`;

const HeadingLayout = styled.div`
  display: block;
  @media (min-width: 768px) {
    display: none;
  }
`;

const HeadingLayoutDesktop = styled.div`
  display: none;
  @media (min-width: 768px) {
    display: block;

    display: flex;
    justify-content: center;
  }
`;

const MainLayout = dynamic(
  () => import("../../../components/shared/main-layout"),
  {
    ssr: false,
  }
);

export default function Home() {
  type HeadlinePart = {
    text: string;
    color: "softPeach" | "primaryDark";
  };

  const headlineParts: HeadlinePart[] = [
    { text: "Our specialized ", color: "softPeach" },
    { text: "Treatments", color: "primaryDark" },
  ];

  return (
    <MainLayoutDetails>
      <Layout>
        <NavbarWhite />

        <BackButton />
        <DoctorBanner />
        <DoctorGrid />
<DoctorSpecialist />
        <DiscussionSection/>

        <FAQSection />
        <HomeCallNow />
        <AboutUsCTASection />
        <FooterSection />
        <ButtonSection />
      </Layout>
    </MainLayoutDetails>
  );
}
