"use client";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store/store";
import { getPatientServiceRequest } from "@/app/services/patientService";
import { checkAuthStatus } from "@/app/store/slices/patientAuthSlice";
import PatientServiceRequestDashboardStats, {
  NextAppointment,
} from "@/app/components/dashboard/patient/service-request/PatientServiceRequestDashboardStats";
import PatientServiceRequestList from "@/app/components/dashboard/patient/service-request/PatientServiceRequestList";
import styled from "@emotion/styled";
import Navbar from "@/app/components/shared/navbar/Navbar";
import PatientPrivateRoute from "@/app/components/shared/private-route/PatientPrivateRoute";

const PatientServiceRequestsPage = () => {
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
          const response = await getPatientServiceRequest(patient.id);

          console.log("Patient Service Request Data:", response);
          const innerData = response?.data?.data;
          setDashboardData(innerData ?? null);
          setStatus("succeeded");
        } catch (error) {
          console.error("Failed to fetch patient service requests:", error);
          setError((error as Error).message);
          setStatus("failed");
        }
      };
      fetchData();
    }
  }, [patient]);

  const nextAppointment: NextAppointment | null = dashboardData?.nextAppointment || null;

  const serviceRequests =
    (Array.isArray(dashboardData?.appointmentList) &&
      dashboardData?.appointmentList.map((a: any) => ({
        serviceId: a.serviceId,
        date: a.date,
        serviceName: a.serviceName,
        serviceType: a.serviceType,
        doctorAssigned: a.doctorAssigned,
        price: a.price,
        status: a.status,
        remarks: a.remarks,
        image: a.image,
      }))) ||
    [];

  return (
    <PatientPrivateRoute>
      <Wrapper>
        <Navbar onBookAppointmentClick={() => console.log("Book Appointment clicked")} />
        <Container>
          <DashboardContent>
            <PatientServiceRequestDashboardStats
              nextAppointment={nextAppointment}
              numberOfProcedures={dashboardData?.numberOfProcedures ?? null}
              numberOfProducts={dashboardData?.numberOfProducts ?? null}
              numberOfLabTests={dashboardData?.numberOfLabTests ?? null}
            />
            <PatientServiceRequestList
              serviceRequests={serviceRequests}
              status={status}
              error={error}
            />
          </DashboardContent>
        </Container>
      </Wrapper>
    </PatientPrivateRoute>
  );
};

export default PatientServiceRequestsPage;