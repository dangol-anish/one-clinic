"use client";

import React, { useRef } from "react";
import styled from "@emotion/styled";
import { motion, useInView } from "framer-motion";
import FeatureHeadline from "../feature-headline/FeatureHeadline";
import FeatureGrid from "../feature-grid/FeatureGrid";
import FeatureButton from "../feature-button/FeatureButton";

// Styled container
const SectionContainer = styled.div`
  background-color: var(--color-white);
  display: flex;
  flex-direction: column;
  gap: 0.5em; /* mobile gap */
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

// Framer motion variant
const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

// Props type
interface HeadlinePart {
  text: string;
  color: "softPeach" | "primaryDark";
}

interface FeatureSectionProps {
  headlineParts: HeadlinePart[];
  description?: string;
}

export default function FeatureSection({
  headlineParts,
  description,
}: FeatureSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <SectionContainer ref={ref}>
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <FeatureHeadline
          headlineParts={headlineParts}
          description={description}
        />
      </motion.div>

      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" as const }}
      >
        <FeatureGrid />
      </motion.div>

      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" as const }}
      >
        <FeatureButton />
      </motion.div>
    </SectionContainer>
  );
}
