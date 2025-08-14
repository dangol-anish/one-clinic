import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styled from "@emotion/styled";
// import Image from "next/image";

const CarouselContainer = styled.div`
  position: relative;
  width: 80%;
  height: 30%;
  overflow: hidden;
  margin-top: 1em;
`;

const Slide = styled(motion.div)`
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  align-items: center;

  padding: 24px;
  box-sizing: border-box;
  color: white;
  text-align: center;
`;

const SlideHeading = styled.h2`
  margin: 0 0 8px 0;
  font-size: 24px;
  color: var(--text);
`;

const SlideDescription = styled.p`
  font-size: 16px;
  max-width: 300px;
  color: var(--text);
`;

const ArrowButton = styled.button<{ left?: boolean }>`
  position: absolute;
  top: 50%;
  box-shadow: 0 0 10px 0 #8e54e92e;
  ${(props) => (props.left ? "left: 12px;" : "right: 12px;")}
  transform: translateY(-50%);
  border: none;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  cursor: pointer;
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #333;
  user-select: none;
  transition: background 0.3s ease;

  &:hover {
    background: rgba(255 255 255 / 1);
  }
`;

const DotsContainer = styled.div`
  position: absolute;
  bottom: 10px;
  width: 100%;
  display: flex;
  justify-content: center;
  gap: 10px;
`;

const Dot = styled.div<{ active: boolean }>`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${(props) => (props.active ? "#8e54e9" : "#ccc")};
  cursor: pointer;
  transition: background-color 0.3s ease;
`;

const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
  }),
};

// Text-only slides
const slides = [
  {
    heading: "Start Your Health Journey",
    description: "Join us and take the first step toward better well-being.",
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

const AuthCarousel: React.FC = () => {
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

export default AuthCarousel;
