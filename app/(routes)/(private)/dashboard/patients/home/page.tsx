"use client";
import React from "react";
import styled from "@emotion/styled";
import MultiStepForm from "@/app/components/dashboard/dashboard-onboard/multi-step-form/MultiStepForm";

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
      <MultiStepForm />
    </MainWrapper>
  );
};

export default index;
