"use client";

import React from "react";
import styled from "@emotion/styled";

// Type for each colored span in the headline
interface HeadlinePart {
  text: string;
  color: "softPeach" | "primaryDark"; // you can extend with more colors
}

interface FeatureHeadlineProps {
  className?: string;
  headlineParts: HeadlinePart[]; // dynamic array of headline spans
  description?: string;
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
  font-size: var(--font-h3-size);
  line-height: 1.3;
    font-weight: var(--font-button-weight);
  min-width: 100%;
  text-align: left;

  @media (min-width: 768px) {
    font-size: var(--font-h2-size);
    text-align: center;
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h1half-size);
    text-align: center;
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

export default function FeatureHeadline({
  className = "",
  headlineParts,
  description,
}: FeatureHeadlineProps) {
  return (
    <HeadlineContainer className={className}>
      <ContentContainer>
        <MainHeadline>
          {headlineParts.map((part, index) => {
            if (part.color === "softPeach") {
              return <SoftPeachSpan key={index}>{part.text} </SoftPeachSpan>;
            }
            return <PrimaryDarkSpan key={index}>{part.text}</PrimaryDarkSpan>;
          })}
        </MainHeadline>

        {description && <Description>{description}</Description>}
      </ContentContainer>
    </HeadlineContainer>
  );
}
