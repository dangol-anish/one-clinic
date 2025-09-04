"use client";
import React from "react";
import styled from "@emotion/styled";
import MultiStepForm from "@/app/components/dashboard/dashboard-onboard/multi-step-form/MultiStepForm";
import PrivateRoute from "@/app/components/shared/private-route/PrivateRoute";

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
    <PrivateRoute>
      <MainWrapper>
        <MultiStepForm />
      </MainWrapper>
    </PrivateRoute>
  );
};

export default index;
