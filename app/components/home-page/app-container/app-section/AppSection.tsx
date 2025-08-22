"use client";
import React from "react";
import styled from "@emotion/styled";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import MobileBannerImage from "@/public/home-page/mobiles.svg";
import FloatingBadge from "./floating-badge/FloatingBadge";

const OuterWrapper = styled.div`
  background: white;
  height: 120vh;
  @media (max-width: 768px) {
    display: none;
  }
`;

// Use motion with styled safely
const MotionWrapper = styled(motion.div)`
  min-height: 120vh;
  background: var(--color-primary);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 5vh;

  @media (max-width: 768px) {
    display: none;
  }
`;

const Container = styled.div`
  background: var(--color-primary);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.2em;
  padding-top: 3em;
`;

const SuperTitle = styled(motion.div)`
  color: var(--color-white);
  font-weight: 500;
  margin-top: 1em;

  @media (min-width: 768px) {
    font-size: var(--font-h4-size);
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h3-size);
    font-weight: var(--font-h3-weight);
  }
`;

const MainHeadline = styled(motion.h2)`
  font-size: var(--font-h2-size);
  line-height: 1.3;
  font-weight: var(--font-h1-weight);
  text-align: center;
  color: var(--color-white);

  @media (min-width: 768px) {
    font-size: var(--font-h2-size);
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h1half-size);
  }
`;

const SoftPeachSpan = styled.span`
  color: var(--color-highlight) !important;
`;

const FloatingBadgeContainer = styled(motion.div)`
  display: flex;
  justify-content: center;
  width: 100%;
  margin: 2rem 0;
`;

const Description = styled(motion.p)`
  display: none;
  line-height: 1.6;
  max-width: 90%;
  margin: 0 auto;
  text-align: center;
  color: var(--color-white);
  padding: 0 12px;
  font-size: var(--font-body-size);

  @media (min-width: 768px) {
    display: flex;
    font-size: var(--font-h4-size);
    max-width: 70%;
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h4-size);
    max-width: 90%;
  }
`;

const FloatingImage = styled(motion.div)`
  display: flex;
  justify-content: center;
  width: 100%;
  margin: 2rem 0;
`;

// Explicitly type variants to avoid TS errors
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut", // valid Framer Motion ease value
    },
  },
};

const AppSection: React.FC = () => {
  return (
    <OuterWrapper>
      <MotionWrapper
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <Container>
          <SuperTitle variants={fadeUp}>
            Your clinic. Always in your pocket.
          </SuperTitle>
          <MainHeadline variants={fadeUp}>
            The Ultimate
            <br />
            <SoftPeachSpan>Appointment Booking</SoftPeachSpan>
            App
          </MainHeadline>
          <Description variants={fadeUp}>
            Book appointments, track treatments, and access reports anytime with
            our mobile app — seamless care at your fingertips.
          </Description>
        </Container>

        <FloatingBadgeContainer variants={fadeUp}>
          <FloatingBadge />
        </FloatingBadgeContainer>

        <motion.div variants={fadeUp}>
          <Image
            src={MobileBannerImage}
            width={800}
            height={800}
            alt="Mobile banner"
          />
        </motion.div>
      </MotionWrapper>
    </OuterWrapper>
  );
};

export default AppSection;
