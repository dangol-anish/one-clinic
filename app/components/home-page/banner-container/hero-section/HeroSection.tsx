"use client";

import React from "react";
import styled from "@emotion/styled";
import HeroHeadline from "../hero-headline/HeroHeadline";
import CTAButtons from "../cta-buttons/CTAButtons";

const SectionContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;

  align-items: center;
  width: 100%;
`;

export default function HeroSection() {
  return (
    <SectionContainer>
      <HeroHeadline />
      <CTAButtons />
    </SectionContainer>
  );
}
