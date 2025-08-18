"use client";

import React, { useRef, useEffect } from "react";
import styled from "@emotion/styled";
import Image from "next/image";
import TeamMemberOne from "@/public/meet-the-team/TeamMemberOne.svg";
import TeamMemberTwo from "@/public/meet-the-team/TeamMemberTwo.svg";
import TeamMemberThree from "@/public/meet-the-team/TeamMemberThree.svg";
import MeetTheTeamButton from "./MeetTheTeamButton";
import MeetTheTeamBig from "./MeetTheTeamBig";
import MeetTheTeamAnimation from "./MeetTheTeamAnimation";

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

  width: 80%;
  display: flex;

   padding: 2em 0;

flex-direction: row;
     align-items: center;
justify: content: center;

 

  @media (max-width: 768px) { 
  flex-direction: column;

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
  @media (min-width: 768px) {
    display: none;
  }
`;

const GridBox = styled.div`
  border: 1px solid var(--Stroke, #f2eff6);
  box-shadow: 0 2px 10px 0 #f2eff6;
  border-radius: 12px;
  flex: 0 0 80%;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: white;
  position: relative;
  overflow: hidden;
  height: 300px; /* Fixed height for consistent cards */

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

const GridTitle = styled.div`
  font-size: var(--font-title-size, 1.2rem);
  font-weight: var(--font-title-weight, 600);
  margin-bottom: 0.3em;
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

    text-align: left;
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

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: left;

  @media (min-width: 768px) {
    gap: 24px;


  }
`;

const AnimationContent = styled.span`
display: none;
  @media (min-width: 768px) {
    display: flex;
  }
`;


// ====== Component ======
const MeetTheTeam = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const teamMembers = [
    {
      src: TeamMemberOne,
      name: "Dr. Alice Smith",
      designation: "Dermatologist",
    },
    { src: TeamMemberTwo, name: "John Doe", designation: "Medical Assistant" },
    { src: TeamMemberThree, name: "Mary Johnson", designation: "Receptionist" },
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
            <SoftPeachSpan>Meet the </SoftPeachSpan>
            <PrimaryDarkSpan>Team</PrimaryDarkSpan>
          </MainHeadlineSmall>

          <Description>
            Our team brings together top dermatologists, medical assistants,
            receptionists, and lab technicians all working with a shared goal:
            exceptional patient care.
          </Description>

    
<MeetTheTeamBig />
  
          
        </TextContainer>
        <AnimationContent>
        <MeetTheTeamAnimation />
        </AnimationContent>

        {/* <MeetTheTeamButton /> */}

        <GridContainer ref={scrollRef}>
          {duplicatedMembers.map((member, index) => (
            <GridBox key={index}>
              <TeamImage src={member.src} alt={member.name} />
              <GradientOverlay />
              <TextOverlay>
                <GridTitle>{member.name}</GridTitle>
                <GridDescription>{member.designation}</GridDescription>
              </TextOverlay>
            </GridBox>
          ))}
        </GridContainer>
      </Content>
    </Wrapper>
  );
};

export default MeetTheTeam;
