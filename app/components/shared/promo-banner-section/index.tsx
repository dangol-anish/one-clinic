"use client";

import React from "react";
import styled from "@emotion/styled";
import PromoBanner from "../promo-banner";

const SectionContainer = styled.section`
  width: 100%;
  padding: 80px 0;
  background: #ffffff;

  /* Tablet styles */
  @media (max-width: 768px) {
    padding: 60px 0;
  }

  /* Mobile styles */
  @media (max-width: 480px) {
    padding: 40px 0;
  }
`;

const ContentWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;

  /* Tablet styles */
  @media (max-width: 768px) {
    padding: 0 20px;
  }

  /* Mobile styles */
  @media (max-width: 480px) {
    padding: 0 16px;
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
