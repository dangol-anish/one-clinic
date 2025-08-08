"use client";
import { Navbar } from "@/app/components/shared";
import HomeBanner from "@/app/components/shared/home/home-banner";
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
    </LandingHome>
  );
};

export default page;
