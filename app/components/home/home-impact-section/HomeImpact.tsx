"use client";
import styled from "@emotion/styled";
import React, { useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import HomeImpactCards from "./home-impact-cards/HomeImpactCards";

interface CardData {
  id: number;
  title: string;
  description: string;
  badge: string;
  icon: string;
}

const Wrapper = styled(motion.div)`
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

const Text = styled(motion.div)`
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

const Heading = styled(motion.h1)`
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

// const Description = styled(motion.p)`
// //   font-size: 20px;
// //   font-weight: 400;
// //   color: var(--text-secondary);

// //   @media (max-width: 768px) {
// //     font-size: 18px;
// //   }
// // `;

const Content = styled(motion.div)`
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
    padding-bottom: 0em;
  }
`;

const CardsContainer = styled(motion.div)`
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

const MobileCarouselContainer = styled(motion.div)`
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

const TextContainer = styled.div`
  color: var(--text-primary);

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const SoftPeachSpan = styled.span`
  color: var(--color-highlight) !important;
`;

const PrimaryDarkSpan = styled.span`
  color: var(--text-primary);
`;

const HomeImpact: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-100px 0px -100px 0px", // Trigger when 100px before entering viewport
  });

  const cards: CardData[] = [
    {
      id: 1,
      title: "Appointments Managed",
      description:
        "Track appointments booked and managed through your platform",
      badge: "+2500 Appointments",
      icon: "card1.svg",
    },
    {
      id: 2,
      title: "Active Patients",
      description: "Monitor daily active patients engaging with your clinic",
      badge: "+1800 Patients",
      icon: "card2.svg",
    },
    {
      id: 3,
      title: "Team Activity",
      description: "View real-time team member activity and productivity",
      badge: "+95% Efficiency",
      icon: "card3.svg",
    },
    {
      id: 4,
      title: "System Reliability",
      description: "Track uptime and system performance metrics",
      badge: "99.9% Uptime",
      icon: "card4.svg",
    },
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

  // Animation variants
  const containerVariants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
        staggerChildren: 0.1,
      },
    },
  };

  const contentVariants = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
      },
    },
  };

  const headingVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut" as const,
        delay: 0.2,
      },
    },
  };

  const descriptionVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut" as const,
        delay: 0.3,
      },
    },
  };

  const cardsVariants = {
    hidden: {
      opacity: 0,
      y: 40,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
        delay: 0.4,
      },
    },
  };

  return (
    <Wrapper
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <Content variants={contentVariants}>
        <TextContainer>
          <MainHeadlineSmall>
            <SoftPeachSpan>Our Impact in </SoftPeachSpan>
            <PrimaryDarkSpan>Real Time</PrimaryDarkSpan>
          </MainHeadlineSmall>

          <Description>
            We are a dedicated dermatology clinic committed to delivering
            advanced skin, hair, and aesthetic care in a comfortable and
            professional environment.
          </Description>
        </TextContainer>
        {/* <Text>
          <Heading variants={headingVariants}>
            <Highlight>Our Impact in </Highlight>
            Real Time
          </Heading>
          <Description variants={descriptionVariants}>
            Track the growth, engagement, and reliability of your clinic — from
            appointments booked to daily active patients and team activity.
          </Description>
        </Text> */}
      </Content>

      {/* Desktop/Tablet Grid */}
      <CardsContainer variants={cardsVariants}>
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            variants={{
              hidden: { opacity: 0, y: 30, scale: 0.9 },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: {
                  duration: 0.6,
                  ease: "easeOut" as const,
                  delay: 0.1 * index, // Stagger each card slightly
                },
              },
            }}
          >
            <HomeImpactCards cardData={card} />
          </motion.div>
        ))}
      </CardsContainer>

      {/* Mobile Carousel */}
      {isMobile && (
        <MobileCarouselContainer variants={cardsVariants}>
          <CarouselTrack
            drag="x"
            dragConstraints={{ left: scrollDistance, right: 0 }}
            dragElastic={0.1}
            animate={{ x: [0, scrollDistance] }}
            transition={{
              duration: 20,
              ease: "linear",
              repeat: Infinity,
              repeatType: "reverse",
            }}
          >
            {cards.map((card, index) => (
              <CarouselCard key={card.id}>
                <motion.div
                  variants={{
                    hidden: { opacity: 0, scale: 0.9 },
                    visible: {
                      opacity: 1,
                      scale: 1,
                      transition: {
                        duration: 0.6,
                        ease: "easeOut" as const,
                        delay: 0.1 * index,
                      },
                    },
                  }}
                >
                  <HomeImpactCards cardData={card} />
                </motion.div>
              </CarouselCard>
            ))}
          </CarouselTrack>
        </MobileCarouselContainer>
      )}
    </Wrapper>
  );
};

export default HomeImpact;
