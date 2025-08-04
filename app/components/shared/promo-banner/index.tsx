"use client";

import React, { useMemo } from "react";
import styled from "@emotion/styled";

interface PromoBannerProps {
  limitedText: string;
  mainHeadline: string;
  subHeadline: string;
  buttonText: string;
  imageSrc: string;
}

const BannerContainer = styled.div`
  width: 100%;
  background: #fffbf6;
  border-radius: 16px;
  padding: 50px 100px;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;

  &::before {
    content: "";
    position: absolute;
    top: -50px;
    right: -50px;
    width: 200px;
    height: 200px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    z-index: 1;
  }

  &::after {
    content: "";
    position: absolute;
    bottom: -30px;
    left: -30px;
    width: 150px;
    height: 150px;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 50%;
    z-index: 1;
  }
`;

const ContentSection = styled.div`
  flex: 1;
  z-index: 2;
  position: relative;
`;

const LimitedText = styled.div`
  font-size: 20px;
  font-weight: 600;
  color: #f59080;
  margin-bottom: 8px;
  letter-spacing: 0.5px;
`;

const MainHeadline = styled.h2`
  font-size: 54px;
  font-weight: 700;
  color: #2d3748;
  margin: 0 0 8px 0;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const SubHeadline = styled.p`
  font-size: 1.125rem;
  color: #718096;
  margin: 0 0 24px 0;
  line-height: 1.5;
`;

const CTAButton = styled.button`
  font-size: 16px;
  background: linear-gradient(90deg, #7c61a5 0%, #cfb4f9 100%);
  color: white;
  border-radius: 20px;
  padding: 10px 16px;
  font-weight: 500;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(107, 70, 193, 0.3);
  }
`;

const ImageSection = styled.div`
  flex-shrink: 0;
  z-index: 2;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const CircularImage = styled.div`
  width: 320px;
  height: 280px;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.15);
  position: relative;

  @media (max-width: 768px) {
    width: 240px;
    height: 210px;
  }

  @media (max-width: 480px) {
    width: 200px;
    height: 175px;
  }
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
`;

// Styled wrapper for each SVG instance
const SvgWrapper = styled.div<{ top: number; left: number }>`
  position: absolute;
  top: ${({ top }) => `${top}%`};
  left: ${({ left }) => `${left}%`};
  width: 60px;
  height: 60px;
  opacity: 0.6;
  pointer-events: none;
  z-index: 1;
  transform: translate(-50%, -50%);
`;

// SVG component
const DecorativeSvg = () => (
  <svg
    width="60"
    height="60"
    viewBox="0 0 60 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g opacity="0.6">
      <rect
        x="0.5"
        y="0.5"
        width="59"
        height="59"
        rx="29.5"
        fill="url(#paint0_linear_242_24637)"
      />
      <rect
        x="0.5"
        y="0.5"
        width="59"
        height="59"
        rx="29.5"
        stroke="url(#paint1_linear_242_24637)"
      />
    </g>
    <defs>
      <linearGradient
        id="paint0_linear_242_24637"
        x1="30"
        y1="0"
        x2="30"
        y2="60"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#FEE6D0" />
        <stop offset="1" stopColor="white" />
      </linearGradient>
      <linearGradient
        id="paint1_linear_242_24637"
        x1="60"
        y1="0"
        x2="-10.6532"
        y2="33.2855"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="white" />
        <stop offset="1" stopColor="#FFF8F1" />
      </linearGradient>
    </defs>
  </svg>
);

export default function PromoBanner({
  limitedText,
  mainHeadline,
  subHeadline,
  buttonText,
  imageSrc,
}: PromoBannerProps) {
  // Generate 4 random positions on mount (useMemo for stability)
  const svgPositions = useMemo(() => {
    const positions = [];
    for (let i = 0; i < 4; i++) {
      positions.push({
        top: Math.random() * 90 + 5, // between 5% and 95% to avoid edges
        left: Math.random() * 90 + 5,
      });
    }
    return positions;
  }, []);

  return (
    <BannerContainer>
      {svgPositions.map((pos, idx) => (
        <SvgWrapper key={idx} top={pos.top} left={pos.left}>
          <DecorativeSvg />
        </SvgWrapper>
      ))}
      <ContentSection>
        <LimitedText>{limitedText}</LimitedText>
        <MainHeadline>{mainHeadline}</MainHeadline>
        <SubHeadline>{subHeadline}</SubHeadline>
        <CTAButton>{buttonText}</CTAButton>
      </ContentSection>
      <ImageSection>
        <CircularImage>
          <Image src={imageSrc} alt="Cosmetic consultation" />
        </CircularImage>
      </ImageSection>
    </BannerContainer>
  );
}
