"use client";

import React from "react";
import styled from "@emotion/styled";
import TestimonialHeadline from "../testimonial-headline";
import TestimonialGrid from "../testimonial-grid";

const BackgroundWrapper = styled.div`
  background-color: #fff;
  width: 100%;
`;

const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 80%;
  margin: 0 auto;
  gap: 44px;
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
