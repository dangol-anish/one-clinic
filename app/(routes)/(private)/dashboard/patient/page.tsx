"use client";
import React from "react";
import styled from "@emotion/styled";
import AdminNavbar from "@/app/components/dashboard/admin/AdminNavbar";
import DashboardStats from "@/app/components/dashboard/admin/DashboardStats";
import AppointmentsAndOrders from "@/app/components/dashboard/admin/AppointmentsAndOrders";
import PatientList from "@/app/components/dashboard/admin/PatientList";
import PatientNavbar from "@/app/components/dashboard/patient/PatientNavbar";
import PatientDashboardStats from "@/app/components/dashboard/patient/PatientDashboardStats";

const Wrapper = styled.span`
  @media (min-width: 768px) {
    min-width: 100vw;
    min-height: 100vh;
    display: flex;

    flex-direction: column;
    align-items: center;
  }
`;

const Container = styled.span`
  @media (min-width: 768px) {
    background: white;
    display: flex;
    width: 90%;
    display: flex;
    flex-direction: column;
  }
`;

const DashboardContent = styled.span`
  @media (min-width: 768px) {
    display: flex;
    flex-direction: column;
    gap: 1em;
  }
`;

const page = () => {
  return (
    <Wrapper>
      <PatientNavbar />
      <Container>
        <DashboardContent>
          <PatientDashboardStats />
          <AppointmentsAndOrders />
          <PatientList />
        </DashboardContent>
      </Container>
    </Wrapper>
  );
};

export default page;
