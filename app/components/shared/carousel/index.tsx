// components/ResponsiveCarousel.tsx
"use client";

import React from "react";
import styled from "@emotion/styled";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

const SliderWrapper = styled.div`
  width: 100%;
  overflow: hidden;
`;

const Slide = styled.div`
  border-radius: 6px;
  background: #4a90e2;
  height: 150px;
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
  font-weight: bold;
  font-size: 20px;
  user-select: none;
`;

export function ResponsiveCarousel(): React.JSX.Element {
  const items = [
    "Box 1",
    "Box 2",
    "Box 3",
    "Box 4",
    "Box 5",
    "Box 6",
    "Box 7",
    "Box 8",
  ];

  const [sliderRef] = useKeenSlider<HTMLDivElement>({
    loop: true,
    slides: {
      perView: 1.5,
      spacing: 12,
    },
    breakpoints: {
      "(min-width: 768px)": {
        slides: { perView: 3, spacing: 12 },
      },
      "(min-width: 1024px)": {
        slides: { perView: 4, spacing: 12 },
      },
    },
  });

  return (
    <SliderWrapper ref={sliderRef} className="keen-slider">
      {items.map((item, index) => (
        <Slide key={index} className="keen-slider__slide">
          {item}
        </Slide>
      ))}
    </SliderWrapper>
  );
}
