"use client";
import React, { useEffect } from "react";
import styled from "@emotion/styled";
import DashboardStats from "@/app/components/dashboard/admin/DashboardStats";
import AppointmentsAndOrders from "@/app/components/dashboard/admin/AppointmentsAndOrders";
import PatientList from "@/app/components/dashboard/patient/PatientList";
import { useDispatch, useSelector } from "react-redux";
import { fetchMyClinic } from "@/app/store/slices/clinicSlice";
import { fetchPatients } from "@/app/store/slices/patientSlice";
import { RootState } from "@/app/store/store";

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
  const patients = useSelector((state: RootState) => state.patient.patients);
  const patientStatus = useSelector((state: RootState) => state.patient.status);

  const clinic = useSelector((state: RootState) => state.clinic.clinic);
  const clinicStatus = useSelector((state: RootState) => state.clinic.status);

  useEffect(() => {
    if (clinicStatus === "idle") {
      dispatch(fetchMyClinic() as any);
    }
  }, [clinicStatus, dispatch]);

  useEffect(() => {
    if (clinicStatus === "succeeded" && patientStatus === "idle") {
      dispatch(fetchPatients() as any);
    }
  }, [clinicStatus, patientStatus, dispatch]);

  return (
    <>
      <Container>
        <DashboardContent>
          <DashboardStats />
          <AppointmentsAndOrders />
          <PatientList
            patients={patients}
            patientStatus={patientStatus ?? "idle"}
          />
        </DashboardContent>
      </Container>
    </>
  );
};

export default page;
