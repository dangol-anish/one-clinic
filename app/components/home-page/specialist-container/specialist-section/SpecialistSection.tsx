"use client";

import React from "react";
import styled from "@emotion/styled";
import SpecialistHeadline from "../specialist-headline/SpecialistHeadline";
import SpecialistGrid from "../specialist-grid/SpecialistGrid";
import SpecialistButton from "../specialist-button/SpecialistButton";

const BackgroundWrapper = styled.div`
  background-color: var(--color-white);
  display: flex;
  flex-direction: column;
  gap: 16px; /* smaller gap on mobile */
  padding: 16px 1em; /* mobile padding */

  /* Tablet (≥768px) */
  @media (min-width: 768px) {
    gap: 30px;
    padding: 24px 2em;
  }

  /* Desktop (≥1024px) */
  @media (min-width: 1024px) {
    gap: 40px;
    padding: 32px 4em;
  }
`;

const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  margin: 0 auto;
  gap: 0.5em;
`;
export default function SpecialistSection() {
  return (
    <BackgroundWrapper>
      <ContentContainer>
        <SpecialistHeadline />
        <SpecialistGrid />
        <SpecialistButton />
      </ContentContainer>
    </BackgroundWrapper>
  );
}
