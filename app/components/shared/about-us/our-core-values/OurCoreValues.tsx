"use client";

import React, { useRef, useEffect } from "react";
import styled from "@emotion/styled";
import Image from "next/image";
import TeamMemberOne from "@/public/meet-the-team/TeamMemberOne.svg";
import TeamMemberTwo from "@/public/meet-the-team/TeamMemberTwo.svg";
import TeamMemberThree from "@/public/meet-the-team/TeamMemberThree.svg";
import AboutUsCTAButtons from "../hero-container/cta-button/AboutUsCTAButtons";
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
  width: 90%;
  display: flex;
  flex-direction: column; 
  padding: 2em 0;
  gap: 1.5em;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) { 
    width: 90%;
    gap: 1em;
  }
`;

// Carousel container (hidden on large screens)
const CarouselContainer = styled.div`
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

  @media (min-width: 1024px) {
    display: none;
  }
`;

// Grid container (hidden on small screens)
// Grid container for large screens
const GridContainer = styled.div`
  display: none;

  @media (min-width: 1024px) {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr; /* Three columns */
    grid-template-rows: repeat(2, 1fr);
    gap: 2em;
    width: 100%;
  }
`;


const GridBox = styled.div<{ isEven: boolean }>`
  padding: 12px;
  border: 1px solid var(--Stroke, #F2EFF6);
  box-shadow: 0 2px 10px 0 #F2EFF6;
  border-radius: 12px;
  flex: 0 0 90%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  position: relative;
  overflow: hidden;
  height: 220px;
  gap: 8px;
  background: ${({ isEven }) => (isEven ? "var(--grid-box-alt-one)" : "var(--grid-box-alt-two)")};

  @media (min-width: 768px) {
    flex: 0 0 25%;
    height: 350px;
  }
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
    font-size: var(--font-h1half-size);
    line-height: 1.2;
    text-align: center;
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
  display: flex;
  flex-direction: column;
  align-items: center;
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


const BentoContainerTop = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr; /* Big box takes 2/3, small box takes 1/3 */
  gap: 16px; /* Space between boxes */
  width: 100%;
  height: 200px; /* Adjust as needed */
`;

const BigBoxTop = styled.div`
  background-color: #f8b400;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: bold;

  border-radius: 1em;
`;

const SmallBoxTop = styled.div`
  background-color: #4caf50;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: bold;
  
      border-radius: 1em;
`;

const BentoContainerDown = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr; /* Big box takes 2/3, small box takes 1/3 */
  gap: 16px; /* Space between boxes */
  width: 100%;
  height: 200px; /* Adjust as needed */
  
  
`;

const BigBoxDown = styled.div`
  background-color: #4caf50;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: bold;
  
      border-radius: 1em;
`;

const SmallBoxDown = styled.div`
  background-color: #f8b400;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: bold;
  
      border-radius: 1em;
`;

const BentoContainer = styled.div`

display: none;
 @media (min-width: 768px) {

width: 90%;
display: flex;
flex-direction: column;
gap: 1em;
}
`;


const BoxOne = styled.div`
border-radius: 12px;
background: var(--Foundation-Violet-violet-100, #D6CEE3);
box-shadow: 0 0 0 0 rgba(244, 255, 244, 0.10);
height: 100%;
padding: 1em;
display: flex;
flex-direction: column;
gap: 8px;
`;
const BoxTwo = styled.div`
border-radius: 12px;
background: #C5B0CD;
box-shadow: 0 0 0 0 rgba(244, 255, 244, 0.10);
height: 100%;
padding: 1em;
display: flex;
flex-direction: column;
gap: 8px;
`;
const BoxThree = styled.div`
border-radius: 12px;
background: #C5B0CD;
box-shadow: 0 0 0 0 rgba(244, 255, 244, 0.10);
height: 100%;
padding: 1em;
display: flex;
flex-direction: column;
gap: 8px;
`;
const BoxFour = styled.div`
border-radius: 12px;
background: var(--Foundation-Violet-violet-100, #D6CEE3);
box-shadow: 0 0 0 0 rgba(244, 255, 244, 0.10);
height: 100%;
padding: 1em;
display: flex;
flex-direction: column;
gap: 8px;
`;





// ====== Component ======
const OurCoreValues = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const teamMembers = [
    { src: CoreValueOne, name: "Compassion First", designation: "We believe every patient deserves to be treated with empathy, respect, and understanding. Our team listens carefully, ensuring your concerns are heard and valued. From the moment you walk in, we make your comfort our priority." },
    { src: CoreValueTwo, name: "Excellence in Care", designation: "We are dedicated to delivering top-quality care using proven techniques and advanced medical practices. Every procedure is carried out with precision and attention to detail." },
    { src: CoreValueThree, name: "Integrity & Trust", designation: "Honesty, transparency, and trust form the foundation of our clinic. We maintain clear communication so you always understand your options and outcomes." },
    { src: CoreValueFour, name: "Innovation in Treatment", designation: "We embrace modern technology and continuous learning to bring you the latest in medical advancements. By staying ahead, we ensure safer, faster, and more effective treatments. Innovation helps us deliver the results you deserve." },
  ];

  // Duplicate members for smooth infinite scroll (carousel only)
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
            <SoftPeachSpan>Our Core </SoftPeachSpan>
            <PrimaryDarkSpan>Values</PrimaryDarkSpan>
          </MainHeadlineSmall>

          <Description>
            Lorem ipsum dolor sit amet consectetur. Platea sed in velit pellentesque sodales sodales semper. Tempor donec mattis at varius aliquam quis tortor.
          </Description>
        </TextContainer>

        {/* Carousel for small screens */}
        <CarouselContainer ref={scrollRef}>
          {duplicatedMembers.map((member, index) => (
            <GridBox key={`carousel-${index}`} isEven={index % 2 === 0}>
              <GridIcon>
                <Image
                  src={member.src}
                  height={40}
                  width={40}
                  alt='core-value-icon'
                />
              </GridIcon>
              <GridTitle>{member.name}</GridTitle>
              <GridDescription>{member.designation}</GridDescription>
            </GridBox>
          ))}
        </CarouselContainer>


<BentoContainer>
  {/* Top Row: First Big, then Small */}
  <BentoContainerTop>
    <BigBoxTop>
      <BoxOne>
        <GridIcon>
           <Image
                  src={CoreValueOne}
                  height={40}
                  width={40}
                  alt='core-value-icon'
                />
                </GridIcon>
        <GridTitle>{teamMembers[0].name}</GridTitle>
        <GridDescription>{teamMembers[0].designation}</GridDescription>
      </BoxOne>
    </BigBoxTop>
    <SmallBoxTop>
      <BoxTwo>
        <GridIcon>
        <Image
                  src={CoreValueTwo}
                  height={40}
                  width={40}
                  alt='core-value-icon'
                />
                </GridIcon>
        <GridTitle>{teamMembers[1].name}</GridTitle>
        <GridDescription>{teamMembers[1].designation}</GridDescription>
      </BoxTwo>
    </SmallBoxTop>
  </BentoContainerTop>

  {/* Bottom Row: First Small, then Big */}
  <BentoContainerDown>
    <SmallBoxDown>
      <BoxThree>
          <GridIcon>
        <Image
                  src={CoreValueThree}
                  height={40}
                  width={40}
                  alt='core-value-icon'
                />
                </GridIcon>
        <GridTitle>{teamMembers[2].name}</GridTitle>
        <GridDescription>{teamMembers[2].designation}</GridDescription>
      </BoxThree>
    </SmallBoxDown>
    <BigBoxDown>
      <BoxFour>
          <GridIcon>
        <Image
                  src={CoreValueFour}
                  height={40}
                  width={40}
                  alt='core-value-icon'
                />
                </GridIcon>
        <GridTitle>{teamMembers[3].name}</GridTitle>
        <GridDescription>{teamMembers[3].designation}</GridDescription>
      </BoxFour>
    </BigBoxDown>
  </BentoContainerDown>
</BentoContainer>

     


      </Content>
    </Wrapper>
  );
};

export default OurCoreValues;