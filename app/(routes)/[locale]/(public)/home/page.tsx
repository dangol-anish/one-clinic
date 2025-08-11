"use client";
import { Navbar, TestimonialSection } from "@/app/components/shared";
import FooterSection from "@/app/components/shared/footer-section";
import HomeAppointment from "@/app/components/shared/home/home-appointment/HomeAppointment";
import HomeBanner from "@/app/components/shared/home/home-banner";
import HomeCallNow from "@/app/components/shared/home/home-call-now/HomeCallNow";
import HomeFAQ from "@/app/components/shared/home/home-faq/HomeFAQ";
import FeaturesSection from "@/app/components/shared/home/home-features/HomeFeatures";
import HomeFooter from "@/app/components/shared/home/home-footer/HomeFooter";
import HomeForm from "@/app/components/shared/home/home-form/HomeForm";
import HomeImpact from "@/app/components/shared/home/home-impact-section/HomeImpact";
import HomeManagement from "@/app/components/shared/home/home-management/HomeManagement";
import HomePlan from "@/app/components/shared/home/home-plan/HomePlan";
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
      <HomeAppointment /> 
      <HomePlan />
      <TestimonialSection/>
      <HomeFAQ/>
      <HomeForm/>
      <HomeFooter/>
    </LandingHome>
  );
};

// home appointment causing width issues

export default page;
