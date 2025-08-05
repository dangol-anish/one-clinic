"use client";

import React from "react";
import styled from "@emotion/styled";
import { motion } from "framer-motion";
import Image from "next/image";

const ImageContainer = styled(motion.div)`
  width: 90%;
  max-width: 60rem;
  aspect-ratio: 1;
  border-radius: 50%;
  overflow: hidden;
  position: relative;
  background: linear-gradient(to left, #fff6ee, #ffdfd6);
`;

const StyledImage = styled(motion.div)`
  width: 100%;
  height: 100%;
  position: relative;
`;

// Animation variants
const containerVariants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
    rotate: -5,
  },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
  },
};

const imageVariants = {
  hidden: {
    opacity: 0,
    scale: 1.1,
  },
  visible: {
    opacity: 1,
    scale: 1.05,
  },
};

export default function CircularImage() {
  return (
    <ImageContainer
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <StyledImage
        variants={imageVariants}
        initial="hidden"
        animate="visible"
        transition={{ duration: 1.2, delay: 0.4 }}
      >
        <Image
          src="/hero-section-main-image.png"
          alt="Doctor treating patient"
          fill
          sizes="(max-width: 768px) 90vw, 60rem"
          priority
          style={{
            objectFit: "contain",
            transform: "scale(1.05)",
            objectPosition: "right",
          }}
        />
      </StyledImage>
    </ImageContainer>
  );
}
