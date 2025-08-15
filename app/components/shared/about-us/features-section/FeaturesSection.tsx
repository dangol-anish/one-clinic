"use client";

import React, { useRef, useEffect } from "react";
import styled from "@emotion/styled";
import Image from "next/image";
import FeatureGrid from "../../feature-grid";
import FeatureButton from "../../feature-button";

// ====== Original styles preserved from OurCoreValues ======
const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: white;
  width: 100%;
`;

const Content = styled.div`
  background: white;
  width: 90%;
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    margin: 1em 0;
    gap: 1em;
  }
`;

const MainHeadlineSmall = styled.div`
  font-size: var(--font-h3-size);
  text-align: center;
  font-weight: var(--font-button-weight);

  @media (min-width: 768px) {
    display: block;
    font-size: var(--font-h1-size);
    line-height: 1.2;
    font-weight: var(--font-h1-weight);
    text-align: left;
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h1-size);
  }
`;

const Description = styled.div`
  color: var(--text-secondary);
  text-align: center;
  font-size: var(--font-small-text-size);

  @media (min-width: 768px) {
    display: block;
    font-size: var(--font-small-text-size);
    color: var(--text-secondary);
    width: 100%;
    line-height: 1.6;
    text-align: left;
  }
`;

const SoftPeachSpan = styled.span`
  color: var(--color-highlight) !important;
`;

const PrimaryDarkSpan = styled.span`
  color: var(--text-primary);
`;

const TextContainer = styled.div`
  color: var(--text-primary);
`;

// Props type
interface HeadlinePart {
  text: string;
  color: "softPeach" | "primaryDark";
}

interface FeatureSectionProps {
  headlineParts: HeadlinePart[];
  description?: string;
}

// ====== Component ======
export default function FeatureSection({
  headlineParts,
  description,
}: FeatureSectionProps) {
  
  // Render headline parts with proper styling
  const renderHeadline = () => {
    return headlineParts.map((part, index) => {
      if (part.color === "softPeach") {
        return <SoftPeachSpan key={index}>{part.text}</SoftPeachSpan>;
      } else {
        return <PrimaryDarkSpan key={index}>{part.text}</PrimaryDarkSpan>;
      }
    });
  };

  return (
    <Wrapper>
      <Content>
        <TextContainer>
          <MainHeadlineSmall>
            {renderHeadline()}
          </MainHeadlineSmall>

          {description && (
            <Description>
              {description}
            </Description>
          )}
        </TextContainer>

        <FeatureGrid />

        <FeatureButton />
      </Content>
    </Wrapper>
  );
}