"use client";

import React from "react";
import styled from "@emotion/styled";
import HeroHeadline from "../hero-headline";
import CTAButtons from "../cta-buttons";

const SectionContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export default function HeroSection() {
  return (
    <SectionContainer>
      <HeroHeadline />
      <CTAButtons />
    </SectionContainer>
  );
}
