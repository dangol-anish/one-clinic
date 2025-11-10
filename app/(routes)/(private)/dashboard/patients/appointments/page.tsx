
"use client";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store/store";
import { getPatientDashboardData } from "@/app/services/patientService";

const PatientAppointmentsPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { patient } = useSelector((state: RootState) => state.patientAuth);
  const [dashboardData, setDashboardData] = useState<any>(null);

  useEffect(() => {
    if (patient && patient.id) {
      const fetchData = async () => {
        try {
          const data = await getPatientDashboardData(patient.id);
          console.log("Patient Appointments Dashboard Data:", data.data.data);
          setDashboardData(data.data.data);
        } catch (error) {
          console.error("Failed to fetch patient dashboard data:", error);
        }
      };
      fetchData();
    }
  }, [patient]);

  return <div>Patient Appointments</div>;
};

export default PatientAppointmentsPage;
