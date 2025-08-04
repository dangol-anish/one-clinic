"use client";

import React from "react";
import styled from "@emotion/styled";
import PromoHeadline from "../promo-headline";
import PromoContent from "../promo-content";
import PromoButton from "../promo-button";

const BackgroundWrapper = styled.div`
  background-color: #fff;
  width: 100%;
  padding: 64px 0;
`;

const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 80%;
  margin: 0 auto;
  gap: 44px;
`;

export default function PromoSection() {
  return (
    <BackgroundWrapper>
      <ContentContainer>
        <PromoContent />
      </ContentContainer>
    </BackgroundWrapper>
  );
}
