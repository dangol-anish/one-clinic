"use client";
import styled from "@emotion/styled";
import Image from "next/image";
import React from "react";
import HomeButtons from "../home-button";

const Text = styled.div`
  color: white;
  background: black;
  width: 100%;
  height: 50%;
  z-index: 999;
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

const MainText = () => {
  return (
    <>
      <Content>
        <Heading>Poweing Smarter Clinics, Every Day</Heading>
        <Description>
          Handle appointments, patient records, billing, inventory, and staff
          roles — all in one unified platform built to save time, reduce errors,
          and elevate your clinic's efficiency.
        </Description>
        <ButtonRow>
          <HomeButtons text={"Get Started For Free"} />
          <HomeButtons variant="outline" text="Book a Demo" />
        </ButtonRow>
      </Content>
    </>
  );
};

export default MainText;
