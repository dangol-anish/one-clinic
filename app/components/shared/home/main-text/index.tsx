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
`;

const Heading = styled.h1`
  font-size: 32px;
  font-weight: 600;
  color: var(--heading);
`;

const Description = styled.p`
  font-size: 18px;
  font-weight: 400;
  color: var(--description);
  margin: 1rem 0 2rem;
`;

const ButtonRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 380px;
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
`;

const StillsContainer = styled.div`
  position: relative;
  width: 100%;
  height: 0px;
  background: black;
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
  bottom: -100px;
  left: -120px;
`;

const BottomRightStill = styled.div`
  position: absolute;
  bottom: -100px;
  right: -120px;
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
