"use client";

import React from "react";
import styled from "@emotion/styled";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import LargeTestimonialCard from "../large-testimonial-card";
import SmallTestimonialCard from "../small-testimonial-card";

interface LargeTestimonial {
  id: number;
  name: string;
  service: string;
  image: string;
  quote: string;
  hasVideo: boolean;
}

interface SmallTestimonial {
  id: number;
  name: string;
  service: string;
  avatar: string;
  rating: number;
  quote: string;
}

const GridContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 100%;
`;

const TopRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 12px;
  width: 100%;
`;

const SmallCardWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  width: 100%;
  box-sizing: border-box;
`;

const CarouselWrapper = styled.div`
  width: 100%;
  overflow: hidden;
  position: relative;
  max-width: 100%;

  box-sizing: border-box;
`;

const ArrowButton = styled.button<{ position: "left" | "right" }>`
  display: none; /* Hide arrows */
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  ${({ position }) => (position === "left" ? "left: -10px;" : "right: -10px;")}
  background-color: white;
  border: none;
  box-shadow: 0 0 8px rgba(0, 0, 0, 0.15);
  border-radius: 50%;
  width: 36px;
  height: 36px;
  cursor: pointer;
  z-index: 10;
`;

const largeTestimonials: LargeTestimonial[] = [
  {
    id: 1,
    name: "Mark T",
    service: "Skin Booster",
    image: "/testimonials/testimonial1.jpg",
    quote:
      "Their counselors patiently explained every step - from shortlisting English-taught programs to securing my Schengen visa in just 3 weeks!",
    hasVideo: true,
  },
  {
    id: 2,
    name: "Jessica M",
    service: "Botox",
    image: "/testimonials/testimonial2.png",
    quote: "Smooth process, clear instructions, and excellent results.",
    hasVideo: false,
  },
  {
    id: 3,
    name: "Ryan S",
    service: "Botox",
    image: "/testimonials/testimonial3.png",
    quote: "Friendly staff and very professional treatment.",
    hasVideo: false,
  },
  {
    id: 4,
    name: "Ryan S",
    service: "HIFU",
    image: "/testimonials/testimonial4.jpg",
    quote: "Noticeable improvements within a week. Highly recommend!",
    hasVideo: false,
  },
];

const smallTestimonials: SmallTestimonial[] = [
  {
    id: 1,
    name: "Sophie L",
    service: "Hydrafacial",
    avatar: "/testimonial-carousel/carousel1.png",
    rating: 5,
    quote:
      "Their team answered our calls at midnight during the visa process! Two years later, my son has an internship at Mercedes-Benz.",
  },
  {
    id: 2,
    name: "Alex K",
    service: "Hair Transplant",
    avatar: "/testimonial-carousel/carousel2.png",
    rating: 5,
    quote:
      "Thanks to their scholarship guidance, I received a €15.000 Holland Scholarship.",
  },
  {
    id: 3,
    name: "Sophie Lane",
    service: "Laser Hair Removal",
    avatar: "/testimonial-carousel/carousel3.png",
    rating: 5,
    quote:
      "Thanks to their scholarship guidance, I received a €35.000 Holland Scholarship.",
  },
  {
    id: 4,
    name: "David M",
    service: "Skin Treatment",
    avatar: "/testimonial-carousel/carousel4.png",
    rating: 5,
    quote:
      "Exceptional care and amazing results. Highly recommend their services.",
  },
];

export default function TestimonialGrid() {
  const [sliderRef, slider] = useKeenSlider<HTMLDivElement>({
    loop: true,
    mode: "free",
    slides: {
      perView: 1.1,
      spacing: 12,
    },
    breakpoints: {
      "(min-width: 600px)": {
        slides: { perView: 1.7, spacing: 12 },
      },
      "(min-width: 768px)": {
        slides: { perView: 1.8, spacing: 12 },
      },
      "(min-width: 1024px)": {
        slides: { perView: 2.2, spacing: 12 },
      },
      "(min-width: 1200px)": {
        slides: { perView: 3.1, spacing: 12 },
      },
      "(min-width: 1400px)": {
        slides: { perView: 3.5, spacing: 10 },
      },
    },
  });

  return (
    <GridContainer>
      {/* Large testimonials */}
      <TopRow>
        {largeTestimonials.map((testimonial) => (
          <LargeTestimonialCard key={testimonial.id} {...testimonial} />
        ))}
      </TopRow>

      {/* Small testimonial carousel */}
      <CarouselWrapper>
        <ArrowButton
          onClick={() => slider.current?.prev()}
          position="left"
          aria-label="Previous"
        >
          ←
        </ArrowButton>
        <ArrowButton
          onClick={() => slider.current?.next()}
          position="right"
          aria-label="Next"
        >
          →
        </ArrowButton>

        <div ref={sliderRef} className="keen-slider">
          {smallTestimonials.map((testimonial) => (
            <div key={testimonial.id} className="keen-slider__slide">
              <SmallCardWrapper>
                <SmallTestimonialCard {...testimonial} />
              </SmallCardWrapper>
            </div>
          ))}
        </div>
      </CarouselWrapper>
    </GridContainer>
  );
}
