"use client";

import React from "react";
import styled from "@emotion/styled";
import { motion } from "framer-motion";

interface CTAButtonsProps {
  className?: string;
}

const ButtonContainer = styled(motion.div)`
  /* Mobile (< 640px) */
  display: flex;
  justify-content: space-between;
    display: none;
  
  width: 100%;
  gap: 0.5em;
  /* Tablet (≥ 640px and < 1024px) */
  @media (min-width: 640px) and (max-width: 1023px) {
    flex-direction: row;
    justify-content: center;

    width: 80%;
  }

  /* Large (≥ 1024px) */
  @media (min-width: 1024px) {
    flex-direction: row;
    justify-content: flex-start;
    display: flex;
       gap: 1em;

       width: 70%;

  }
`;

const PrimaryButton = styled(motion.button)`

  font-size: var(--font-button-size);
  background: var(--btn-primary-bg);
  color: white;
  border-radius: 20px;
  padding: 10px 16px;
  font-weight: var(--font-button-weight);
  border: 2px solid var(--btn-primary-bg); /* keep shape visible */
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  

  &:hover {
    background: transparent;
    color: var(--btn-primary-bg);
    transform: translateY(-1px);
    box-shadow: 0 10px 25px var(--nav-bg);
  }

  /* Tablet & below */
  @media (max-width: 768px) {
    font-size: calc(var(--font-button-size) * 0.95); /* slightly smaller */
    padding: 12px 14px; /* taller tap area */
  }

  /* Mobile phones */
  @media (max-width: 480px) {
    font-size: calc(var(--font-button-size) * 0.9);
     border: 1px solid var(--btn-primary-bg); /* keep shape visible */
    border-radius: 16px; /* slightly less rounded on tiny screens */
    display: none;
  
    
    /* Remove hover for mobile */
    &:hover {
      background: var(--btn-primary-bg);
      color: white;
      transform: none;
      box-shadow: none;
    }
  }
`;


// Simplified animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.4,
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

export default function MeetTheTeamBig({ className = "" }: CTAButtonsProps) {
  return (
    <ButtonContainer
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
    
      <PrimaryButton>Book a Consultation Now</PrimaryButton>
 
    </ButtonContainer>
  );
}
