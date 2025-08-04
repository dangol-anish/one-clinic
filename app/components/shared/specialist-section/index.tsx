"use client";

import React from "react";
import styled from "@emotion/styled";
import SpecialistHeadline from "../specialist-headline";
import SpecialistGrid from "../specialist-grid";
import SpecialistButton from "../specialist-button";

const BackgroundWrapper = styled.div`
  background-color: #fff;
  width: 100%;
  padding: 64px 0;
`;

const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;

  margin: 0 auto;
  gap: 44px;
`;

export default function SpecialistSection() {
  return (
    <BackgroundWrapper>
      <ContentContainer>
        <SpecialistHeadline />
        <SpecialistGrid />
        <SpecialistButton />
      </ContentContainer>
    </BackgroundWrapper>
  );
}
