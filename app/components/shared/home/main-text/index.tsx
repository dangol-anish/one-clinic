"use client";
import styled from "@emotion/styled";
import { motion } from "framer-motion";
import React from "react";
import HomeButtons from "../home-button";
import HomeBannerStills from "../home-banner-stills";

const Text = motion.create(styled.div`
  color: white;
  width: 100%;
  height: 100%;
  z-index: 999;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  @media (max-width: 480px) {
    padding: 0 1rem;
  }
`);

const Heading = motion.create(styled.h1`
  font-size: var(--font-h2-size); /* Mobile */
  line-height: 1.3;
  font-weight: var(--font-h1-weight);
  color: var(--heading);

  @media (min-width: 768px) {
    font-size: var(--font-h2-size); ; /* Tablet */
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h1half-size); /* Desktop */
  }
`);

const Description = motion.create(styled.p`
  font-size: 16px;
  font-weight: 400;
  color: var(--description);
  margin: 1rem 0 1rem;
  width: 50vw;

  @media (max-width: 768px) {
    font-size: 16px;
    margin: 0.8rem 0 1.5rem;
     width: 80vw;
  }

  @media (max-width: 480px) {
    font-size: 14px;
    margin: 0.5rem 0 1rem;
     width: 80vw;
  }
`);

const ButtonRow = motion.create(styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 380px;

  @media (max-width: 768px) {
    width: 100%;
    justify-content: center;
  }

  @media (max-width: 480px) {
    flex-direction: column;
    width: 100%;
    gap: 0.8rem;
  }

  & > button:nth-of-type(2) {
    font-size: 14px;
    padding: 8px 14px;

    @media (max-width: 768px) {
      font-size: 12px;
      padding: 6px 12px;
    }

    @media (max-width: 480px) {
      font-size: 14px;
      padding: 8px 16px;
      width: 100%;
    }
  }
`);

const Content = styled.div`
  z-index: 1;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  text-align: center;
  min-width: 80vw;
  max-height: 45vh;

  @media (max-width: 768px) {
    max-height: none;
    padding-bottom: 30vh;
  
  }

  @media (max-width: 480px) {
    padding-bottom: 20vh;
  }
`;

const StillsContainer = motion.create(styled.div`
  position: relative;
  width: 100%;
  height: 0px;
  background: black;

  @media (max-width: 1200px) {
    display: none;
  }
`);

const TopLeftStill = styled.div`
  position: absolute;
  top: -20px;
  left: 140px;
`;
const TopRightStill = styled.div`
  position: absolute;
  top: -20px;
  right: 140px;
`;
const BottomLeftStill = styled.div`
  position: absolute;
  bottom: -90px;
  left: -60px;
`;
const BottomRightStill = styled.div`
  position: absolute;
  bottom: -90px;
  right: -50px;
`;

const MainText = () => {
  return (
    <Content>
      <Text
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Heading
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
        >
          Powering Smarter Clinics, Every Day
        </Heading>

        <Description
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
        >
          Handle appointments, patient records, billing, inventory, and staff
          roles — all in one unified platform built to save time, reduce
          errors, and elevate your clinic&apos;s efficiency.
        </Description>

        <ButtonRow
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6, ease: "easeOut" }}
        >
          <HomeButtons text={"Get Started For Free"} />
          <HomeButtons variant="outline" text="Book a Demo" />
        </ButtonRow>
      </Text>

      <StillsContainer
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.8, ease: "easeOut" }}
      >
        <TopLeftStill>
          <HomeBannerStills text="Smart Management at Your Fingertips" />
        </TopLeftStill>
        <TopRightStill>
          <HomeBannerStills text="Admin Power. Zero Complexity." />
        </TopRightStill>
        <BottomLeftStill>
          <HomeBannerStills text="Built for Players. Powered by You." />
        </BottomLeftStill>
        <BottomRightStill>
          <HomeBannerStills text="Quick Appointment Booking" />
        </BottomRightStill>
      </StillsContainer>
    </Content>
  );
};

export default MainText;
