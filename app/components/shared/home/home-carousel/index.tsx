"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styled from "@emotion/styled";

const CarouselContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: 800px;
  border-radius: 12px;
  box-sizing: border-box;
  user-select: none;
  overflow: hidden;
  height: 30vh;

  /* Tablet */
  @media (max-width: 768px) {
    max-width: 100%;
    height: 30vh; /* slightly taller for touch swipes */
    border-radius: 8px;
  }

  /* Mobile */
  @media (max-width: 480px) {
    max-width: 100%;
    height: 35vh;
    border-radius: 6px;

    display: flex;
    justify-content: center;
    align-items: flex-start;
  }
`;


const Slide = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  width: 100%;
  min-height: 150px;
  box-sizing: border-box;
  will-change: transform;
`;

const SlideHeading = styled.h2`
  margin: 0 0 10px 0;
  font-size: 22px;
  font-weight: 600;
  color: #222;
`;

const SlideDescription = styled.p`
  margin: 0;
  font-size: 16px;
  max-width: 450px;
  color: #444;
  line-height: 1.4;
`;

const ArrowButton = styled.button<{ left?: boolean }>`
  position: absolute;
  top: 90%;
  ${(p) => (p.left ? "left:0px;" : "right:0px;")}
  transform: translateY(-50%);
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: none;
  background: white;
  box-shadow: 0 0 10px rgba(142, 84, 233, 0.15);
  cursor: pointer;
  color: #333;
  font-size: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: box-shadow 0.3s ease;

  &:hover {
    box-shadow: 0 0 15px rgba(142, 84, 233, 0.35);
  }
`;

const DotsContainer = styled.div`
  margin-top: 15em;;
  display: flex;
  justify-content: center;
  gap: 1em;
 
`;

const Dot = styled.div<{ active: boolean }>`
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background-color: ${(props) => (props.active ? "#8e54e9" : "#ddd")};
  cursor: pointer;
  transition: background-color 0.3s ease;
`;

const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 100 : -100,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 100 : -100,
    opacity: 0,
  }),
};

const slides = [
  {
    heading: "Manage User Accounts",
    description:
      "Access, edit, or deactivate user accounts and monitor behavior — ensuring community safety and compliance across the platform.",
  },
  {
    heading: "Stay on Top of Your Schedule",
    description: "Organize, view, and manage appointments effortlessly.",
  },
  {
    heading: "Monitor Patient Outcomes",
    description: "Gain insights and track recovery and treatment success.",
  },
  {
    heading: "Instant Communication",
    description: "Get alerts for updates, appointments, and follow-ups.",
  },
  {
    heading: "Your Data, Protected",
    description: "We prioritize your security with advanced encryption.",
  },
  {
    heading: "Team Collaboration Made Easy",
    description: "Work seamlessly with your staff from anywhere.",
  },
  {
    heading: "Visualize Your Data",
    description: "Create and share custom reports in just a few clicks.",
  },
  {
    heading: "Help When You Need It",
    description: "Reach out to our support team anytime, day or night.",
  },
];

const HomeCarousel: React.FC = () => {
  const [[page, direction], setPage] = useState<[number, number]>([0, 0]);
  const slideIndex = ((page % slides.length) + slides.length) % slides.length;

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  return (
    <CarouselContainer>
      <AnimatePresence initial={false} custom={direction}>
        <Slide
          key={page}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
          }}
        >
          <SlideHeading>{slides[slideIndex].heading}</SlideHeading>
          <SlideDescription>{slides[slideIndex].description}</SlideDescription>
        </Slide>
      </AnimatePresence>

      <ArrowButton
        left
        onClick={() => paginate(-1)}
        aria-label="Previous Slide"
      >
        ‹
      </ArrowButton>
      <ArrowButton onClick={() => paginate(1)} aria-label="Next Slide">
        ›
      </ArrowButton>

      <DotsContainer>
        {slides.map((_, idx) => (
          <Dot
            key={idx}
            active={idx === slideIndex}
            onClick={() => setPage([idx, idx - slideIndex])}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </DotsContainer>
    </CarouselContainer>
  );
};

export default HomeCarousel;
