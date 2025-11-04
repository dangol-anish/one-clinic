"use client";
import { TestimonialSection } from "@/app/components/shared";
// import FooterSection from "@/app/components/shared/footer-section";
import HomeAppointment from "@/app/components/home/home-appointment/HomeAppointment";
import HomeBanner from "./components/home/home-banner/HomeBanner";
import HomeCallNow from "@/app/components/home/home-call-now/HomeCallNow";
import HomeFAQ from "@/app/components/home/home-faq/HomeFAQ";
import FeaturesSection from "@/app/components/home/home-features/HomeFeatures";
import HomeFooter from "@/app/components/home/home-footer/HomeFooter";
import HomeForm from "@/app/components/home/home-form/HomeForm";
import HomeImpact from "@/app/components/home/home-impact-section/HomeImpact";
import HomeManagement from "@/app/components/home/home-management/HomeManagement";
import HomePlan from "@/app/components/home/home-plan/HomePlan";
import HomeNavbar from "@/app/components/home/navbar";
import styled from "@emotion/styled";
import React from "react";

const LandingHome = styled.div`
  min-height: 80vh;
  background: white;
`;

const page = () => {
  return (
    <LandingHome>
      <HomeNavbar />
      <HomeBanner />
      <HomeCallNow />
      <HomeImpact />
      <section id="features">
        <FeaturesSection />
      </section>
      <HomeManagement />
      <section id="how-it-works">
        <HomeAppointment />
      </section>
      <section id="pricing">
        <HomePlan />
      </section>
      <TestimonialSection />
      <section id="faqs">
        <HomeFAQ />
      </section>
      <section id="contact">
        <AddAppointmentForm />
      </section>
      <HomeFooter />
    </LandingHome>
  );
};

// home appointment causing width issues

export default page;
