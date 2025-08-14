"use client";

import React, { useRef } from "react";
import styled from "@emotion/styled";
import { motion, useInView } from "framer-motion";
import FeatureHeadline from "../feature-headline";
import FeatureGrid from "../feature-grid";
import FeatureButton from "../feature-button";

const SectionContainer = styled.div`
  background-color: var(--color-white);
  display: flex;
  flex-direction: column;
  gap: 0.5em;; /* smaller gap on mobile */
  padding: 16px 1em; /* mobile padding */

  /* Tablet (≥768px) */
  @media (min-width: 768px) {
    gap: 30px;
    padding: 24px 2em;
  }

  /* Desktop (≥1024px) */
  @media (min-width: 1024px) {
    gap: 40px;
    padding: 32px 4em;
  }
`;


const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const, // ✅ fixed easing type
    },
  },
};

export default function FeatureSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <SectionContainer ref={ref}>
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <FeatureHeadline />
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
