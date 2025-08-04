"use client";

import React from "react";
import styled from "@emotion/styled";

interface HeroHeadlineProps {
  className?: string;
}

const HeadlineContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const MainHeadline = styled.h1`
  font-size: 2.5rem;
  line-height: 1.2;
  font-weight: bold;

  @media (min-width: 1024px) {
    font-size: 3rem;
  }
`;

const SoftPeachSpan = styled.span`
  color: #f5917e !important;
`;

const PrimaryDarkSpan = styled.span`
  color: #352944 !important;
`;

const Description = styled.p`
  font-size: 1.125rem;
  color: #8b8b8b;
  width: 100%;
  line-height: 1.6;
`;

export default function HeroHeadline({ className = "" }: HeroHeadlineProps) {
  return (
    <HeadlineContainer className={className}>
      <ContentContainer>
        <MainHeadline>
          <SoftPeachSpan>Expert Care</SoftPeachSpan>
          <PrimaryDarkSpan> for Your</PrimaryDarkSpan>
          <br />
          <PrimaryDarkSpan>Skin, Hair & Nails</PrimaryDarkSpan>
        </MainHeadline>

        <Description>
          Trust board-certified specialists for personalized, evidence-based
          treatments.
        </Description>
      </ContentContainer>
    </HeadlineContainer>
  );
}
