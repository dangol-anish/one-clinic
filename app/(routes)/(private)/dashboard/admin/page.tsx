"use client";
import React from "react";
import styled from "@emotion/styled";
import AdminNavbar from "@/app/components/dashboard/admin/AdminNavbar";
import DashboardStats from "@/app/components/dashboard/admin/DashboardStats";
import AppointmentsAndOrders from "@/app/components/dashboard/admin/AppointmentsAndOrders";
import PatientList from "@/app/components/dashboard/admin/PatientList";

const Wrapper = styled.span`
  display: block;
  @media (min-width: 768px) {
    background: black;
    min-width: 100vw;
    min-height: 100vh;
    display: flex;
    justify-content: center;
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

const page = () => {
  return (
    <Wrapper>
      <Container>
        <AdminNavbar />
        <DashboardStats />
        <AppointmentsAndOrders />
        <PatientList />
      </Container>
    </Wrapper>
  );
};

export default page;
