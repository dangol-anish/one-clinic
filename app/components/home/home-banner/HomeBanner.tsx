"use client";
import styled from "@emotion/styled";
import { motion } from "framer-motion";
import React from "react";
import BannerImage from "../image-wrapper";
import MainText from "../main-text";

// Wrapper with fade-in
const Wrapper = motion.create(styled.div`
  min-height: 90vh;

  background: var(--main-linear);
  margin: 1vh 2vw;

  display: flex;
  justify-content: center;
  position: relative;
  overflow: hidden;

   border-radius: 24px;

  @media (max-width: 768px) {
    margin: 1vh 1vw;
  }

  @media (max-width: 480px) {
    flex-direction: column;
    justify-content: center;
    align-items: center;
      border-radius: 24px 24px 0px 0px;
    margin: 1vh 0.5vw;

      min-height: 30vh;
        max-height: 80vh;
  }
`);

const HomeBanner = () => {
  return (
    <Wrapper
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <MainText />
      <BannerImage />
    </Wrapper>
  );
};

export default HomeBanner;
