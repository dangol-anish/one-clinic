"use client";
import React from "react";
import styled from "@emotion/styled";
import MultistepForm from "@/app/components/shared/dashboard/dashboard-onboard/multi-step-form";

const MainWrapper = styled.div`
  background: #000;
  color: var(--text);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const index = () => {
  return (
    <MainWrapper>
      <MultistepForm />
    </MainWrapper>
  );
};

export default index;
