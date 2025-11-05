"use client";
import React from "react";
import styled from "@emotion/styled";
import PatientDashboardStats from "@/app/components/dashboard/patient/PatientDashboardStats";
import PatientAppointmentsAndOrders from "@/app/components/dashboard/patient/PatientAppointmentsAndOrders";
import PatientAppointmentsList from "@/app/components/dashboard/patient/PatientAppointmentsList";
import Navbar from "@/app/components/shared/navbar/Navbar";

const Wrapper = styled.div`
  @media (min-width: 768px) {
    min-width: 100vw;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`;

const Container = styled.div`
  @media (min-width: 768px) {
    background: white;
    display: flex;
    width: 90%;
    display: flex;
    flex-direction: column;
  }
`;

const DashboardContent = styled.div`
  @media (min-width: 768px) {
    display: flex;
    flex-direction: column;
    gap: 1em;
  }
`;

const Page = () => {
  const appointments = [
    {
      id: "1",
      doctor: "Dr. John Doe",
      service: "Dental Cleaning",
      date: "2025-11-10",
      time: "10:00 AM",
      status: "Confirmed",
    },
    {
      id: "2",
      doctor: "Dr. Jane Smith",
      service: "Annual Checkup",
      date: "2025-11-15",
      time: "02:30 PM",
      status: "Pending",
    },
  ];

  const handleBookAppointmentClick = () => {
    // Handle booking appointment logic
  };

  return (
    <Wrapper>
      <Navbar onBookAppointmentClick={handleBookAppointmentClick} />
      <Container>
        <DashboardContent>
          <PatientDashboardStats />
          <PatientAppointmentsAndOrders />
          <PatientAppointmentsList
            appointments={appointments}
            appointmentStatus={"succeeded"}
          />
        </DashboardContent>
      </Container>
    </Wrapper>
  );
};

export default Page;