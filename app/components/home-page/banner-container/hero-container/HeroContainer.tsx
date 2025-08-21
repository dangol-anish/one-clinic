"use client";

import React from "react";
import styled from "@emotion/styled";
import { motion } from "framer-motion";
import HeroSection from "../hero-section/HeroSection";
import HeroImage from "../hero-image";
import HeroBadge from "../hero-badge/HeroBadge";

const Container = styled(motion.div)`
  width: 100%;
  margin: 0 auto;
  padding: 0 1rem;
  padding-top: 2rem;
  padding-bottom: 2rem;
  position: relative;

  /* Mobile (< 640px) */
  @media (max-width: 639px) {
    padding: 0 0.5rem;
    padding-top: 1rem;
    padding-bottom: 1rem;
  }

  /* Tablet (≥ 640px and < 1024px) */
  @media (min-width: 640px) and (max-width: 1023px) {
    padding: 0 2rem;
    padding-top: 2rem;
    padding-bottom: 2rem;
  }

  /* Large (≥ 1024px) */
  @media (min-width: 1024px) {
    padding: 0 4rem;
    padding-top: 3rem;
    padding-bottom: 3rem;
  }
`;

const GridContainer = styled.div`
  display: grid;
  gap: 3rem;
  align-items: center;

  /* Mobile (default) - 1 column */
  grid-template-columns: 1fr;

  /* Tablet (≥ 768px and < 1024px) - 2 columns */
  @media (min-width: 768px) and (max-width: 1023px) {
    grid-template-columns: 1fr 1fr;
  }

  /* Large screens (≥ 1024px) - keep your original */
  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const ImageWrapper = styled(motion.div)`
  position: relative;
  display: none; /* Hidden on mobile */

  /* Tablet (≥ 768px) */
  @media (min-width: 768px) {
    display: flex;
    justify-content: flex-end;
  }

  /* Large (≥ 1024px) */
  @media (min-width: 1024px) {
    justify-content: flex-end; /* Keep original */
  }
`;

const BadgeWrapper = styled(motion.div)`
  position: absolute;
  left: -40px;
  top: 150px;
  z-index: 10;
`;

const ButterflyWrapper = styled(motion.div)`
  position: absolute;
  z-index: 1;
  pointer-events: none;
