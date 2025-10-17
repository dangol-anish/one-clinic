"use client";
import React, { useEffect } from "react";
import styled from "@emotion/styled";
import AdminNavbar from "@/app/components/dashboard/admin/AdminNavbar";
import DashboardStats from "@/app/components/dashboard/admin/DashboardStats";
import AppointmentsAndOrders from "@/app/components/dashboard/admin/AppointmentsAndOrders";

import PatientNavbar from "@/app/components/dashboard/patient/PatientNavbar";
import PatientDashboardStats from "@/app/components/dashboard/patient/PatientDashboardStats";
import PatientList from "@/app/components/dashboard/patient/PatientList";
import AppointmentDashboardStats from "@/app/components/dashboard/admin/appointment/AppointmentDashboardStats";
import AppointmentList from "@/app/components/dashboard/admin/appointment/AppointmentList";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/app/store/store";
import { fetchAdminDashboardAllDetails, selectDashboardStatus } from "@/app/store/slices/dashboardSlice";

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
  const clinic = useSelector((state: RootState) => state.clinic.clinic);
  const dashboardStatus = useSelector(selectDashboardStatus);

  useEffect(() => {
    if (clinic?.data?.id && dashboardStatus === "idle") {
      dispatch(fetchAdminDashboardAllDetails(String(clinic.data.id)) as any);
    }
  }, [clinic?.data?.id, dashboardStatus, dispatch]);

  return (
    <>
      <Container>
        <DashboardContent>
          <AppointmentDashboardStats />

          <AppointmentList />
        </DashboardContent>
      </Container>
    </>
  );
};

export default page;
