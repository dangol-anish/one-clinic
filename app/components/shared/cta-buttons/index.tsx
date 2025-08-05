"use client";

import React from "react";
import styled from "@emotion/styled";
import { motion } from "framer-motion";

interface CTAButtonsProps {
  className?: string;
}

const ButtonContainer = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 80%;

  @media (min-width: 640px) {
    flex-direction: row;
  }
`;

const PrimaryButton = styled(motion.button)`
  width: 100%;
  font-size: 16px;
  background: linear-gradient(90deg, #7c61a5 0%, #cfb4f9 100%);
  color: white;
  border-radius: 20px;
  padding: 10px 16px;
  font-weight: 500;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(107, 70, 193, 0.3);
  }
`;

const OutlineButton = styled(motion.button)`
  width: 120%;
  border: 2px solid var(--primary-purple);
  color: var(--primary-purple);
  background: white;
  border-radius: 20px;
  padding: 0rem 1.5rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  min-height: 48px;
  font-size: 16px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  &:hover {
    background: var(--primary-purple);
    color: white;
    transform: translateY(-2px);
  }

  /* Tablet styles */
  @media (max-width: 768px) {
    width: 100%;
    padding: 0.75rem 1.25rem;
    font-size: 15px;
    min-height: 44px;
  }

  /* Mobile styles */
  @media (max-width: 480px) {
    width: 100%;
    padding: 0.625rem 1rem;
    font-size: 14px;
    min-height: 40px;
    border-radius: 20px;
  }

  /* Extra small mobile */
  @media (max-width: 320px) {
    padding: 0.5rem 0.75rem;
    font-size: 13px;
    min-height: 36px;
    border-radius: 20px;
  }
`;

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      staggerChildren: 0.2,
      delayChildren: 0.6,
    },
  },
};

const buttonVariants = {
  hidden: {
    opacity: 0,
    y: 30,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
};

export default function CTAButtons({ className = "" }: CTAButtonsProps) {
  return (
    <ButtonContainer
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <PrimaryButton variants={buttonVariants}>Contact Us</PrimaryButton>
      <OutlineButton variants={buttonVariants}>
        Book Consultation Now
      </OutlineButton>
    </ButtonContainer>
  );
}
