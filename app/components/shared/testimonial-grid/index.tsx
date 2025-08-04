"use client";

import React from "react";
import styled from "@emotion/styled";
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
  gap: 24px;
  width: 100%;
  box-sizing: border-box;
`;

const TopRow = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 280px);
  gap: 16px;
  justify-content: center;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 280px);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    justify-content: stretch;
  }
`;

const CarouselContainer = styled.div`
  overflow-x: auto;
  white-space: nowrap;
  padding: 16px 8px;
  scrollbar-width: thin;
  scrollbar-color: #888 transparent;

  &::-webkit-scrollbar {
    height: 8px;
  }
  &::-webkit-scrollbar-thumb {
    background-color: #888;
    border-radius: 4px;
  }
`;

const SmallCardWrapper = styled.div`
  display: inline-block;
  margin-right: 20px;
  vertical-align: top;
  width: 320px;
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
  return (
    <GridContainer>
      {/* Large testimonials grid */}
      <TopRow>
        {largeTestimonials.map((testimonial) => (
          <LargeTestimonialCard key={testimonial.id} {...testimonial} />
        ))}
      </TopRow>

      {/* Small testimonials carousel */}
      <CarouselContainer>
        {/* Duplicate testimonials for infinite effect */}
        {[...smallTestimonials, ...smallTestimonials].map(
          (testimonial, index) => (
            <SmallCardWrapper key={`${testimonial.id}-${index}`}>
              <SmallTestimonialCard {...testimonial} />
            </SmallCardWrapper>
          )
        )}
      </CarouselContainer>
    </GridContainer>
  );
}
