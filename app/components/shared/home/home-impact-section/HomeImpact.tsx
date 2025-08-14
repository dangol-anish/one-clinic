"use client";
import styled from "@emotion/styled";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import HomeImpactCards from "./home-impact-cards/HomeImpactCards";

interface CardData {
  id: number;
  title: string;
  description: string;
  badge: string;
  icon: string;
}

const Wrapper = styled.div`
  min-height: 70vh;
  border-radius: 50px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  color: black;
  gap: 1rem;

  @media (max-width: 768px) {
    border-radius: 20px;
    min-height: 70vh;
    gap: 0.75rem;
  }

  @media (max-width: 480px) {
    border-radius: 15px;
    min-height: 55vh;
    gap: 0.5rem;
  }
`;

const Text = styled.div`
  color: white;
  width: 60%;
  height: 100%;
  z-index: 999;
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    width: 90%;
  }
`;

const Heading = styled.h1`
  font-size: var(--font-h2-size); /* Mobile */
  line-height: 1.3;
  font-weight: var(--font-h1-weight);
  color: var(--color-black);
  padding-bottom: 0.5em;

  @media (min-width: 768px) {
    font-size: var(--font-h2-size); /* Tablet */
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h1half-size); /* Desktop */
  }
`;

const Description = styled.p`
  font-size: 20px;
  font-weight: 400;
  color: var(--text-secondary);

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;

const Content = styled.div`
  z-index: 1;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding-bottom: 2em;
  text-align: center;
  min-width: 80vw;
  max-height: 45vh;

  @media (max-width: 768px) {
    min-width: 95vw;
  }
`;

const CardsContainer = styled.div`
  display: grid;
  gap: 2rem;
  width: 100%;
  max-width: 1200px;
  align-items: center;
  grid-template-columns: repeat(4, 1fr);

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
    padding: 1em;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const MobileCarouselContainer = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: block;
    overflow: hidden;
    padding: 1em 0;
    width: 100%;
  }
`;

const CarouselTrack = styled(motion.div)`
  display: flex;
  gap: 1rem;
  padding-left: 1rem;
`;

const CarouselCard = styled.div`
  flex: 0 0 85%; /* Peek effect: shows ~15% of next card */
  border-radius: 16px;
  scroll-snap-align: start;
`;


const Highlight = styled.div`
  color: var(--highlight);
  display: inline; 
`;

const HomeImpact: React.FC = () => {
  const cards: CardData[] = [
    { 
      id: 1, 
      title: "Appointments Managed", 
      description: "Track appointments booked and managed through your platform", 
      badge: "+2500 Appointments", 
      icon: "card1.svg" 
    },
    { 
      id: 2, 
      title: "Active Patients", 
      description: "Monitor daily active patients engaging with your clinic", 
      badge: "+1800 Patients", 
      icon: "card2.svg" 
    },
    { 
      id: 3, 
      title: "Team Activity", 
      description: "View real-time team member activity and productivity", 
      badge: "+95% Efficiency", 
      icon: "card3.svg" 
    },
    { 
      id: 4, 
      title: "System Reliability", 
      description: "Track uptime and system performance metrics", 
      badge: "99.9% Uptime", 
      icon: "card4.svg" 
    }
  ];


  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
  const checkMobile = () => setIsMobile(window.innerWidth <= 768);
  checkMobile();
  window.addEventListener("resize", checkMobile);
  return () => window.removeEventListener("resize", checkMobile);
}, []);

 const [scrollDistance, setScrollDistance] = useState(0);


 useEffect(() => {
  if (isMobile) {
    setScrollDistance(-(cards.length - 1) * (window.innerWidth * 0.85 + 16));
  }
}, [isMobile, cards.length]);

  return (
    <Wrapper>
      <Content>
        <Text>
          <Heading>
            <Highlight>Our Impact in </Highlight>
             Real Time</Heading>
          <Description>
            Track the growth, engagement, and reliability of your clinic — from
            appointments booked to daily active patients and team activity.
          </Description>
        </Text>
      </Content>

      {/* Desktop/Tablet Grid */}
      <CardsContainer>
        {cards.map((card) => (
          <HomeImpactCards key={card.id} cardData={card} />
        ))}
      </CardsContainer>

      {/* Mobile Carousel */}
      {/* <MobileCarouselContainer>
        <CarouselTrack
          drag="x"
          dragConstraints={{ left: scrollDistance, right: 0 }}
          dragElastic={0.1}
          animate={
            isMobile
              ? { x: [0, scrollDistance] }
              : {}
          }
          transition={
            isMobile
              ? { duration: 20, ease: "linear", repeat: Infinity, repeatType: "reverse" }
              : {}
          }
        >
          {cards.map((card) => (
            <CarouselCard key={card.id}>
              <HomeImpactCards cardData={card} />
            </CarouselCard>
          ))}
        </CarouselTrack>
      </MobileCarouselContainer> */}

      {isMobile && (
  <MobileCarouselContainer>
    <CarouselTrack
      drag="x"
      dragConstraints={{ left: scrollDistance, right: 0 }}
      dragElastic={0.1}
      animate={{ x: [0, scrollDistance] }}
      transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
    >
      {cards.map((card) => (
        <CarouselCard key={card.id}>
          <HomeImpactCards cardData={card} />
        </CarouselCard>
      ))}
    </CarouselTrack>
  </MobileCarouselContainer>
)}

    </Wrapper>
  );
};

export default HomeImpact;



