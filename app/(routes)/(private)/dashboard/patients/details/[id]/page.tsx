"use client";

import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store/store";
import styled from "@emotion/styled";

// ================= Styled Components =================
const Wrapper = styled.div`
  padding: 24px;
  max-width: 800px;
  margin: 0 auto;
`;

const Heading = styled.h1`
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 16px;
`;

const InfoRow = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 8px;
`;

const Label = styled.div`
  font-weight: 500;
  width: 180px;
  color: #555;
`;

const Value = styled.div`
  font-weight: 400;
  color: #222;
`;

const StatusBadge = styled.span<{ status: string }>`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
  background: ${(props) => {
    switch (props.status) {
      case "Active":
        return "#e8f5e8";
      case "Inactive":
        return "#ffeaea";
      case "Recovered":
        return "#e8f2ff";
      case "Under Treatment":
        return "#f3e8ff";
      default:
        return "#f0f0f0";
    }
  }};
  color: ${(props) => {
    switch (props.status) {
      case "Active":
        return "#2d5a2d";
      case "Inactive":
        return "#d32f2f";
      case "Recovered":
        return "#1976d2";
      case "Under Treatment":
        return "#7b1fa2";
      default:
        return "#666";
    }
  }};
`;

// ================= Component =================
export default function PatientDetails() {
  const selectedPatient = useSelector(
    (state: RootState) => state.patient.selectedPatient
  );

  if (!selectedPatient) {
    return <Wrapper>No patient selected.</Wrapper>;
  }

  return (
    <Wrapper>
      <Heading>Patient Details</Heading>

      <InfoRow>
        <Label>Patient ID:</Label>
        <Value>{selectedPatient.patientId}</Value>
      </InfoRow>

      <InfoRow>
        <Label>Full Name:</Label>
        <Value>{selectedPatient.patientFullName}</Value>
      </InfoRow>

      <InfoRow>
        <Label>Phone Number:</Label>
        <Value>{selectedPatient.patientPhoneNumber}</Value>
      </InfoRow>

      <InfoRow>
        <Label>Age:</Label>
        <Value>{selectedPatient.patientAge}</Value>
      </InfoRow>

      <InfoRow>
        <Label>Gender:</Label>
        <Value>{selectedPatient.patientGender}</Value>
      </InfoRow>

      <InfoRow>
        <Label>Date of Birth:</Label>
        <Value>{selectedPatient.patientDOB}</Value>
      </InfoRow>

      <InfoRow>
        <Label>Next Appointment:</Label>
        <Value>
          {selectedPatient.patientNextAppointmentDate || "Not Scheduled"}
        </Value>
      </InfoRow>

      <InfoRow>
        <Label>Doctor Assigned:</Label>
        <Value>
          {selectedPatient.patientDoctorName || "N/A"}{" "}
          {selectedPatient.patientDoctorDesignation
            ? `(${selectedPatient.patientDoctorDesignation})`
            : ""}
        </Value>
      </InfoRow>

      <InfoRow>
        <Label>Status:</Label>
        <Value>
          <StatusBadge status={selectedPatient.patientStatus}>
            {selectedPatient.patientStatus}
          </StatusBadge>
        </Value>
      </InfoRow>
    </Wrapper>
  );
}
