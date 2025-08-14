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
  flex-direction: row;
  gap: 0.2em;
  width: 100%;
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

       gap: 1em;

       width: 70%;

  }
`;


const PrimaryButton = styled(motion.button)`
  width: 100%;
  font-size: var(--font-button-size);
  background: var(--btn-primary-bg);
  color: white;
  border-radius: 20px;
  padding: 10px 16px;
  font-weight: var(--font-button-weight);
  border: 2px solid var(--btn-primary-bg); /* add border to keep shape visible */
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: transparent;
    color: var(--btn-primary-bg);
    transform: translateY(-1px);
    box-shadow: 0 10px 25px var(--nav-bg);
  }
`;


const OutlineButton = styled(motion.button)`
  width: 100%;
  border: 2px solid var(--primary-color);
  color: var(--primary-color);

  border-radius: 24px;
  padding: 0rem 1.5rem;
  font-weight: var(--font-button-weight);
  cursor: pointer;
  transition: all 0.3s ease;
  min-height: 48px;
  font-size: var(font-button-size);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  &:hover {
    background: var(--primary-color);
    color: white;
    transform: translateY(-1px);
  }

  /* Tablet styles */
  @media (max-width: 768px) {
    width: 100%;
    padding: 0.75rem 1.25rem;
    font-size: var(--font-button-size);
    min-height: 44px;
  }

  /* Mobile styles */
  @media (max-width: 480px) {
    width: 100%;
    padding: 0.625rem 1rem;
    font-size: var(--font-button-size);
    min-height: 40px;
    border-radius: 20px;
  }

  /* Extra small mobile */
  @media (max-width: 320px) {
    padding: 0.5rem 0.75rem;
     font-size: var(--font-button-size);
    min-height: 36px;
    border-radius: 20px;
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

export default function AboutUsCTAButtons({ className = "" }: CTAButtonsProps) {
  return (
    <ButtonContainer
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
           <OutlineButton>Meet our team</OutlineButton>
      <PrimaryButton>Explore our services</PrimaryButton>
 
    </ButtonContainer>
  );
}
