"use client";
import styled from "@emotion/styled";
import Image from "next/image";
import React from "react";
import HomeButtons from "../home-button";
import HomeBannerStills from "../home-banner-stills";

const Text = styled.div`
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
`;

const Heading = styled.h1`
  font-size: 32px;
  font-weight: 600;
  color: var(--heading);

  @media (max-width: 768px) {
    font-size: 28px;
  }

  @media (max-width: 480px) {
    font-size: 22px;
  }
`;


const Description = styled.p`
  font-size: 18px;
  font-weight: 400;
  color: var(--description);
  margin: 1rem 0 2rem;

  @media (max-width: 768px) {
    font-size: 16px;
    margin: 0.8rem 0 1.5rem;
  }

  @media (max-width: 480px) {
    font-size: 14px;
    margin: 0.5rem 0 1rem;
  }
`;


const ButtonRow = styled.div`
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

  /* Target second button (outline) */
  & > button:nth-of-type(2) {
    font-size: 14px;
    padding: 8px 14px;

    @media (max-width: 768px) {
      font-size: 12px;
      padding: 6px 12px;
    }

    @media (max-width: 480px) {
      font-size: 14px; /* back to normal or smaller as needed */
      padding: 8px 16px;
      width: 100%; /* full width on small screens */
    }
  }
`;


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
    max-height: none; // let it grow
    padding-bottom: 35vh; /* Add space equal or bigger than image height */
  }

  @media (max-width: 480px) {
    padding-bottom: 40vh; /* Slightly more padding for smaller phones */
  }
`;


const StillsContainer = styled.div`
  position: relative;
  width: 100%;
  height: 0px;
  background: black;

  @media (max-width: 1200px) {
    display: none; /* hides all stills on medium and smaller */
  }
`;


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
  left: -0px;
`;

const BottomRightStill = styled.div`
  position: absolute;
  bottom: -90px;
  right: -0px;
`;


const MainText = () => {
  return (
    <>
      <Content>
        <Text>
          <Heading>Powering Smarter Clinics, Every Day</Heading>
          <Description>
            Handle appointments, patient records, billing, inventory, and staff
            roles — all in one unified platform built to save time, reduce
            errors, and elevate your clinic's efficiency.
          </Description>
          <ButtonRow>
            <HomeButtons text={"Get Started For Free"} />
            <HomeButtons variant="outline" text="Book a Demo" />
          </ButtonRow>
        </Text>
        <StillsContainer>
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
    </>
  );
};

export default MainText;
