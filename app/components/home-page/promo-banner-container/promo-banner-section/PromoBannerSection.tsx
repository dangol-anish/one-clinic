"use client";

import React from "react";
import styled from "@emotion/styled";
import { motion, Variants } from "framer-motion";
import PromoBanner from "../../promo-container/promo-banner/PromoBanner";

// Motion-wrapped container
const MotionSectionContainer = styled(motion.section)`
  width: 100%;
  background: white;
  padding: 1em 0;
  display: flex;
  justify-content: center;

  @media (min-width: 768px) {
  }
`;

const ContentWrapper = styled.div`
  width: 90%;

  @media (min-width: 768px) {
    width: 80%;
  }
`;

// Animation variant
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut", // valid easing value
    },
  },
};

export default function PromoBannerSection() {
  return (
    <MotionSectionContainer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
    >
      <ContentWrapper>
        <PromoBanner
          limitedText="Limited Bookings"
          mainHeadline="Free Cosmetic Consultation This Month"
          subHeadline="Get personalized Botox/filler advice at no cost"
          buttonText="Claim My Free Visit"
          imageSrc="/promo-banner/promobanner1.jpg"
        />
      </ContentWrapper>
    </MotionSectionContainer>
  );
}
