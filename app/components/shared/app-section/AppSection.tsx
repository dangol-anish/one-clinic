"use client";
import React from 'react'
import styled from "@emotion/styled";
import Image from 'next/image';
import MobileBannerImage from "../../../../public/home-page/mobiles.svg";
import FloatingBadge from './floating-badge/FloatingBadge';

const OuterWrapper = styled.div`
background: white;
height: 120vh;
  @media (max-width: 768px) {
    display: none;
  }
`;


const Wrapper = styled.div`
  min-height: 110vh;
  background: var(--color-primary);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
margin-bottom: 5vh;


  @media (max-width: 768px) {
    display: none;
  }
`;



const Container = styled.div`
background: var(--color-primary);
display: flex;
flex-direction:column;
align-items: center;
gap: 1.2em;
`;



const SuperTitle = styled.div`

color: var(--color-white);
font-weight: 500;

margin-top: 1em;

  @media (min-width: 768px) {
    font-size: var(--font-h4-size); ; /* Tablet */
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h3-size); /* Desktop */
    font-weight: var(--font-h3-weight);
  }
`;

const MainHeadline = styled.h2`
  font-size: var(--font-h2-size); /* Mobile */
  line-height: 1.3;
  font-weight: var(--font-h1-weight);
  text-align: center;
  color: var(--color-white);

  @media (min-width: 768px) {
    font-size: var(--font-h2-size); ; /* Tablet */
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h1half-size); /* Desktop */
  }
`;

const SoftPeachSpan = styled.span`
  color: var(--color-highlight) !important;
`;

const FloatingBadgeContainer = styled.span`

  width: 75%;
`;

const Description = styled.p`
  display: none;
 
  line-height: 1.6;
  max-width: 90%;
  margin: 0 auto;
    text-align:center;
  color: var(--color-white);

  padding: 0 12px;
  font-size: var(--font-body-size);

  @media (min-width: 768px) {
   display: flex;
    font-size: var(--font-h4-size);
    max-width: 70%;
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h4-size);
    max-width: 90%;

  }
`;

const AppSection = () => {
  return (
    <OuterWrapper>
    <Wrapper>

        <Container>
 <SuperTitle>Your clinic. Always in your pocket.</SuperTitle>
        <MainHeadline>

            The Ultimate
            <br />
            <SoftPeachSpan>Appointment Booking</SoftPeachSpan>

         App
          
          </MainHeadline>
          <Description>
          Book appointments, track treatments, and access reports anytime with our mobile app — seamless care at your fingertips.
          </Description>
          
        </Container>
        <FloatingBadgeContainer>
 <FloatingBadge/>

        </FloatingBadgeContainer>
       
        <Image
        src={MobileBannerImage}
        width="800"
        height="800"
        alt='Mobile banner'
       />
    </Wrapper>
    </OuterWrapper>
  )
}

export default AppSection