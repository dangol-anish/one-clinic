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
`;

const Text = styled.div`
  color: white;
  width: 60%;
  height: 100%;
  z-index: 999;
  display: flex;
  flex-direction: column;
`;

const Heading = styled.h1`
  font-size: 28px;
  font-weight: 600;
  color: var(--heading);
`;

const Description = styled.p`
  font-size: 20px;
  font-weight: 400;
  color: var(--description);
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

const BannerImage = styled.div`
  height: 60vh;
  width: 100vw;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative; /* for z-index control */
  z-index: 0; /* lowest */
`;

const StillsContainer = styled.div`
  position: relative; /* important for z-index */
  width: 100%;
  height: 60vh; /* match image height */
  pointer-events: none; /* so stills don’t block mouse events */
  background: transparent; /* remove blue background if not needed */
  z-index: 5; /* higher than BannerImage */
  background: black;
`;

const StyledImage = styled(Image)`
  object-fit: cover;
  object-position: center center;
`;

const LeftStills = styled.div`
  position: absolute;
  top: 50%;
  left: 5vw;
  transform: translateY(-60%);
  display: flex;
  flex-direction: column;
  gap: 3rem;
  z-index: 10; /* above image */
`;

const LeftStillsMiddle = styled.div`
  position: absolute;
  top: 50%;
  left: 5vw;
  transform: translateY(-60%);
  display: flex;
  flex-direction: column;
  gap: 3rem;
  z-index: 10; /* above image */
`;

const RightStillsMiddle = styled.div`
  position: absolute;
  top: 50%;
  left: 5vw;
  transform: translateY(-60%);
  display: flex;
  flex-direction: column;
  gap: 3rem;
  z-index: 10; /* above image */
`;

const RightStills = styled.div`
  position: absolute;
  top: 50%;
  right: 5vw;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 3rem;
  z-index: 10; /* above image */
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
    display: none;
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: fit-content;
  height: fit-content;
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
        <StyledImage
          src="/home/laptop.png"
          width={600}
          height={600}
          alt="mobile"
        />
        <RightStills>
          <HomeBannerStills text="Role & Permission Control" />
          <HomeBannerStills text="Quick Appointment Booking" />
          <HomeBannerStills text="Staff Management" />
        </RightStills>
      </BannerImage>
      <HomeCarousel />
    </Wrapper>
  );
};

export default HomeManagement;
