"use client";

import React, { useRef } from "react";
import styled from "@emotion/styled";
import { motion } from "framer-motion";
import SpecialistCard from "../specialist-card/SpecialistCard";

const GridContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr; /* default - very small screens */
  gap: 18px;
  width: 80%;
  margin: 0 auto;
  padding: 0 16px;

  @media (min-width: 480px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 32px;
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
    gap: 18px;
  }
`;

// This will be used on small screens
const CarouselWrapper = styled.div`
  overflow: hidden;
  width: 100%;
  position: relative;
  padding: 0 16px;

  @media (min-width: 768px) {
    display: none; /* Hide carousel on medium+ screens */
  }
`;

const CarouselTrack = styled(motion.div)`
  display: flex;
  gap: 16px;
  width: max-content;
`;

const CarouselItem = styled.div`
  flex: 0 0 80%;
  max-width: 320px; /* maximum card width */
  min-width: 280px; /* minimum card width */
`;

// Hide the grid on small screens
const ResponsiveGrid = styled(GridContainer)`
  display: none;

  @media (min-width: 768px) {
    display: grid;
  }
`;

const specialists = [
  {
    id: 1,
    name: "Dr. Emily Carter",
    specialization: "Dermatologist",
    image: "/specialists/specialist1.png",
    bgColor: "var(--color-secondary)",
  },
  {
    id: 2,
    name: "Dr. Michael Chen",
    specialization: "Mohs Surgeon",
    image: "/specialists/specialist2.png",
    bgColor: "var(--color-primary)",
    isGradient: true,
  },
  {
    id: 3,
    name: "Dr. Robert Johnson",
    specialization: "Dermatologist",
    image: "/specialists/specialist3.png",
    bgColor: "var(--color-secondary)",
  },
  {
    id: 4,
    name: "Dr. David Wilson",
    specialization: "Dermatologist",
    image: "/specialists/specialist4.png",
    bgColor: "var(--color-primary)",
    isGradient: true,
  },
  {
    id: 5,
    name: "Dr. Emily Carter",
    specialization: "Dermatologist",
    image: "/specialists/specialist5.png",
    bgColor: "var(--color-primary)",
    isGradient: true,
  },
  {
    id: 6,
    name: "Dr. Michael Chen",
    specialization: "Pediatric Dermatologist",
    image: "/specialists/specialist6.png",
    bgColor: "var(--color-secondary)",
  },
  {
    id: 7,
    name: "Dr. Robert Johnson",
    specialization: "Dermatologist",
    image: "/specialists/specialist7.png",
    bgColor: "var(--color-primary)",
    isGradient: true,
  },
  {
    id: 8,
    name: "Dr. Sarah Martinez",
    specialization: "Cosmetic Dermatologist",
    image: "/specialists/specialist8.png",
    bgColor: "var(--color-secondary)",
  },
];

export default function SpecialistGrid() {
  const trackRef = useRef(null);

  // Create duplicated specialists for infinite scroll
  const duplicatedSpecialists = [...specialists, ...specialists];

  // Calculate the scroll distance (width of one set of cards + gaps)
  const cardWidth = 296; // approximate card width including gap
  const scrollDistance = specialists.length * cardWidth;

  return (
    <>
      {/* Carousel for small screens */}
      <CarouselWrapper>
        <CarouselTrack
          ref={trackRef}
          animate={{
            x: [0, -scrollDistance],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 25, // 25 seconds for one full cycle (slightly slower due to more cards)
              ease: "linear",
            },
          }}
        >
          {duplicatedSpecialists.map((specialist, index) => (
            <CarouselItem key={`${specialist.id}-${index}`}>
              <SpecialistCard {...specialist} />
            </CarouselItem>
          ))}
        </CarouselTrack>
      </CarouselWrapper>

      {/* Grid for medium+ screens */}
      <ResponsiveGrid>
        {specialists.map((specialist) => (
          <SpecialistCard key={specialist.id} {...specialist} />
        ))}
      </ResponsiveGrid>
    </>
  );
}
