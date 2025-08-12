"use client";

import React from "react";
import styled from "@emotion/styled";
import PromoBanner from "../promo-banner";

const SectionContainer = styled.section`
  width: 100%;
  padding: 40px 1em;
  background: var(--color-white);
`;

const ContentWrapper = styled.div`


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
