"use client";

import React, { useRef, useEffect } from "react";
import styled from "@emotion/styled";
import Image from "next/image";
import LogoOne from "@/public/accreditations/LogoOne.svg";
import LogoTwo from "@/public/accreditations/LogoTwo.svg";
import LogoThree from "@/public/accreditations/LogoThree.svg";
import LogoFour from "@/public/accreditations/LogoFour.svg";
import LogoFive from "@/public/accreditations/LogoFive.svg";

import CoreValueOne from "@/public/our-core-values/CoreValueOne.svg";
import CoreValueTwo from "@/public/our-core-values/CoreValueTwo.svg";
import CoreValueThree from "@/public/our-core-values/CoreValueThree.svg";
import CoreValueFour from "@/public/our-core-values/CoreValueFour.svg";

// ====== Original styles preserved ======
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

const GridContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  gap: 1em;
  overflow-x: hidden;
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

const GridBox = styled.div<{ isEven: boolean }>`
 
  border-radius: 12px;
  flex: 0 0 40%;
  display: flex;
  justify-content: center;
  align-items: center;


  @media (min-width: 768px) {
    flex: 0 0 25%;
    height: 350px;
  }
`;

// New styled component for consistent logo sizing
const LogoContainer = styled.div`
  width: 80px;
  height: 80px;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  
  @media (min-width: 768px) {
    width: 120px;
    height: 120px;
  }
`;

const StyledImage = styled(Image)`
  max-width: 90%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
`;

const TeamImage = styled(Image)`
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
`;

const GradientOverlay = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 50%;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.8) 0%,
    rgba(0, 0, 0, 0.6) 30%,
    rgba(0, 0, 0, 0.3) 60%,
    transparent 100%
  );
  z-index: 2;
`;

const TextOverlay = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 1.5em 1em;
  z-index: 3;
  color: white;
`;

const GridDescription = styled.div`
  font-size: var(--font-small-text-size, 0.9rem);
  color: rgba(255, 255, 255, 0.9);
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

const GridIcon = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background: white;
  height: 32px;
  width: 32px;
  padding: 8px;
  border-radius: 9999px;
`;

const GridTitle = styled.div`
  font-size: var(--font-title-size);
  font-weight: var(--font-title-weight);
`;

// ====== Component ======
const AccreditationsAndCertifications = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const teamMembers = [
    { src: LogoOne, name: "Compassion First", designation: "We believe every patient deserves to be treated with empathy, respect, and understanding. Our team listens carefully, ensuring your concerns are heard and valued. From the moment you walk in, we make your comfort our priority." },
    { src: LogoTwo, name: "Excellence in Care", designation: "We are dedicated to delivering top-quality care using proven techniques and advanced medical practices. Every procedure is carried out with precision and attention to detail." },
    { src: LogoThree, name: "Integrity & Trust", designation: "Honesty, transparency, and trust form the foundation of our clinic. We maintain clear communication so you always understand your options and outcomes. ." },
    { src: LogoFour, name: "Innovation in Treatment", designation: "We embrace modern technology and continuous learning to bring you the latest in medical advancements. By staying ahead, we ensure safer, faster, and more effective treatments. Innovation helps us deliver the results you deserve." },
    { src: LogoFive, name: "Innovation in Treatment", designation: "We embrace modern technology and continuous learning to bring you the latest in medical advancements. By staying ahead, we ensure safer, faster, and more effective treatments. Innovation helps us deliver the results you deserve." },
  ];

  // Duplicate members for smooth infinite scroll
  const duplicatedMembers = [...teamMembers, ...teamMembers];

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let scrollAmount = 0;
    const speed = 0.3; // pixels per frame

    function smoothScroll() {
      if (!container) return;
      scrollAmount += speed;
      container.scrollLeft = scrollAmount;

      if (scrollAmount >= container.scrollWidth / 2) {
        scrollAmount = 0;
        container.scrollLeft = 0;
      }

      requestAnimationFrame(smoothScroll);
    }

    requestAnimationFrame(smoothScroll);
  }, []);

  return (
    <Wrapper>
      <Content>
        <TextContainer>
          <MainHeadlineSmall>
            <SoftPeachSpan>Accreditations And  </SoftPeachSpan>
            <PrimaryDarkSpan>Certifications</PrimaryDarkSpan>
          </MainHeadlineSmall>
        </TextContainer>

        <GridContainer ref={scrollRef}>
          {duplicatedMembers.map((member, index) => (
            <GridBox key={index} isEven={index % 2 === 0}>
              <LogoContainer>
                <StyledImage
                  src={member.src}
                  fill
                  alt={`${member.name} logo`}
                />
              </LogoContainer>
            </GridBox>
          ))}
        </GridContainer>
      </Content>
    </Wrapper>
  );
};

export default AccreditationsAndCertifications;