"use client";
import React, { ReactNode } from "react";
import DashboardNavbar from "@/app/components/shared/dashboard-navbar/DashboardNavbar";
import styled from "@emotion/styled";

interface DashboardLayoutProps {
  children: ReactNode;
}

const Wrapper = styled.span`
  @media (min-width: 768px) {
    min-width: 100vw;
    min-height: 100vh;
    display: flex;

    flex-direction: column;
    align-items: center;
  }
`;

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  return (
    <Wrapper>
      <DashboardNavbar />
      {children}
    </Wrapper>
  );
};

export default DashboardLayout;
