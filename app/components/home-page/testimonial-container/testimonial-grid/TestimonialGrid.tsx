"use client";

import React from "react";
import styled from "@emotion/styled";
import { motion, useAnimationFrame } from "framer-motion";
import LargeTestimonialCard from "../large-testimonial-card/LargeTestimonialCard";
import SmallTestimonialCard from "../small-testimonial-card/SmallTestimonialCard";

// Interfaces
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

// Styled Components
const GridContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 100%;
`;

const TopRow = styled.div`
  width: 90%;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 12px;
  width: 100%;
  padding: 0 1em;

  @media (max-width: 768px) {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    padding: 0 0 0 1em;
    gap: 12px;

    & > * {
      flex: 0 0 calc(100% - 25%); /* 1 full card + 0.25 hint */
      scroll-snap-align: start;
    }

    /* Hide scrollbar but keep scroll functionality */
    &::-webkit-scrollbar {
      display: none;
    }
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`;

const CarouselWrapper = styled.div`
  position: relative;
  overflow: hidden;
  width: 100vw; /* full viewport width */
  margin-left: calc(-50vw + 50%); /* centers it but breaks out of parent */
`;

const CarouselTrack = styled(motion.div)`
  display: flex;
  gap: 12px;
  width: fit-content;
`;

const Slide = styled.div`
  flex: 0 0 auto;
`;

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

// 👇 Duplicate the testimonials for infinite effect
const duplicatedTestimonials = [...smallTestimonials, ...smallTestimonials];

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

export default function TestimonialGrid() {
  const x = React.useRef(0);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const speed = 0.5; // pixels per frame (adjust for smoothness)

  useAnimationFrame(() => {
    if (!trackRef.current || !containerRef.current) return;

    const trackWidth = trackRef.current.scrollWidth / 2; // since duplicated
    x.current -= speed;

    if (Math.abs(x.current) >= trackWidth) {
      x.current = 0;
    }

    trackRef.current.style.transform = `translateX(${x.current}px)`;
  });

  return (
    <GridContainer>
      {/* Top static testimonials */}
      <TopRow>
        {largeTestimonials.map((testimonial) => (
          <LargeTestimonialCard key={testimonial.id} {...testimonial} />
        ))}
      </TopRow>

      {/* Continuous carousel */}
      <CarouselWrapper ref={containerRef}>
        <CarouselTrack ref={trackRef}>
          {duplicatedTestimonials.map((testimonial, i) => (
            <Slide key={i}>
              <SmallTestimonialCard {...testimonial} />
            </Slide>
          ))}
        </CarouselTrack>
      </CarouselWrapper>
    </GridContainer>
  );
}
