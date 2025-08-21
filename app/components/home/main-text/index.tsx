"use client";
import styled from "@emotion/styled";
import { motion } from "framer-motion";
import React from "react";
import HomeButtons from "../home-button";
import HomeBannerStills from "../home-banner-stills";
import { useRouter } from "next/navigation";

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
  font-size: 40px;
  font-weight: 600;
  color: var(--heading);

  @media (max-width: 768px) {
    font-size: 28px;
    margin-top: 1em;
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
    width: 80vw;
  }

  @media (max-width: 480px) {
    font-size: 14px;
    width: 90vw;
    margin: 0;
    margin-top: 1em;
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
    margin-top: 2em;
    width: 100%;
    gap: 0.8rem;
  }
`);

const Content = styled.div`
  z-index: 1;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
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

// --- Stills Container ---
const StillsContainer = motion.create(styled.div`
  position: relative;
  width: 100%;
  height: 0;

  @media (max-width: 1200px) {
    height: auto;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.8rem;
    margin-top: 1.5rem;
  }
`);

// --- Floating Animation Wrapper ---
const FloatingWrapper = motion.create(styled.div`
  width: 100%;
  height: 100%;
  display: inline-block;
`);

// --- Desktop positioning (without motion.create) ---
const TopLeftStill = styled.div`
  position: absolute;
  top: -50px;
  left: 40px;

  @media (max-width: 1200px) {
    position: relative;
    top: 0;
    left: 0;
    transform: translate(-10%, -10%);
  }
`;

const TopRightStill = styled.div`
  position: absolute;
  top: -50px;
  right: 120px;

  @media (max-width: 1200px) {
    position: relative;
    top: 0;
    right: 0;
    transform: translate(5%, -5%);
  }
`;

const BottomLeftStill = styled.div`
  position: absolute;
  bottom: -50px;
  left: -50px;

  @media (max-width: 1200px) {
    position: relative;
    bottom: 0;
    left: 0;
    transform: translate(20%, 10%);
  }
`;

const BottomRightStill = styled.div`
  position: absolute;
  bottom: -50px;
  right: -40px;

  @media (max-width: 1200px) {
    position: relative;
    bottom: 0;
    right: 0;
    transform: translate(-20%, 15%);
  }
`;

const MainText = () => {
  const router = useRouter();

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
          roles — all in one unified platform built to save time, reduce errors,
          and elevate your clinic&apos;s efficiency.
        </Description>

        <ButtonRow
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6, ease: "easeOut" }}
        >
          <HomeButtons
            text={"Get Started"}
            onClick={() => router.push("/register")}
          />
          <HomeButtons variant="outline" text="Book a Demo" />
        </ButtonRow>
      </Text>

      {/* Stills with Floating Animation */}
      <StillsContainer
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.8, ease: "easeOut" }}
      >
        <TopLeftStill>
          <FloatingWrapper
            animate={{ y: [-5, 5, -5] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <HomeBannerStills text="Smart Management at Your Fingertips" />
          </FloatingWrapper>
        </TopLeftStill>

        <TopRightStill>
          <FloatingWrapper
            animate={{ y: [-5, 5, -5] }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
          >
            <HomeBannerStills text="Admin Power. Zero Complexity." />
          </FloatingWrapper>
        </TopRightStill>

        <BottomLeftStill>
          <FloatingWrapper
            animate={{ y: [-5, 5, -5] }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          >
            <HomeBannerStills text="Built for Players. Powered by You." />
          </FloatingWrapper>
        </BottomLeftStill>

        <BottomRightStill>
          <FloatingWrapper
            animate={{ y: [-5, 5, -5] }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.5,
            }}
          >
            <HomeBannerStills text="Quick Appointment Booking" />
          </FloatingWrapper>
        </BottomRightStill>
      </StillsContainer>
    </Content>
  );
};

export default MainText;
