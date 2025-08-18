

import React, { useRef, useEffect } from "react";
import styled from "@emotion/styled";
import Image from "next/image";
import FeatureGrid from "../../feature-grid";
import FeatureButton from "../../feature-button";
import ServiceFeatureGrid from "../health-section/ServiceFeatureGrid";
import EffectiveProductGrid from "./EffectiveProductGrid";

// ====== Original styles preserved from OurCoreValues ======
const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  width: 100%;

  background: red;
`;

const Content = styled.div`
   padding: 2em 0;

  width: 90%;
  display: flex;
  flex-direction: column; 
   padding: 2em 0;
     gap: 1.5em;

     align-items: center;
justify: content: center;
 background: blue;

 

  @media (max-width: 768px) { 
 width: 90%;

  gap: 1em;
  }

`;


const MainHeadlineSmall = styled.div`
  font-size: var(--font-h3-size);
  text-align: center;
  font-weight: var(--font-button-weight);

  @media (min-width: 768px) {
    display: block;
    font-size: var(--font-h1half-size);
    line-height: 1.2;

    text-align: center;
  }

  @media (min-width: 1024px) {
  }
`;

const Description = styled.div`
  color: var(--text-secondary);
  text-align: center;
  font-size: var(--font-small-text-size);

  @media (min-width: 768px) {
    display: block;
    font-size: var(--font-h4-size);
    color: var(--text-secondary);
    width: 70%;
    line-height: 1.6;
    text-align: center;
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
 background: green;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

// Props type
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

        <EffectiveProductGrid />

 
      </Content>
    </Wrapper>
  );
}
  