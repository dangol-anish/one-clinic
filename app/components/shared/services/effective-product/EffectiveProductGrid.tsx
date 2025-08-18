"use client";

import React, { useEffect, useRef } from "react";
import styled from "@emotion/styled";
import { motion } from "framer-motion";
import EffectiveProductCard from "./EffectiveProductCard";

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



const CarouselTrack = styled(motion.div)`
  display: flex;
  gap: 0.3em;
  width: max-content;
`;

const CarouselItem = styled.div`
  flex: 0 0 80%; /* card width on mobile */
  max-width: 320px; /* maximum card width */
  min-width: 280px; /* minimum card width */
`;




const CarouselWrapper = styled.div`
  width: 100%;
  position: relative;
  padding: 0 16px;

  @media (min-width: 768px) {
    display: none; /* hide carousel on tablet+ */
  }
`;

const DesktopGrid = styled.div`
  display: none; /* hide by default on mobile */

  @media (min-width: 768px) {
    display: grid; /* show on tablet+ */
    grid-auto-flow: column; /* force single row */
    grid-auto-columns: minmax(0, 1fr);
    gap: 18px;
    width: 100%;
    padding: 0 2em;
  }
`;




const features = [
  {
    id: 1,
    title: "Minoxidil 5% Solution",
    description:
      "Clinically proven to boost hair regrowth and reduce hair fall.",
    image: "/services/effective-product/ProductOne.svg",
    time: "4–6 Hrs",
    price: "$3k – $5k",
    rating: 4.6,
    gradient: "linear-gradient(to right, #7C61A5, #CFB4F9)",
  },
  {
    id: 2,
    title: "Vitamin C Serum",
    description:
      "Fades dark spots and boosts skin radiance.",
    image: "/services/effective-product/ProductTwo.svg",
    time: "2–4 Hrs",
    price: "$5k – $8k",
    rating: 4.8,
    gradient: "linear-gradient(to right, #1D6E7B, #66CDDF)",
  },
  {
    id: 3,
    title: "Retinol Night Cream",
    description:
      "Reduces wrinkles and smooths skin texture overnight.",
    image: "/services/effective-product/ProductThree.svg",
    time: "3–5 Hrs",
    price: "$4k – $6k",
    rating: 4.7,
    gradient: "linear-gradient(to right, #A58B61, #F9D9B4)",
  },
  {
    id: 4,
    title: "SPF 50+ Sunscreen",
    description:
      "Protects against UVA/UVB damage and prevents tanning.",
    image: "/services/effective-product/ProductFour.svg",
    time: "3–5 Hrs",
    price: "$4k – $6k",
    rating: 4.7,
    gradient: "linear-gradient(to right, #A58B61, #F9D9B4)",
  },
  {
    id: 5,
    title: "Niacinamide 10% Serum",
    description:
      "Controls oil, minimizes pores, and improves skin texture.",
    image: "/services/effective-product/ProductFive.svg",
    time: "3–5 Hrs",
    price: "$4k – $6k",
    rating: 4.7,
    gradient: "linear-gradient(to right, #A58B61, #F9D9B4)",
  },
];

export default function EffectiveProductGrid() {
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
            x: [0, -scrollDistance],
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
              <EffectiveProductCard {...feature} />
            </CarouselItem>
          ))}
        </CarouselTrack>
      </CarouselWrapper>

      {/* Desktop Grid */}
      <DesktopGrid>
        {features.map((feature) => (
          <EffectiveProductCard key={feature.id} {...feature} />
        ))}
      </DesktopGrid>
    </>
  );
}
