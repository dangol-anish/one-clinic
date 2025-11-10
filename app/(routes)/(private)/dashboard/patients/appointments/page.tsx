
"use client";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store/store";
import { getPatientManageAppointments } from "@/app/services/patientService";
import { checkAuthStatus } from "@/app/store/slices/patientAuthSlice";
import PatientAppointmentDashboardStats, {
  NextAppointment,
} from "@/app/components/dashboard/patient/appointment/PatientAppointmentDashboardStats";
import PatientAppointmentList from "@/app/components/dashboard/patient/appointment/PatientAppointmentList";
import styled from "@emotion/styled";
import Navbar from "@/app/components/shared/navbar/Navbar";
import PatientPrivateRoute from "@/app/components/shared/private-route/PatientPrivateRoute";

const PatientAppointmentsPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { patient } = useSelector((state: RootState) => state.patientAuth);
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "succeeded" | "failed">(
    "idle"
  );
  const [error, setError] = useState<string | null>(null);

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

  useEffect(() => {
    if (!patient) {
      dispatch(checkAuthStatus());
    }
  }, [dispatch, patient]);

  useEffect(() => {
    if (patient && patient.id) {
      const fetchData = async () => {
        try {
          setStatus("loading");
          const response = await getPatientManageAppointments(patient.id);
          console.log("Manage Appointments API Response (raw):", response);
          const innerData = response?.data?.data;
          console.log("Manage Appointments API Response (inner data):", innerData);
          setDashboardData(innerData ?? null);
          setStatus("succeeded");
        } catch (error) {
          console.error("Failed to fetch patient dashboard data:", error);
          setError((error as Error).message);
          setStatus("failed");
        }
      };
      fetchData();
    }
  }, [patient]);

  useEffect(() => {
    console.log("dashboardData changed:", dashboardData);
    if (dashboardData) {
      console.log("nextAppointment:", dashboardData.nextAppointment);
      console.log(
        "appointmentHistory length:",
        Array.isArray(dashboardData.appointmentHistory)
          ? dashboardData.appointmentHistory.length
          : "not an array"
      );
      console.log("totals:", {
        totalAppointments: dashboardData.totalAppointments,
        activeAppointments: dashboardData.activeAppointments,
        pendingAppointments: dashboardData.pendingAppointments,
      });
    }
  }, [dashboardData]);

  const nextAppointment: NextAppointment | null = dashboardData?.nextAppointment || null;

  const appointments =
    (Array.isArray(dashboardData?.appointmentHistory) &&
      dashboardData?.appointmentHistory.map((a: any, idx: number) => {
        const row = {
          id: a.id,
          doctorName: a.doctor?.name ?? null,
          appointmentType: a.name ?? null,
          appointmentDate: a.date ?? null,
          status: a.status ?? null,
        };
        console.log(`Mapped appointment row [${idx}]:`, row);
        return row;
      })) ||
    [];

  return (
    <PatientPrivateRoute>
      <Wrapper>
        <Navbar onBookAppointmentClick={() => console.log("Book Appointment clicked")} />
        <Container>
          <DashboardContent>
            <PatientAppointmentDashboardStats
              nextAppointment={nextAppointment}
              totalAppointments={dashboardData?.totalAppointments ?? null}
              activeAppointments={dashboardData?.activeAppointments ?? null}
              pendingAppointments={dashboardData?.pendingAppointments ?? null}
            />
            <PatientAppointmentList
              appointments={appointments || []}
              status={status}
              error={error}
            />
          </DashboardContent>
        </Container>
      </Wrapper>
    </PatientPrivateRoute>
  );
};

export default PatientAppointmentsPage;
