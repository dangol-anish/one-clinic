"use client";

import React from "react";
import styled from "@emotion/styled";
import TestimonialHeadline from "../testimonial-headline";
import TestimonialGrid from "../testimonial-grid";

const BackgroundWrapper = styled.div`
  background: linear-gradient(
    135deg,
    #f8f6fc 0%,
    #f2eff6 25%,
    #ede8f3 50%,
    #f2eff6 75%,
    #f8f6fc 100%
  );
  width: 100%;
  padding: 80px 0;
  position: relative;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 60px;
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 1) 0%,
      rgba(255, 255, 255, 0.8) 30%,
      rgba(255, 255, 255, 0.3) 70%,
      rgba(255, 255, 255, 0) 100%
    );
    z-index: 1;
  }

  &::after {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 60px;
    background: linear-gradient(
      0deg,
      rgba(255, 255, 255, 1) 0%,
      rgba(255, 255, 255, 0.8) 30%,
      rgba(255, 255, 255, 0.3) 70%,
      rgba(255, 255, 255, 0) 100%
    );
    z-index: 1;
  }
`;

const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 80%;
  margin: 0 auto;
  gap: 44px;
  position: relative;
  z-index: 2;
`;

export default function TestimonialSection() {
  return (
    <BackgroundWrapper>
      <ContentContainer>
        <TestimonialHeadline />
        <TestimonialGrid />
      </ContentContainer>
    </BackgroundWrapper>
  );
}
