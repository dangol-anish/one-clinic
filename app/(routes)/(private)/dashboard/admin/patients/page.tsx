"use client";
import React, { useEffect } from "react";
import styled from "@emotion/styled";
import AdminNavbar from "@/app/components/dashboard/admin/AdminNavbar";
import DashboardStats from "@/app/components/dashboard/admin/DashboardStats";
import AppointmentsAndOrders from "@/app/components/dashboard/admin/AppointmentsAndOrders";

import PatientNavbar from "@/app/components/dashboard/patient/PatientNavbar";
import PatientDashboardStats from "@/app/components/dashboard/patient/PatientDashboardStats";
import PatientList from "@/app/components/dashboard/patient/PatientList";

import { useDispatch, useSelector } from "react-redux";
import { fetchPatients } from "@/app/store/slices/patientSlice";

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
  const dispatch = useDispatch();
  const patients = useSelector((state: any) => state.patient.patients);
  const patientStatus = useSelector((state: any) => state.patient.status);

  useEffect(() => {
    if (patientStatus === "idle") {
      dispatch(fetchPatients() as any);
    }
  }, [patientStatus, dispatch]);

  return (
    <>
      <Container>
        <DashboardContent>
          <PatientDashboardStats totalPatients={patients.length} />

          <PatientList patients={patients} patientStatus={patientStatus} />
        </DashboardContent>
      </Container>
    </>
  );
};

export default page;
