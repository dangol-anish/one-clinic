"use client";
import React from "react";
import styled from "@emotion/styled";
import { Navbar } from "@/app/components/shared";
import TopContainer from "@/app/components/dashboard/patient/transaction/TopContainer";
import BottomContainer from "@/app/components/dashboard/patient/transaction/BottomContainer";

const Layout = styled.div`
  display: flex;
  flex-direction: column;

  background: black;
  min-height: 100vh;
`;

const SubLayout = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  background: red;
  width: 100%;
  gap: 1em;
`;

const PatientTransactionPage = () => {
  const handleBookAppointmentClick = () => {
    // Handle booking appointment logic
  };

  return (
    <Layout>
      <Navbar onBookAppointmentClick={handleBookAppointmentClick} />
      <SubLayout>
        <TopContainer />
        <BottomContainer />
      </SubLayout>
    </Layout>
  );
};

export default PatientTransactionPage;