`;

// Butterfly component
const Butterfly = ({ size = 25, opacity = 1 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 25 25"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ opacity }}
  >
    <path
      d="M24.8558 14.8886C24.9135 14.0182 24.551 13.2275 23.7812 12.5422C22.4772 11.3813 20.0076 10.766 17.1739 10.8957C16.1353 10.9362 15.1043 11.0913 14.0998 11.3582L16.7969 8.32853C17.1252 7.9597 16.9312 7.37374 16.4476 7.2738C16.2231 7.22743 15.991 7.30431 15.8386 7.47548L13.1415 10.5052C13.2916 9.47806 13.328 8.43752 13.2498 7.40244C13.0523 4.57419 12.1544 2.19175 10.8503 1.03087C10.0765 0.34203 9.24915 0.0735477 8.39126 0.231657C7.44423 0.406313 6.51803 1.0962 5.56045 2.34072C4.72815 3.42197 4.00347 4.75215 3.46475 5.78985C2.20751 8.21189 2.77743 9.90156 3.46611 10.8983C0.143563 11.8604 -0.891459 16.0585 1.60307 18.4549C2.76079 19.567 4.42388 19.977 5.96588 19.5305C5.39457 22.9424 8.73099 25.6933 11.9714 24.4821C13.4753 23.92 14.5651 22.5983 14.8303 21.0148C15.8956 21.5868 17.6443 21.954 19.9045 20.4248C22.2785 18.8208 24.7216 16.9077 24.8558 14.8886ZM2.49539 17.6405C0.667584 15.9659 1.33798 12.9407 3.7021 12.195C4.64727 11.8969 5.67705 12.0506 6.49397 12.6118C6.89864 12.8998 7.46342 12.6418 7.51056 12.1473C7.53244 11.9178 7.43023 11.6941 7.24241 11.5604C6.59709 11.1035 5.84191 10.8264 5.05425 10.7575C4.31351 10.1425 3.35278 8.79057 4.60246 6.38183C5.25357 5.12785 6.98205 1.79698 8.62286 1.4942C9.07911 1.40939 9.52851 1.57184 9.99727 1.98913C11.0258 2.90475 11.7995 5.06496 11.9692 7.49197C12.1441 9.9679 11.6736 12.1542 10.7437 13.1987L7.02369 17.3775C5.84585 18.7006 3.81847 18.8183 2.49539 17.6405ZM19.1855 19.3624C16.9384 20.8833 15.4891 20.0883 14.791 19.4253C14.6318 18.6508 14.2691 17.9326 13.7402 17.3448C13.4086 16.9747 12.8006 17.1023 12.6459 17.5746C12.5741 17.7938 12.6246 18.0346 12.7786 18.2064C14.4408 20.0443 13.4902 22.9924 11.0674 23.5131C8.64456 24.0337 6.56673 21.7363 7.32727 19.3778C7.46384 18.9542 7.68676 18.5636 7.98194 18.2305L11.702 14.0517C12.6318 13.0072 14.7497 12.2875 17.2285 12.1738C19.6604 12.0629 21.8957 12.5813 22.9282 13.5004C23.3969 13.9177 23.6087 14.3439 23.5796 14.8075C23.4648 16.4688 20.3557 18.5705 19.1855 19.3624Z"
      fill="var(--primary-color)"
    />
  </svg>
);

// More subtle animation variants
const containerVariants = {
  hidden: {
    opacity: 0,
    y: 30, // Reduced from 100
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const imageVariants = {
  hidden: {
    opacity: 0,
    x: 20, // Reduced from 50
    scale: 0.95, // Reduced from 0.9
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
};

const badgeVariants = {
  hidden: {
    opacity: 0,
    scale: 0.9, // Reduced from 0.5
    rotate: -5, // Reduced from -10
  },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
  },
};

const butterflyVariants = {
  hidden: {
    opacity: 0,
    scale: 0.95, // Reduced from 0.8
  },
  visible: {
    opacity: 1,
    scale: 1,
  },
};

export default function HeroContainer() {
  return (
    <Container
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.6, ease: "easeOut" }} // Reduced duration from 0.8
    >
      {/* Butterflies positioned to match the reference image */}

      {/* Top left area - small butterfly */}
      <ButterflyWrapper
        style={{ top: "50px", left: "8%" }}
        variants={butterflyVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.2, duration: 0.4 }} // Reduced delays and duration
      >
        <Butterfly size={18} opacity={0.4} />
      </ButterflyWrapper>

      {/* Top center-left */}
      <ButterflyWrapper
        style={{ top: "80px", left: "25%" }}
        variants={butterflyVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.25, duration: 0.4 }}
      >
        <Butterfly size={16} opacity={0.3} />
      </ButterflyWrapper>

      {/* Right side - top area near the image */}
      <ButterflyWrapper
        style={{ top: "40px", right: "12%" }}
        variants={butterflyVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        <Butterfly size={22} opacity={0.5} />
      </ButterflyWrapper>

      {/* Right side - middle area */}
      <ButterflyWrapper
        style={{ top: "45%", right: "5%" }}
        variants={butterflyVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.35, duration: 0.4 }}
      >
        <Butterfly size={20} opacity={0.6} />
      </ButterflyWrapper>

      {/* Left side - middle area */}
      <ButterflyWrapper
        style={{ top: "55%", left: "3%" }}
        variants={butterflyVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.4, duration: 0.4 }}
      >
        <Butterfly size={17} opacity={0.4} />
      </ButterflyWrapper>

      {/* Bottom area - scattered */}
      <ButterflyWrapper
        style={{ bottom: "25%", left: "15%" }}
        variants={butterflyVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.45, duration: 0.4 }}
      >
        <Butterfly size={19} opacity={0.5} />
      </ButterflyWrapper>

      {/* Bottom right area */}
      <ButterflyWrapper
        style={{ bottom: "15%", right: "25%" }}
        variants={butterflyVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.5, duration: 0.4 }}
      >
        <Butterfly size={21} opacity={0.4} />
      </ButterflyWrapper>

      {/* Additional butterfly in the center-right area */}
      <ButterflyWrapper
        style={{ top: "65%", right: "18%" }}
        variants={butterflyVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.55, duration: 0.4 }}
      >
        <Butterfly size={15} opacity={0.3} />
      </ButterflyWrapper>

      <GridContainer>
        <HeroSection />
        <ImageWrapper
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3, duration: 0.6 }} // Reduced delay and duration
        >
          <HeroImage />
          <BadgeWrapper
            variants={badgeVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.8, duration: 0.4 }} // Reduced delay and duration
          >
            <HeroBadge />
          </BadgeWrapper>
        </ImageWrapper>
      </GridContainer>
    </Container>
  );
}
