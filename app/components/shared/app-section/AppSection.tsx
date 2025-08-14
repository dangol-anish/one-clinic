"use client";
import React from 'react'
import styled from "@emotion/styled";

const Wrapper = styled.div`
  min-height: 100vh;
  background: var(--color-primary);
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: 768px) {
    display: none;
  }
`;



const Container = styled.div`
background: var(--color-primary);
display: flex;
flex-direction:column;
align-items: center;
gap: 0.5em;
`;



const SuperTitle = styled.div`
background: var(--color-primary);
color: var(--color-white);


  @media (min-width: 768px) {
    font-size: var(--font-h4-size); ; /* Tablet */
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h3-size); /* Desktop */
    font-weight: var(--font-h4-weight);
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

const PrimaryDarkSpan = styled.span`
  color: var(--text-primary) !important;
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
    max-width: 80%;

  }
`;

const AppSection = () => {
  return (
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
       
    </Wrapper>
  )
}

export default AppSection