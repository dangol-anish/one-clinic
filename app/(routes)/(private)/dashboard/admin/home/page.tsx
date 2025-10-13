"use client";
import React, { useEffect } from "react";
import styled from "@emotion/styled";
import DashboardStats from "@/app/components/dashboard/admin/DashboardStats";
import AppointmentsAndOrders from "@/app/components/dashboard/admin/AppointmentsAndOrders";
import PatientList from "@/app/components/dashboard/patient/PatientList";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/app/store/store";
import { fetchAdminDashboardAllDetails, selectAdminDashboardData, selectDashboardStatus } from "@/app/store/slices/dashboardSlice";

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

const Page = () => {
  const dispatch = useDispatch();
  const clinic = useSelector((state: RootState) => state.clinic.clinic);
  const adminDashboardData = useSelector(selectAdminDashboardData);
  const dashboardStatus = useSelector(selectDashboardStatus);

  useEffect(() => {
    if (clinic?.data?.id && dashboardStatus === "idle") {
      dispatch(fetchAdminDashboardAllDetails(String(clinic.data.id)) as any);
    }
  }, [clinic?.data?.id, dashboardStatus, dispatch]);

  const patients = adminDashboardData?.patientsList || [];

  return (
    <>
      <Container>
        <DashboardContent>
          <DashboardStats />
          <AppointmentsAndOrders />
          <PatientList
            patients={patients}
            patientStatus={dashboardStatus}
          />
        </DashboardContent>
      </Container>
    </>
  );
};

export default Page;


