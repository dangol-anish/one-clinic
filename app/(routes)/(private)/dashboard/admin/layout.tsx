"use client";
import React, { ReactNode } from "react";
import DashboardNavbar from "@/app/components/shared/dashboard-navbar/DashboardNavbar";
import styled from "@emotion/styled";
import MobileWarning from "@/app/components/dashboard/admin/MobileWarning";

interface DashboardLayoutProps {
  children: ReactNode;
}

const Wrapper = styled.div`
  display: none;

  @media (min-width: 768px) {
    display: flex;
    min-width: 100vw;
    min-height: 100vh;
    flex-direction: column;
    align-items: center;
  }
`;

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  return (
    <>
      <Wrapper>
        <DashboardNavbar />
        {children}
      </Wrapper>
      <MobileWarning />
    </>
  );
};

export default DashboardLayout;
