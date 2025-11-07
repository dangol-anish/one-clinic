"use client";
import React, { useEffect, useState } from "react";
import styled from "@emotion/styled";
import PatientDashboardStats from "@/app/components/dashboard/patient/PatientDashboardStats";
import PatientAppointmentsAndOrders from "@/app/components/dashboard/patient/PatientAppointmentsAndOrders";
import PatientAppointmentsList from "@/app/components/dashboard/patient/PatientAppointmentsList";
import Navbar from "@/app/components/shared/navbar/Navbar";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store/store";
import { checkAuthStatus } from "@/app/store/slices/patientAuthSlice";
import PrivateRoute from "@/app/components/shared/private-route/PrivateRoute";
import { getPatientDashboardData } from "@/app/services/patientService";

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
  const dispatch = useDispatch<AppDispatch>();
  const { patient } = useSelector((state: RootState) => state.patientAuth);
  const [dashboardData, setDashboardData] = useState<any>(null);

  useEffect(() => {
    if (!patient) {
      dispatch(checkAuthStatus());
    }
  }, [dispatch, patient]);

  useEffect(() => {
    if (patient && patient.id) {
      const fetchData = async () => {
        try {
          const data = await getPatientDashboardData(patient.id);
          console.log("Patient dashboard data:", data);
          setDashboardData(data.data.data);
        } catch (error) {
          console.error("Failed to fetch patient dashboard data:", error);
        }
      };
      fetchData();
    }
  }, [patient]);

  const handleBookAppointmentClick = () => {
    // Handle booking appointment logic
  };

  const transformedAppointments = dashboardData?.appointmentHistory?.map((appt: any) => ({
    id: appt.id,
    doctor: appt.doctor?.name || "N/A",
    speciality: appt.doctor?.designation || "N/A",
    service: appt.name,
    date: appt.date,
    time: appt.time,
    status: appt.status,
    doctorImage: appt.doctor?.image || "/dashboard/admin/photo/Photo.svg",
  }));

  return (
    <PrivateRoute>
      <Wrapper>
        <Navbar onBookAppointmentClick={handleBookAppointmentClick} />
        <Container>
          <DashboardContent>
            <PatientDashboardStats 
              stats={dashboardData} 
              nextAppointment={dashboardData?.nextAppointment} 
              patientName={patient?.fullName} 
            />
            <PatientAppointmentsAndOrders appointments={transformedAppointments || []} />
            <PatientAppointmentsList
              appointments={transformedAppointments || []}
              appointmentStatus={dashboardData ? "succeeded" : "loading"}
            />
          </DashboardContent>
        </Container>
      </Wrapper>
    </PrivateRoute>
  );
};

export default Page;