"use client";

import React from "react";
import styled from "@emotion/styled";
import FeatureCard from "../feature-card";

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

const CarouselContainer = styled.div`
  display: flex;
  gap: 16px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  padding: 0 16px;
  max-width: 100%;

  & > * {
    flex: 0 0 80%; /* card width on mobile */
    scroll-snap-align: start;
  }

  @media (min-width: 768px) {
    display: none; /* hide carousel on tablet+ */
  }
`;

const DesktopGrid = styled(GridContainer)`
  display: none;
  @media (min-width: 768px) {
    display: grid; /* show grid on tablet+ */
  }
`;

const features = [
  {
    id: 1,
    title: "Botox",
    description:
      "Restore natural hair growth with advanced FUE/FUT techniques. Permanent, natural-looking results",
    image: "/features/feature1.jpg",
    time: "4–6 Hrs",
    price: "$3k – $5k",
    rating: 4.6,
    gradient: "linear-gradient(to right, #7C61A5, #CFB4F9)",
  },
  {
    id: 2,
    title: "Hair Transplant",
    description:
      "Restore natural hair growth with advanced FUE/FUT techniques. Permanent, natural-looking results ",
    image: "/features/feature2.jpg",
    time: "2–4 Hrs",
    price: "$5k – $8k",
    rating: 4.8,
    gradient: "linear-gradient(to right, #1D6E7B, #66CDDF)",
  },
  {
    id: 3,
    title: "Skin Booster",
    description:
      "Restore natural hair growth with advanced FUE/FUT techniques. Permanent, natural-looking results ",
    image: "/features/feature3.jpg",
    time: "3–5 Hrs",
    price: "$4k – $6k",
    rating: 4.7,
    gradient: "linear-gradient(to right, #A58B61, #F9D9B4)",
  },
  {
    id: 4,
    title: "HIFU",
    description:
      "Restore natural hair growth with advanced FUE/FUT techniques. Permanent, natural-looking results ",
    image: "/features/feature4.jpg",
    time: "5–8 Hrs",
    price: "$6k – $10k",
    rating: 4.5,
    gradient: "linear-gradient(to right, #7B1D3C, #DF66B7)",
  },
];

export default function FeatureGrid() {
  return (
    <>
      {/* Mobile Carousel */}
      <CarouselContainer>
        {features.map((feature) => (
          <FeatureCard key={feature.id} {...feature} />
        ))}
      </CarouselContainer>

      {/* Desktop Grid */}
      <DesktopGrid>
        {features.map((feature) => (
          <FeatureCard key={feature.id} {...feature} />
        ))}
      </DesktopGrid>
    </>
  );
}
