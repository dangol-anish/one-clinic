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

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 30px 20px;
  }
`;

const ContentSection = styled.div`
  flex: 1;
  z-index: 2;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1em;

  @media (max-width: 768px) {
    width: 100%;
    padding: 0;
    margin-top: 0;
    gap: 0.3em;
    justify-content: flex-start;
    align-items: flex-start;
  }
`;

const LimitedText = styled.div`
  font-size: var(--font-small-text-size);
  font-weight: var(--font-h3-weight);
  color: var(--color-highlight);

  letter-spacing: 0.5px;
  z-index: 2;
  text-align: left;

  @media (min-width: 768px) {
    font-size: var(--font-h2-size); /* Tablet */
    text-align: left;
  }
`;

const MainHeadline = styled.h2`
  font-size: var(--font-h3-size);
  line-height: 1.3;
  font-weight: var(--font-button-weight);
  text-align: left;

  @media (min-width: 768px) {
    font-size: var(--font-h2-size); /* Tablet */
    text-align: left;
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h1half-size); /* Desktop */
  }
`;

const SubHeadline = styled.p`
  color: var(--text-secondary);
  text-align: left;
  font-size: var(--font-small-text-size);

  @media (min-width: 768px) {
    display: block;
    font-size: var(--font-tite-size);
    color: var(--text-secondary);
    width: 100%;
    line-height: 1.6;
    text-align: left;
    text-align: left;
  }
`;

const CTAButton = styled.button`
  font-size: var(--font-button-size); /* fixed typo */
  background: var(--btn-primary-bg);
  color: white;
  border-radius: 20px;
  padding: 10px 16px;
  font-weight: var(--font-h1-weight);
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;

  display: inline-block;
  width: auto;
  align-self: flex-start; /* prevent flex column from stretching it */

  border: 1px solid var(--color-primary);

  &:hover {
    border: 1px solid var(--color-primary);
    background: transparent;
    color: var(--color-primary);
  }
  @media (max-width: 768px) {
    display: inline-block;
    width: auto; /* keep it from expanding on mobile */
    max-width: none;
  }
`;

const ImageSection = styled.div`
  flex-shrink: 0;
  z-index: 2;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    order: -1; /* move image above text on small screens */
    margin-bottom: 16px;
  }
`;

const CircularImage = styled.div`
  width: 320px;
  height: 280px;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.15);
  position: relative;
  background: var(--color-white);

  @media (max-width: 1024px) {
    width: 280px;
    height: 248px;
  }

  @media (max-width: 768px) {
    width: 80%;
    max-width: 320px;
    height: auto;
    aspect-ratio: 320 / 280;
  }

  @media (max-width: 480px) {
    width: 90%;
  }
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
`;

/* Styled wrapper for each SVG instance */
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

/* Decorative SVG */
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
        <stop stopColor="var(--color-secondary)" />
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
        <stop offset="1" stopColor="var(--color-white)" />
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
  const svgPositions = useMemo(
    () => [
      { top: 15, left: 10 },
      { top: 25, left: 85 },
      { top: 75, left: 15 },
      { top: 85, left: 80 },
    ],
    []
  );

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
