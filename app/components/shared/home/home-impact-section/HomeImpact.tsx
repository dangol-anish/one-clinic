"use client";
import styled from "@emotion/styled";
import React from "react";
import HomeImpactCards from "./home-impact-cards/HomeImpactCards";

const Wrapper = styled.div`
  min-height: 70vh;
  margin: 0 2vw;
  border-radius: 50px;
  display: flex;
  flex-direction: column;

  align-items: center;
  position: relative;
  color: black;
  gap: 1rem;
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

const CardsContainer = styled.div`
  display: flex;
  gap: 2rem;
`;

const HomeImpact = () => {
  return (
    <Wrapper>
      <Content>
        <Text>
          <Heading>Our Impact in Real Time</Heading>
          <Description>
            Track the growth, engagement, and reliability of your clinic — from
            appointments booked to daily active patients and team activity.
          </Description>
        </Text>
      </Content>

      <CardsContainer>
        <HomeImpactCards />
        <HomeImpactCards />
        <HomeImpactCards />
        <HomeImpactCards />
      </CardsContainer>
    </Wrapper>
  );
};

export default HomeImpact;
