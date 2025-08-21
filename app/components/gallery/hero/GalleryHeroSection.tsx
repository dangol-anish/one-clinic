"use client";

import React from "react";
import styled from "@emotion/styled";

import { motion } from "framer-motion";
import GalleryCTAButtons from "./GalleryCTAButtons";

const SectionContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1em;

  justify-content: center;



  /* Mobile adjustments */
  @media (max-width: 768px) {
    
    align-items: center; /* Optional: center for mobile readability */
    font-size: var(--font-body-size);
  }

  @media (max-width: 480px) {
 
   
  }
`;

const SuperTitle = styled.div`
  width: 100%;
  font-size: var(--font-title-size);
  font-weight: var(--font-title-weight);
  color: var(--color-highlight);
  text-align: left;

  @media (max-width: 768px) {
  margin-top:1em;
    text-align: center;
    font-size: var(--font-small-title-size);
  }
`;

const MainHeadline = styled(motion.h1)`
  font-size: var(--font-h2-size);
  text-align: center;
  font-weight: var(--font-button-weight);

  @media (min-width: 768px) {
    display: block;
    font-size: var(--font-h1-size);
    line-height: 1.2;
    font-weight: var(--font-h1-weight);
    text-align: left;
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h1-size); /* Keep your original large style */
  }
`;

const Description = styled(motion.p)`
  font-size: var(--font-title-size);
  color: var(--text-secondary);
  text-align: center;
  font-size: var(--font-small-text-size);
   width: 90%;

  @media (min-width: 768px) {
    display: block;
    font-size: var(--font-h3-size);
    color: var(--text-secondary);
    width: 100%;
    line-height: 1.6;
    text-align: left;
  }
`;

const headlineVariants = {
  hidden: {
    opacity: 0,
    y: 50,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
};

const descriptionVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function GalleryHeroSection() {
  return (
    <SectionContainer>
      <SuperTitle>#1 Trusted Dermatology Care in [Your City]</SuperTitle>
      <MainHeadline variants={headlineVariants}>
       A glimpse into our space, <br/>
       our people, and the care<br/>
      we provide.
      </MainHeadline>

      <Description variants={descriptionVariants}>
    Comprehensive dermatology solutions — from advanced procedures to trusted skincare products and accurate lab diagnostics.
      </Description>
      <GalleryCTAButtons />
    </SectionContainer>
  );
}
