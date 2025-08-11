"use client";
import styled from "@emotion/styled";
import React, { useState } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import HomeImpactCards from "./home-impact-cards/HomeImpactCards";

interface CardData {
  id: number;
  title: string;
  description: string;
  badge: string;
  icon: string;
}

interface IndicatorProps {
  active: boolean;
}

const Wrapper = styled.div`

  min-height: 70vh;
  margin: 0 2vw;
  border-radius: 50px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  color: black;
  gap: 1rem;

  /* Mobile responsiveness */
  @media (max-width: 768px) {
    margin: 0 4vw;        /* slightly more breathing room */
    border-radius: 20px;  /* smaller radius for mobile */
    min-height: 70vh;     /* reduce height for small screens */
    gap: 0.75rem;         /* tighter spacing */
  }

  @media (max-width: 480px) {
    margin: 0 6vw;
    border-radius: 15px;
    min-height: 55vh;     /* let height adapt to content */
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
  font-size: 28px;
  font-weight: 600;
  color: var(--heading);
  
  @media (max-width: 768px) {
    font-size: 24px;
  }
`;

const Description = styled.p`
  font-size: 20px;
  font-weight: 400;
  color: var(--description);
  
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
  padding: 2rem;
  text-align: center;
  min-width: 80vw;
  max-height: 45vh;
  
  @media (max-width: 768px) {
    padding: 1rem;
    min-width: 95vw;
  }
`;

const CardsContainer = styled.div`
  display: grid;
  gap: 2rem;
  width: 100%;
  max-width: 1200px;
  align-items: center;

  
  /* Large screens: 4 cards per row */
  grid-template-columns: repeat(4, 1fr);
  
  /* Medium screens: 2 cards per row */
  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
  
  /* Small/Mobile screens: Hide grid, show carousel */
  @media (max-width: 768px) {
    display: none;
    
  }
`;

const MobileCarouselContainer = styled.div`
  display: none;
  width: 100%;
  max-width: 350px;
  position: relative;
  overflow: hidden;
  height: 33vh;


  @media (max-width: 768px) {
  display: block;
    max-width: 100%;
    height: 40vh;
  }
`;


const CarouselWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 400px;
`;

// const SwipeIndicators = styled.div`
//   display: flex;
//   justify-content: center;
//   gap: 8px;
//   margin-top: 1rem;
// `;

// const Indicator = styled.div<IndicatorProps>`
//   width: 8px;
//   height: 8px;
//   border-radius: 50%;
//   background: ${props => props.active ? 'var(--highlight, #a78bfa)' : 'rgba(167, 139, 250, 0.3)'};
//   cursor: pointer;
//   transition: background 0.3s ease;
// `;

// const SwipeHint = styled.div`
//   text-align: center;
//   margin-top: 0.5rem;
//   font-size: 14px;
//   color: var(--description, #666);
//   opacity: 0.8;
// `;

const HomeImpact: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  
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

  const nextSlide = (): void => {
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const prevSlide = (): void => {
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const swipeVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0
    })
  };

  const handleDragEnd = (e: MouseEvent | TouchEvent | PointerEvent, { offset, velocity }: PanInfo): void => {
    const swipe = Math.abs(offset.x) * velocity.x;
    
    if (swipe < -10000) {
      nextSlide();
    } else if (swipe > 10000) {
      prevSlide();
    }
  };

  // const handleIndicatorClick = (index: number): void => {
  //   setCurrentIndex(index);
  // };

  return (
    <Wrapper>
      <Content>
        <Text>
          <Heading>Our Impact in Real Time</Heading>
          <Description>
            Track the growth, engagement, and reliability of your clinic — from
            appointments booked to daily active patients and team activity.
          </Description>
        </Text>
      </Content>

      {/* Desktop/Tablet Grid */}
      <CardsContainer>
        <HomeImpactCards />
        <HomeImpactCards />
        <HomeImpactCards />
        <HomeImpactCards />
      </CardsContainer>

      {/* Mobile Carousel */}
      <MobileCarouselContainer>
        <CarouselWrapper>
          <AnimatePresence mode="wait" custom={currentIndex}>
            <motion.div
              key={currentIndex}
              custom={currentIndex}
              variants={swipeVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={handleDragEnd}
              style={{
                position: 'absolute',
                width: '100%',
                cursor: 'grab'
              }}
              whileDrag={{ cursor: 'grabbing' }}
            >
              <HomeImpactCards cardData={cards[currentIndex]} />
            </motion.div>
          </AnimatePresence>
        </CarouselWrapper>
    
        
      </MobileCarouselContainer>
    </Wrapper>
  );
};

export default HomeImpact;