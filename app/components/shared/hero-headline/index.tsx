"use client";

import React from "react";
import styled from "@emotion/styled";
import { motion } from "framer-motion";

interface HeroHeadlineProps {
  className?: string;
}

const HeadlineContainer = styled(motion.div)`
  display: flex;
  flex-direction: column;
`;

const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const MainHeadline = styled(motion.h1)`
  font-size: 54px;
  line-height: 1.2;
  font-weight: bold;

  @media (min-width: 1024px) {
    font-size: 3rem;
  }
`;

const SoftPeachSpan = styled.span`
  color: #f5917e !important;
`;

const PrimaryDarkSpan = styled.span`
  color: #352944 !important;
`;

const Description = styled(motion.p)`
  font-size: 1.125rem;
  color: #8b8b8b;
  width: 100%;
  line-height: 1.6;
`;

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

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

export default function HeroHeadline({ className = "" }: HeroHeadlineProps) {
  return (
    <HeadlineContainer
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <ContentContainer>
        <MainHeadline variants={headlineVariants}>
          <SoftPeachSpan>Expert Care</SoftPeachSpan>
          <PrimaryDarkSpan> for Your</PrimaryDarkSpan>
          <br />
          <PrimaryDarkSpan>Skin, Hair & Nails</PrimaryDarkSpan>
        </MainHeadline>

        <Description variants={descriptionVariants}>
          Trust board-certified specialists for personalized, evidence-based
          treatments.
        </Description>
      </ContentContainer>
    </HeadlineContainer>
  );
}
