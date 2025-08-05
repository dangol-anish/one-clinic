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
  width: 80%;
  margin: 0 auto; /* Centers the whole container */
  box-sizing: border-box;
`;

const TopRow = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 280px);
  gap: 24px;
  justify-content: center; /* centers grid items */

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 280px);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    justify-content: stretch;
  }
`;

const SmallCardWrapper = styled.div`
  width: 320px;
  margin-top: 20px;
`;

const CarouselWrapper = styled.div`
  position: relative;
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
    mode: "snap",
    slides: {
      perView: 1.2,
      spacing: 8, // smaller gap here
    },
    breakpoints: {
      "(min-width: 600px)": {
        slides: { perView: 2.2, spacing: 8 }, // smaller gap here
      },
      "(min-width: 1024px)": {
        slides: { perView: 3.6, spacing: 1 }, // smaller gap here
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
