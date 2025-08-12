"use client";
import styled from "@emotion/styled";
import React from "react";

import Image from "next/image";
import HomeBannerStills from "../home-banner-stills";
import HomeCarousel from "../home-carousel";

const Wrapper = styled.div`
  margin: 0 2vw;
  border-radius: 50px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  color: black;
  gap: 1rem;
  margin-bottom: 10vh;

  @media (max-width: 768px) {
    margin-top:
    border-radius: 20px;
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
  width: 100%;
  max-width: 900px;

  @media (max-width: 768px) {
    padding: 1rem 1.5rem;
  }
`;

const Heading = styled.h1`
  font-size: 28px;
  font-weight: 600;
  color: var(--heading);
  margin-bottom: 0.5rem;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 24px;
  }

  @media (max-width: 480px) {
    font-size: 22px;
  }
`;

const Description = styled.p`
  font-size: 20px;
  font-weight: 400;
  color: var(--description);
  text-align: center;

  @media (max-width: 768px) {
    font-size: 18px;
  }

  @media (max-width: 480px) {
    font-size: 16px;
  }
`;


const Text = styled.div`
  color: black;
  width: 100%;
  max-width: 700px;
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: 768px) {
    width: 90%;
  }
`;


const BannerImage = styled.div`
  height: 60vh;
  width: 100vw;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  z-index: 0;

  @media (max-width: 1024px) {
    height: 50vh;
  }

  @media (max-width: 600px) {
    height: auto;
    flex-direction: column;
    gap: 1.5rem;
  }
`;

const LeftStills = styled.div`
  position: absolute;
  top: 50%;
  left: 5vw;
  transform: translateY(-60%);
  display: flex;
  flex-direction: column;
  gap: 3rem;
  z-index: 10;

  @media (max-width: 1024px) {
    gap: 2rem;
    left: 2vw;
  }

  @media (max-width: 600px) {
    display: none;
  }
`;

const RightStills = styled.div`
  position: absolute;
  top: 50%;
  right: 5vw;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 3rem;
  z-index: 10;

  @media (max-width: 1024px) {
    gap: 2rem;
    right: 2vw;
  }

  @media (max-width: 600px) {
    display: none;
  }
`;

const StyledImage = styled(Image)`
  object-fit: contain;
  object-position: center center;
  width: 800px;
  height: 800px;

  @media (max-width: 1024px) {
    width: 600px;
    height: 600px;
  }

  @media (max-width: 600px) {
    width: 100%;
    max-width: 400px;
    height: auto;
    order: 2;
  }
`;


const CarouselWrapper = styled.div`
  width: 50%;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  max-height: 90%;
  padding: 20px 0;

  @media (max-width: 768px) {
    width: 90%;
    max-height: none;
    padding: 10px 0;
  }
`;

const HomeManagement = () => {
  return (
    <Wrapper>
      <Content>
        <Text>
          <Heading>Complete Admin Management Suite</Heading>
          <Description>
            Gain full control over matchroom operations, user moderation, wallet
            transactions, and reporting workflows — all in one place.
          </Description>
        </Text>
      </Content>
      <BannerImage>
        <LeftStills>
          <HomeBannerStills text="View all registered users" />
          <HomeBannerStills text="User Activity Tracking" />
          <HomeBannerStills text="Financial Overview" />
        </LeftStills>

        <StyledImage src="/home/laptop-new.png" width={400} height={400}  alt="laptop" />

        <RightStills>
          <HomeBannerStills text="Role & Permission Control" />
          <HomeBannerStills text="Quick Appointment Booking" />
          <HomeBannerStills text="Staff Management" />
        </RightStills>
      </BannerImage>
      <CarouselWrapper>
        <HomeCarousel />
      </CarouselWrapper>
    </Wrapper>
  );
};

export default HomeManagement;
