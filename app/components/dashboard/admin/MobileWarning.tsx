"use client";
import React from "react";
import styled from "@emotion/styled";
import Image from "next/image";
import MobileWarningImage from "@/public/MobileWarningImage.svg";

const WarningWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  text-align: center;
  padding: 1rem;
  font-size: 1.5rem;
  font-weight: bold;
  color: #333;
  background-color: white;
  gap: 1em;

  @media (min-width: 768px) {
    display: none;
  }
`;

const WarningHeading = styled.div`
  color: var(--Primary-Text, #342945);
  font-family: Urbanist;
  font-size: 36px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%;
  display: flex;
`;
const WarningHeadingHighlight = styled.div`
  color: var(--Highlight, #f59080);
  font-family: Urbanist;
  font-size: 36px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 50.4px */
`;
const WarningDescription = styled.div`
  color: var(--text-414146, #414146);
  text-align: center;

  /* Small Text */
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: 140%; /* 19.6px */
`;

const MobileWarning: React.FC = () => {
  return (
    <WarningWrapper>
      <WarningHeading>
        <WarningHeadingHighlight>One</WarningHeadingHighlight>
        Clinic.
      </WarningHeading>
      <Image
        src={MobileWarningImage}
        height={250}
        width={250}
        alt="Mobile Warning Image"
      />
      <WarningDescription>
        Sorry! We are not available in Mobile mode Right Now.
      </WarningDescription>
    </WarningWrapper>
  );
};

export default MobileWarning;
