"use client";
import React from "react";
import styled from "@emotion/styled";


const OuterWrapper = styled.div`
background: white;
height: 100%;
`;

const Wrapper = styled.div`
background: white;
  background: var(--primary-color);
  border-radius: 16px;
  width: 80%;

  /* Center horizontally */
  margin-left: auto;
  margin-right: auto;


  /* Optional: Center vertically if parent has a set height */
  /* display: flex;
     justify-content: center;
     align-items: center; */

  /* Tablet adjustments */
  @media (max-width: 1024px) {
    margin: clamp(1vh, 4vh, 8vh) auto; /* keep vertical margin responsive */
    
  }

  /* Mobile adjustments */
  @media (max-width: 768px) {
    border-radius: 12px;
    width: 90%;
    margin-left: auto;
    margin-right: auto;
  }

  /* Small mobile adjustments */
  @media (max-width: 480px) {
  
    margin: 5vh auto; /* auto horizontal centering */
  }
`;


const Container = styled.div`
  display: flex;
  flex-direction: row;
  background: transparent;
  justify-content: space-between;
  align-items: center;
  padding: 28px 36px;


  @media (max-width: 768px) {
    flex-direction: column;
    gap: 16px;
    padding: 24px 20px;
  }
`;

const CallTextBlock = styled.div`
  flex: 1;
  width: 100%;

    @media (max-width: 768px) {
    text-align: left;
  }
`;

const CallTextHeading = styled.h2`
  color: white;
  font-size: 20px;
  font-weight: 600;

  @media (max-width: 768px) {
    text-align: center;
  }
`;

const CallTextDescription = styled.p`
  color: white;
  font-size: 16px;

  @media (max-width: 768px) {
    text-align: center;
  }
`;

const CallNowPhone = styled.div`
  flex: 1;
  background-color: white;
  padding: 6px 8px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;

  @media (max-width: 768px) {
  
    padding: 12px;
  }
`;

const PhoneInput = styled.input`
  flex: 1;
  font-size: 14px;
  border: none;
  border-radius: 8px;
  outline: none;
  padding: 8px;
  width: 100%;
  color: black;

    @media (max-width: 768px) {
  font-weight: var( --font-button-weight)
;  }
`;

const PhoneButton = styled.button`
  padding: 10px 16px;
  font-size: 1rem;
  background-color: var(--highlight);
  color: white;
  border: none;
  border-radius: 16px;
  cursor: pointer;
  transition: background-color 0.3s;
  white-space: nowrap;

  &:hover {
    background-color: #684f90;
  }

  @media (max-width: 768px) {
  font-weight: var( --font-button-weight)
;  }
`;

const FlagIcon = styled.svg`
  flex-shrink: 0;

  @media (max-width: 768px) {

  }
`;

const HomeCallNow = () => {
  return (

<OuterWrapper>
    <Wrapper>
      <Container>
        <CallTextBlock>
          <CallTextHeading>Get a Call Now</CallTextHeading>
          <CallTextDescription>
            Enter your number below, and our receptionist will call you within 2
            minutes
          </CallTextDescription>
        </CallTextBlock>

        <CallNowPhone>
          <FlagIcon
            width="18"
            height="19"
            viewBox="0 0 18 19"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M13.898 9.75L4 2.75V15.75H13.898L7.959 9.75H13.898Z"
              fill="#22408B"
            />
            <path
              d="M12.5 9.25014L4.5 3.84814V15.2501H12.5L6.787 9.25014H12.5Z"
              fill="#DD2F45"
            />
            <path
              d="M7.14571 12.2707L7.43871 11.8627L6.93871 11.9117L6.98871 11.4117L6.58021 11.7047L6.37321 11.2467L6.16621 11.7047L5.75771 11.4117L5.80721 11.9117L5.30721 11.8627L5.60021 12.2707L5.14221 12.4777L5.60021 12.6847L5.30721 13.0927L5.80721 13.0437L5.75771 13.5437L6.16621 13.2507L6.37321 13.7087L6.58021 13.2507L6.98871 13.5437L6.93871 13.0437L7.43871 13.0927L7.14571 12.6847L7.60371 12.4777L7.14571 12.2707ZM6.37271 8.69721L6.37321 8.69821L6.37371 8.69721L6.38271 8.69821C7.11671 8.69821 7.71271 8.13321 7.77471 7.41471C7.6 7.73984 7.31825 7.99456 6.97721 8.13571L6.88971 8.01371L7.19521 7.87571L6.88971 7.73771L7.08521 7.46521L6.75121 7.49821L6.78471 7.16421L6.51171 7.35971L6.37371 7.05371L6.23571 7.35971L5.96271 7.16421L5.99621 7.49821L5.66221 7.46521L5.85771 7.73771L5.55221 7.87571L5.85771 8.01371L5.77421 8.13021C5.43952 7.98757 5.16336 7.73523 4.99121 7.41471C5.0199 7.76233 5.17755 8.08665 5.43317 8.32395C5.6888 8.56126 6.02393 8.6944 6.37271 8.69721Z"
              fill="white"
            />
          </FlagIcon>

          <PhoneInput type="tel" placeholder="Enter your phone number" />
          <PhoneButton>Call me now</PhoneButton>
        </CallNowPhone>
      </Container>
    </Wrapper>

</OuterWrapper>
   

  );
};

export default HomeCallNow;
