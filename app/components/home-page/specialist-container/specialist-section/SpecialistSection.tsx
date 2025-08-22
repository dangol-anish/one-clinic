"use client";

import React from "react";
import styled from "@emotion/styled";
import { motion, Variants } from "framer-motion";
import SpecialistHeadline from "../specialist-headline/SpecialistHeadline";
import SpecialistGrid from "../specialist-grid/SpecialistGrid";
import SpecialistButton from "../specialist-button/SpecialistButton";

// Styled motion wrapper for the whole section
const MotionBackgroundWrapper = styled(motion.div)`
  background-color: var(--color-white);
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 1em;

  @media (min-width: 768px) {
    gap: 30px;
    padding: 24px 2em;
  }

  @media (min-width: 1024px) {
    gap: 40px;
    padding: 32px 4em;
  }
`;

const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  margin: 0 auto;
  gap: 0.5em;
`;

// Animation variants
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

// Optional: staggered parent animation
const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export default function SpecialistSection() {
  return (
    <MotionBackgroundWrapper
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <ContentContainer>
        <motion.div variants={fadeUp}>
          <SpecialistHeadline />
        </motion.div>

        <motion.div variants={fadeUp}>
          <SpecialistGrid />
        </motion.div>

        <motion.div variants={fadeUp}>
          <SpecialistButton />
        </motion.div>
      </ContentContainer>
    </MotionBackgroundWrapper>
  );
}
