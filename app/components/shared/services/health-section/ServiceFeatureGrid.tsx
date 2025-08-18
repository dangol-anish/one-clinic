"use client";

import React, { useEffect, useRef } from "react";
import styled from "@emotion/styled";
import { motion } from "framer-motion";
import ServiceFeatureCard from "./ServiceFeatureCard";

const GridContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  max-width: 80%;
  margin: 0 auto;
  padding: 0 16px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 32px;
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
    gap: 18px;
  }
`;

const CarouselWrapper = styled.div`
margin: 1em 0;
  width: 100%;
  position: relative;
  padding: 0 16px;

  @media (min-width: 768px) {
    display: none; /* hide carousel on tablet+ */
  }
`;

const CarouselTrack = styled(motion.div)`
  display: flex;
  gap: 16px;
  width: max-content;
`;

const CarouselItem = styled.div`
  flex: 0 0 80%; /* card width on mobile */
  max-width: 320px; /* maximum card width */
  min-width: 280px; /* minimum card width */
`;

const DesktopGrid = styled.div`
  display: none;

  @media (min-width: 768px) {
    display: flex;           /* horizontal row */
    gap: 24px;               /* spacing between cards */
    overflow-x: auto;        /* scroll if too wide */
    padding: 0 16px;
    max-width: 80%;
    scroll-behavior: smooth;
    height: 330px;

    /* optional: hide scrollbar */
    &::-webkit-scrollbar {
      display: none;
    }
    -ms-overflow-style: none;  /* IE and Edge */
    scrollbar-width: none;     /* Firefox */
  }
`;


const features = [
  {
    id: 1,
    title: "Procedure",
    description:
      "Our procedures are designed to restore, enhance, and protect your skin and hair health.",
    image: "/services/service-health-section/ImageOne.svg",
    time: "4–6 Hrs",
    price: "$3k – $5k",
    rating: 4.6,
    gradient: "linear-gradient(to right, #7C61A5, #CFB4F9)",
  },
  {
    id: 2,
    title: "Products",
    description:
"Safe, effective, and results-driven  ideal for both daily care and post-treatment support.",
      image: "/services/service-health-section/ImageTwo.svg",
    time: "2–4 Hrs",
    price: "$5k – $8k",
    rating: 4.8,
    gradient: "linear-gradient(to right, #1D6E7B, #66CDDF)",
  },
  {
    id: 3,
    title: "Skin Booster",
    description:
"We offer a range of diagnostic lab tests to understand the root cause of skin and hair concerns.",
     image: "/services/service-health-section/ImageThree.svg",
    time: "3–5 Hrs",
    price: "$4k – $6k",
    rating: 4.7,
    gradient: "linear-gradient(to right, #A58B61, #F9D9B4)",
  },

];

export default function ServiceFeatureGrid() {
  const trackRef = useRef(null);

  // Create duplicated features for infinite scroll
  const duplicatedFeatures = [...features, ...features];

  // Calculate the scroll distance (width of one set of cards + gaps)
  const cardWidth = 296; // approximate card width including gap
  const scrollDistance = features.length * cardWidth;

  return (
    <>
      {/* Mobile Carousel */}
      <CarouselWrapper>
        <CarouselTrack
          ref={trackRef}
          animate={{
            x: [ 0, -scrollDistance],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 40, // 20 seconds for one full cycle
              ease: "linear",
            },
          }}
        >
          {duplicatedFeatures.map((feature, index) => (
            <CarouselItem key={`${feature.id}-${index}`}>
              <ServiceFeatureCard {...feature} />
            </CarouselItem>
          ))}
        </CarouselTrack>
      </CarouselWrapper>

      {/* Desktop Grid */}
      <DesktopGrid>
        {features.map((feature) => (
          <ServiceFeatureCard key={feature.id} {...feature} />
        ))}
      </DesktopGrid>
    </>
  );
}