"use client";
import { Navbar } from "@/app/components/shared";
import HomeBanner from "@/app/components/shared/home/home-banner";
import HomeCallNow from "@/app/components/shared/home/home-call-now/HomeCallNow";
import FeaturesSection from "@/app/components/shared/home/home-features/HomeFeatures";
import HomeImpact from "@/app/components/shared/home/home-impact-section/HomeImpact";
import HomeManagement from "@/app/components/shared/home/home-management/HomeManagement";
import HomeNavbar from "@/app/components/shared/home/navbar";
import styled from "@emotion/styled";
import React from "react";

const LandingHome = styled.div`
  min-height: 100vh;
  background: white;
`;

const page = () => {
  return (
    <LandingHome>
      <HomeNavbar />
      <HomeBanner />
      <HomeCallNow />
      <HomeImpact />
      <FeaturesSection />
      <HomeManagement />
    </LandingHome>
  );
};

export default page;
