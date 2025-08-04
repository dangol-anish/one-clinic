"use client";

import React from "react";
import styled from "@emotion/styled";
import FeatureHeadline from "../feature-headline";
import FeatureGrid from "../feature-grid";
import FeatureButton from "../feature-button";

const SectionContainer = styled.div`
  background-color: #fff;
  display: flex;
  flex-direction: column;
  gap: 44px;
  padding: 64px 0;
`;

export default function FeatureSection() {
  return (
    <SectionContainer>
      <FeatureHeadline />
      <FeatureGrid />
      <FeatureButton />
    </SectionContainer>
  );
}
