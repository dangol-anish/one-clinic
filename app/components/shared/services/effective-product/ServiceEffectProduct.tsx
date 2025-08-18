"use client";

import React from "react";
import styled from "@emotion/styled";
import EffectiveProductGrid from "./EffectiveProductGrid";

// ====== Styles ======
const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  background: white;
  height: 60vh;

   @media (max-width: 768px) {
     height: 65vh;
  }
  
`;

const Content = styled.div`
  width: 90%;
  max-width: 1200px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5em;
  padding: 2em 0;

  @media (max-width: 768px) {
    gap: 1em;
  }
`;

const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  color: var(--text-primary);

`;

const MainHeadlineSmall = styled.div`
  font-size: var(--font-h3-size);
  text-align: center;
  font-weight: var(--font-button-weight);

  @media (min-width: 768px) {
    font-size: var(--font-h1half-size);
    line-height: 1.2;
  }
`;

const Description = styled.div`
  color: var(--text-secondary);
  text-align: center;
  font-size: var(--font-small-text-size);
  margin-top: 0.5em;

  @media (min-width: 768px) {
    font-size: var(--font-h4-size);
    width: 70%;
    line-height: 1.6;
  }
`;

const SoftPeachSpan = styled.span`
  color: var(--color-highlight) !important;
`;

const PrimaryDarkSpan = styled.span`
  color: var(--text-primary);
`;

// ====== Props ======
interface HeadlinePart {
  text: string;
  color: "softPeach" | "primaryDark";
}

interface ServiceEffectProductProps {
  headlineParts: HeadlinePart[];
  description?: string;
}

// ====== Component ======
export default function ServiceEffectProduct({
  headlineParts,
  description,
}: ServiceEffectProductProps) {
  const renderHeadline = () =>
    headlineParts.map((part, index) =>
      part.color === "softPeach" ? (
        <SoftPeachSpan key={index}>{part.text}</SoftPeachSpan>
      ) : (
        <PrimaryDarkSpan key={index}>{part.text}</PrimaryDarkSpan>
      )
    );

  return (
    <Wrapper>
      {/* Centered Text Content */}
      <Content>
        <TextContainer>
          <MainHeadlineSmall>{renderHeadline()}</MainHeadlineSmall>
          {description && <Description>{description}</Description>}
        </TextContainer>
      </Content>

      {/* Full-Width Grid / Carousel */}
      <EffectiveProductGrid />
    </Wrapper>
  );
}
