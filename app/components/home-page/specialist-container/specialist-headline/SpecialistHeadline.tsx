"use client";

import React from "react";
import styled from "@emotion/styled";

interface SpecialistHeadlineProps {
  className?: string;
}

const HeadlineContainer = styled.div`
  display: flex;
  flex-direction: column;
  text-align: center;
  min-width: 100%;
  margin: 0 auto;
  
`;

const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

`;

const MainHeadline = styled.h2`
  font-size: var(--font-h3-size); /* Mobile */
  line-height: 1.3;
font-weight: var(--font-button-weight);

  min-width: 100%;
  text-align: left;
  

  @media (min-width: 768px) {
    font-size: var(--font-h2-size); ; /* Tablet */
      text-align: center;
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h1half-size); /* Desktop */
  }
`;

const SoftPeachSpan = styled.span`
  color: var(--color-highlight) !important;
`;

const PrimaryDarkSpan = styled.span`
  color: var(--text-primary) !important;
`;


const Description = styled.p`
  display: none;
  color: var(--text-secondary);
  line-height: 1.6;
  max-width: 90%;
  margin: 0 auto;
  text-align: center;
  padding: 0 12px;
  font-size: var(--font-h4-size);

  @media (min-width: 768px) {
   display: flex;
    font-size: var(--font-h4-size);
    max-width: 70%;
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h4-size);
    max-width: 80%;

  }
`;

export default function SpecialistHeadline({
  className = "",
}: SpecialistHeadlineProps) {
  return (
    <HeadlineContainer className={className}>
      <ContentContainer>
        <MainHeadline>
          <SoftPeachSpan>Meet Our</SoftPeachSpan>
          <PrimaryDarkSpan> Specialists</PrimaryDarkSpan>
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
