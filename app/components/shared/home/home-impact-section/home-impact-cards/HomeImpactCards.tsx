"use client";
import styled from "@emotion/styled";
import Image from "next/image";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";

type CardType = {
  icon: string;
  heading: string;
  description: string;
  badge: string;
};

type HomeImpactCardsProps = {
  cardsToShow: CardType[];
  activeIndex: number;
};

const CardsWrapper = styled.div`
  position: relative;
  width: 280px;
  height: 360px;

  @media (max-width: 1200px) {
    width: 260px;
    height: 340px;
  }

  @media (max-width: 768px) {
    width: 220px;
    height: 320px;
  }

  @media (max-width: 480px) {
    width: 90vw;
    height: 320px;
  }
`;

const Card = styled(motion.div)`
  box-sizing: border-box;
  border-radius: 16px;
  box-shadow: 0 0 8px 4px rgba(167, 139, 250, 0.15);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: white;
`;

const Circle = styled.div`
  width: 6rem;
  height: 6rem;
  border-radius: 50%;
  box-shadow: 0 0 8px 4px rgba(167, 139, 250, 0.15);
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: 768px) {
    width: 5rem;
    height: 5rem;
  }

  @media (max-width: 480px) {
    width: 4rem;
    height: 4rem;
  }
`;

const Heading = styled.div`
  font-weight: 600;
  font-size: 1.25rem;

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }

  @media (max-width: 480px) {
    font-size: 1rem;
  }
`;

const Description = styled.div`
  text-align: center;
  width: 80%;
  font-size: 1rem;

  @media (max-width: 768px) {
    font-size: 0.9rem;
    width: 90%;
  }

  @media (max-width: 480px) {
    font-size: 0.85rem;
    width: 100%;
  }
`;

const Badge = styled.div`
  background: var(--sec-color);
  padding: 8px 12px;
  border-radius: 12px;
  font-weight: 600;
  color: var(--highlight);
  font-size: 0.9rem;

  @media (max-width: 768px) {
    font-size: 0.85rem;
    padding: 6px 10px;
  }

  @media (max-width: 480px) {
    font-size: 0.8rem;
    padding: 5px 8px;
  }
`;

const animationVariants = {
  enter: {
    opacity: 0,
    x: 50,
  },
  center: {
    opacity: 1,
    x: 0,
  },
  exit: {
    opacity: 0,
    x: -50,
  },
};

const HomeImpactCards: React.FC<HomeImpactCardsProps> = ({ cardsToShow, activeIndex }) => {
  return (
    <CardsWrapper>
      <AnimatePresence initial={false} mode="wait">
        <Card
          key={activeIndex}
          variants={animationVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.5 }}
        >
          <Circle>
            <Image
              src={cardsToShow[activeIndex].icon}
              height={40}
              width={40}
              alt="Card Icon"
            />
          </Circle>
          <Heading>{cardsToShow[activeIndex].heading}</Heading>
          <Description>{cardsToShow[activeIndex].description}</Description>
          <Badge>{cardsToShow[activeIndex].badge}</Badge>
        </Card>
      </AnimatePresence>
    </CardsWrapper>
  );
};

export default HomeImpactCards;
