"use client";

import React from "react";
import styled from "@emotion/styled";
import HeroSection from "../hero-section";
import HeroImage from "../hero-image";
import HeroBadge from "../hero-badge";

const Container = styled.div`
  width: 80%;
  margin: 0 auto;
  padding: 0 1rem;
  padding-top: 4rem;
  padding-bottom: 4rem;
`;

const GridContainer = styled.div`
  display: grid;
  gap: 3rem;
  align-items: center;

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const ImageWrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: flex-end;
`;

const BadgeWrapper = styled.div`
  position: absolute;
  left: -40px; /* adjust as needed */
  top: 150px; /* adjust as needed */
  z-index: 10;
`;

export default function HeroContainer() {
  return (
    <Container>
      <GridContainer>
        <HeroSection />
        <ImageWrapper>
          <HeroImage />
          <BadgeWrapper>
            <HeroBadge />
          </BadgeWrapper>
        </ImageWrapper>
      </GridContainer>
    </Container>
  );
}
