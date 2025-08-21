"use client";

import React from "react";
import styled from "@emotion/styled";
import PromoBanner from "../../promo-container/promo-banner/PromoBanner";

const SectionContainer = styled.section`
  width: 100%;
  background: white;
  padding: 1em 0;

  display: flex;
  justify-content: center;

  @media (min-width: 768px) {
  }
`;

const ContentWrapper = styled.div`
  width: 90%;

  @media (min-width: 768px) {
    width: 80%;
  }
`;

export default function PromoBannerSection() {
  return (
    <SectionContainer>
      <ContentWrapper>
        <PromoBanner
          limitedText="Limited Bookings"
          mainHeadline="Free Cosmetic Consultation This Month"
          subHeadline="Get personalized Botox/filler advice at no cost"
          buttonText="Claim My Free Visit"
          imageSrc="/promo-banner/promobanner1.jpg"
        />
      </ContentWrapper>
    </SectionContainer>
  );
}
