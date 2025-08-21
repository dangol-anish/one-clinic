"use client";

import React, { useRef } from "react";
import styled from "@emotion/styled";
import { motion, useAnimation, Variants } from "framer-motion";
import { useInView } from "react-intersection-observer";
import TestimonialHeadline from "../testimonial-headline/TestimonialHeadline";
import TestimonialGrid from "../testimonial-grid/TestimonialGrid";

const BackgroundWrapper = styled.div`
  background: var(--banner-gradient);
  width: 100%;
  padding: 80px 0;
  position: relative;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 30px;
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 1) 0%,
      rgba(255, 255, 255, 0.8) 30%,
      rgba(255, 255, 255, 0.3) 70%,
      rgba(255, 255, 255, 0) 100%
    );
    z-index: 1;
  }

  &::after {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 30px;
    background: linear-gradient(
      0deg,
      rgba(255, 255, 255, 1) 0%,
      rgba(255, 255, 255, 0.8) 30%,
      rgba(255, 255, 255, 0.3) 70%,
      rgba(255, 255, 255, 0) 100%
    );
    z-index: 1;
  }
`;

const ContentContainer = styled(motion.div)`
  display: flex;
  flex-direction: column;
  width: 90%;
  margin: 0 auto;
  gap: 1em;
  position: relative;
  z-index: 2;
`;

const containerVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export default function TestimonialSection() {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  React.useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [inView, controls]);

  return (
    <BackgroundWrapper>
      <ContentContainer
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={containerVariants}
      >
        <TestimonialHeadline />
        <TestimonialGrid />
      </ContentContainer>
    </BackgroundWrapper>
  );
}
