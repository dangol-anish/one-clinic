"use client";
import styled from "@emotion/styled";
import Image from "next/image";
import { motion } from "framer-motion";
import React from "react";

const ImageWrapper = motion.create(styled.div`
  position: absolute;
  bottom: 0;
  display: flex;
  justify-content: center;
  width: 100%;
  height: 70%;
  overflow: hidden;
  z-index: 0;

  @media (max-width: 768px) {
    height: 50%;
  }

  @media (max-width: 480px) {
    height: 40%;
    width: 90%;
  }
`);

const StyledImage = styled(Image)`
  height: 100%;
  width: auto;
  object-fit: contain;
  object-position: center bottom;
`;

const BannerImage = () => {
  return (
    <ImageWrapper
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
    >
      <StyledImage
        src="/home/banner-img.svg"
        width={100}
        height={100}
        alt="hello"
      />
    </ImageWrapper>
  );
};

export default BannerImage;
