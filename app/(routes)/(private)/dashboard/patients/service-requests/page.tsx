"use client";

import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store/store";
import { checkAuthStatus } from "@/app/store/slices/patientAuthSlice";
import { getPatientServiceRequest } from "@/app/services/patientService";

const PatientServiceRequestsPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { patient } = useSelector((state: RootState) => state.patientAuth);

  useEffect(() => {
    if (!patient) {
      dispatch(checkAuthStatus());
    }
  }, [dispatch, patient]);

  useEffect(() => {
    if (patient && patient.id) {
      const fetchServiceRequest = async () => {
        try {
          const response = await getPatientServiceRequest(patient.id);
          console.log("Patient Service Request Data:", response);
        } catch (error) {
          console.error("Failed to fetch patient service request:", error);
        }
      };
      fetchServiceRequest();
    }
  }, [patient]);

  return <div>Patient Service Requests</div>;
};

export default PatientServiceRequestsPage;
