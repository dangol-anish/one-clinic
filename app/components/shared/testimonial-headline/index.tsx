"use client";

import React from "react";
import styled from "@emotion/styled";

interface TestimonialHeadlineProps {
  className?: string;
}

const HeadlineContainer = styled.div`
  display: flex;
  flex-direction: column;
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
  padding-top: 1em;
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

  @media (max-width: 1024px) {
    font-size: 28px;
  }

  @media (max-width: 768px) {
    font-size: 24px;
  }

  @media (max-width: 480px) {
    font-size: 18px;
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
  max-width: 100%;
  margin: 0 auto;

  @media (max-width: 768px) {
    font-size: 14px;
    margin-bottom: 16px;
    line-height: 1.4;
  }

  @media (max-width: 480px) {
    font-size: 12px;
    margin-bottom: 12px;
    line-height: 1.3;
      max-width: 60%;
  }
`;

export default function TestimonialHeadline({
  className = "",
}: TestimonialHeadlineProps) {
  return (
    <HeadlineContainer className={className}>
      <ContentContainer>
        <MainHeadline>
          <SoftPeachSpan>Life - Changing Results,</SoftPeachSpan>
          <PrimaryDarkSpan> Real Stories</PrimaryDarkSpan>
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
