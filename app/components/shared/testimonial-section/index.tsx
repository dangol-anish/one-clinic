"use client";

import React from "react";
import styled from "@emotion/styled";
import TestimonialHeadline from "../testimonial-headline";
import TestimonialGrid from "../testimonial-grid";

const BackgroundWrapper = styled.div`
  background-color: #f2eff6;
  width: 100%;
  padding: 40px 0 20px 0;
  box-shadow: 0 -15px 20px 0 #f2eff6, 0 15px 20px 0 #f2eff6;
`;

const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 80%;
  max-width: 1400px;
  margin: 0 auto;
  gap: 44px;
  overflow: hidden;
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
