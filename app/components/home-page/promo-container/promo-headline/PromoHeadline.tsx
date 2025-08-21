"use client";

import React from "react";
import styled from "@emotion/styled";

interface PromoHeadlineProps {
  className?: string;
}

const HeadlineContainer = styled.div`
  display: flex;
  flex-direction: column;
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
`;

const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const MainHeadline = styled.h2`
  font-size: 34px;
  line-height: 1.3;
  font-weight: bold;

  @media (min-width: 1024px) {
    font-size: 2.5rem;
  }
`;

const SoftPeachSpan = styled.span`
  color: #f5917e !important;
`;

const PrimaryDarkSpan = styled.span`
  color: #352944 !important;
`;

const Description = styled.p`
  font-size: 16px;
  color: #8b8b8b;
  line-height: 1.6;
  max-width: 60%;
  margin: 0 auto;
`;

export default function PromoHeadline({ className = "" }: PromoHeadlineProps) {
  return (
    <HeadlineContainer className={className}>
      <ContentContainer>
        <MainHeadline>
          <SoftPeachSpan>Our Promise to you -</SoftPeachSpan>
          <br />
          <PrimaryDarkSpan>Why Trust Our Dermatology Clinic?</PrimaryDarkSpan>
        </MainHeadline>

        <Description>
          Lorem ipsum dolor sit amet consectetur. Platea sed in velit
          pellentesque sodales sodales semper. Tempor donec mattis at varius
          aliquam quis tortor.
        </Description>
      </ContentContainer>
    </HeadlineContainer>
  );
}
