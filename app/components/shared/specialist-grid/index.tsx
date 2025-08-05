"use client";

import React from "react";
import styled from "@emotion/styled";
import SpecialistCard from "../specialist-card";

const GridContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr; /* 1 card on very small screens */
  gap: 18px;
  width: 80%;
  margin: 0 auto;
  padding: 0 16px;

  @media (min-width: 480px) {
    grid-template-columns: repeat(2, 1fr); /* 2 cards on small screens */
  }

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr); /* Still 2 cards on medium screens */
    gap: 32px;
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(
      4,
      1fr
    ); /* 4 cards on large screens - original */
    gap: 18px; /* Original gap */
  }
`;

const specialists = [
  {
    id: 1,
    name: "Dr. Emily Carter",
    specialization: "Dermatologist",
    image: "/specialists/specialist1.png",
    bgColor: "#FEEDDE",
  },
  {
    id: 2,
    name: "Dr. Michael Chen",
    specialization: "Mohs Surgeon",
    image: "/specialists/specialist2.png",
    bgColor: "#7C61A5",
    isGradient: true,
  },
  {
    id: 3,
    name: "Dr. Robert Johnson",
    specialization: "Dermatologist",
    image: "/specialists/specialist3.png",
    bgColor: "#FEEDDE",
  },
  {
    id: 4,
    name: "Dr. David Wilson",
    specialization: "Dermatologist",
    image: "/specialists/specialist4.png",
    bgColor: "#7C61A5",
    isGradient: true,
  },
  {
    id: 5,
    name: "Dr. Emily Carter",
    specialization: "Dermatologist",
    image: "/specialists/specialist5.png",
    bgColor: "#7C61A5",
    isGradient: true,
  },
  {
    id: 6,
    name: "Dr. Michael Chen",
    specialization: "Pediatric Dermatologist",
    image: "/specialists/specialist6.png",
    bgColor: "#FEEDDE",
  },
  {
    id: 7,
    name: "Dr. Robert Johnson",
    specialization: "Dermatologist",
    image: "/specialists/specialist7.png",
    bgColor: "#7C61A5",
    isGradient: true,
  },
  {
    id: 8,
    name: "Dr. Sarah Martinez",
    specialization: "Cosmetic Dermatologist",
    image: "/specialists/specialist8.png",
    bgColor: "#FEEDDE",
  },
];

export default function SpecialistGrid() {
  return (
    <GridContainer>
      {specialists.map((specialist) => (
        <SpecialistCard key={specialist.id} {...specialist} />
      ))}
    </GridContainer>
  );
}
