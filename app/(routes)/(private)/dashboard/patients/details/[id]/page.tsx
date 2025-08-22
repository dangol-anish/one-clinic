"use client";
import React, { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store/store";
import styled from "@emotion/styled";
import HealthOne from "@/public/dashboard/patient/patient-details/HealthOne.svg";
import HealthTwo from "@/public/dashboard/patient/patient-details/HealthTwo.svg";
import HealthThree from "@/public/dashboard/patient/patient-details/HealthThree.svg";
import HealthFour from "@/public/dashboard/patient/patient-details/HealthFour.svg";

const Container = styled.span`
  @media (min-width: 768px) {
    background: white;
    display: flex;
    width: 90%;
    padding: 1em 0;
    gap: 1em;
  }
`;

const LeftContainer = styled.span`
  @media (min-width: 768px) {
    width: 50%;
    border: 1px solid var(--stroke);
    padding: 1em;
    border-radius: 16px;
    display: flex;
    flex-direction: column;
    gap: 24px;
  }
`;

const RightContainer = styled.span`
  @media (min-width: 768px) {
    background: green;
    width: 50%;
    border: 1px solid var(--stroke);
    padding: 1em;
    border-radius: 16px;
  }
`;

const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const BadgeRow = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;

const HeadingText = styled.div`
  font-size: 20px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1em;
`;

const FormRowOne = styled.div`
  display: flex;
  gap: 1em;
  width: 100%;
`;

const Input = styled.input`
  flex: 1; /* Each input will share available space equally */
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
  width: 100%; /* Ensures input fills its flex item */
`;

const BloodGroupInput = styled.input`
  padding: 4px 8px;
  border: 1px solid #ccc;
  border-radius: 8px;
  width: 50px;
  height: 50px;
`;

const Label = styled.label`
  flex: 1; /* Makes each label (with its input) take 50% width */
  display: flex;
  flex-direction: column; /* So label text is above the input */
  gap: 0.3em;
`;

const LabelBold = styled.label`
  display: flex;
  flex-direction: row; /* So label text is above the input */
  font-weight: 600;
`;

const PinCode = styled.label`
  display: flex;
  gap: 0.5em;
`;

const HealthLabel = styled.label`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const FormRowTwo = styled.div`
  display: flex;
  gap: 1em;
`;

const HealthIconContainer = styled.div<{ isSelected: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  padding: 8px;
  border-radius: 12px;
  background: ${(props) =>
    props.isSelected ? "var(--foundation)" : "transparent"};
  border: ${(props) =>
    props.isSelected
      ? "1px solid var(--color-primary)"
      : "1px solid transparent"};
  transition: all 0.2s ease;

  &:hover {
    background: var(--foundation);
  }
`;

const HealthIconImage = styled.img`
  width: 40px;
  height: 40px;
  margin-bottom: 4px;
`;

const HealthIconLabel = styled.span<{ isSelected: boolean }>`
  font-size: 12px;
  color: ${(props) =>
    props.isSelected ? "var(--color-primary)" : "var(--text-secondary)"};
  font-weight: ${(props) => (props.isSelected ? "600" : "400")};
`;

const FormRowThree = styled.div``;

const FormRowFour = styled.div`
  display: flex;

  justify-content: space-between;
`;

const HealthProblemRow = styled.div``;

const HealthProblemTitle = styled.div`
  display: flex;
`;

const HealthProblemRowInner = styled.div`
  display: flex;

  gap: 1em;
`;

const FormRowFive = styled.div`
  display: flex;
  gap: 0.5em;
  flex-direction: column;
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
`;

const PinInput = styled.input`
  width: 40px;
  text-align: center;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 8px;
`;

const StatusBadge = styled.span<StatusBadgeProps>`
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

interface StatusBadgeProps {
  status: string;
}

type PatientFormInputs = {
  fullName: string;
  mobile: string;
  email: string;
  gender: string;
  age: number;
  remarks: string;
  bloodGroup: string;
  healthProblems: string[];
  pin: string[];
};

// ================= Component =================
export default function PatientDetails() {
  const selectedPatient = useSelector(
    (state: RootState) => state.patient.selectedPatient
  );

  const [selectedHealthProblems, setSelectedHealthProblems] = useState<
    string[]
  >([]);

  const handleHealthProblemClick = (problemId: string) => {
    setSelectedHealthProblems((prev) => {
      if (prev.includes(problemId)) {
        // Remove if already selected
        return prev.filter((id) => id !== problemId);
      } else {
        // Add if not selected
        return [...prev, problemId];
      }
    });
  };

  const healthProblems = [
    { id: "fever", label: "Fever", icon: HealthOne },
    { id: "digestion", label: "Digestion", icon: HealthTwo },
    { id: "skin", label: "Skin", icon: HealthThree },
    { id: "jointPain", label: "Joint Pain", icon: HealthFour },
  ];
  const { register, handleSubmit } = useForm<PatientFormInputs>();
  const onSubmit = (data: PatientFormInputs) => {
    console.log(data);
  };

  if (!selectedPatient) {
    return <Container>No patient selected.</Container>;
  }

  return (
    <Container>
      <LeftContainer>
        <TopRow>
          <HeadingText>Patient List</HeadingText>
        </TopRow>
        <BadgeRow>
          <StatusBadge status={selectedPatient.patientStatus}>
            {selectedPatient.patientStatus}
          </StatusBadge>
        </BadgeRow>

        <Form onSubmit={handleSubmit(onSubmit)}>
          <FormRowOne>
            <Label>
              Full name
              <Input
                placeholder="Full Name"
                value={selectedPatient.patientFullName}
                {...register("fullName")}
              />
            </Label>
            <Label>
              Enter Mobile Number
              <Input
                placeholder="Mobile Number"
                value={selectedPatient.patientPhoneNumber}
                {...register("mobile")}
              />
            </Label>
          </FormRowOne>

          <FormRowTwo>
            <Label>
              Email
              <Input placeholder="Email" type="email" {...register("email")} />
            </Label>
            <Label>
              Gender
              <Input
                placeholder="Gender"
                value={selectedPatient.patientGender}
                {...register("gender")}
              />
            </Label>
            <Label>
              Age
              <Input
                placeholder="Age"
                value={selectedPatient.patientAge}
                type="number"
                {...register("age")}
              />
            </Label>
          </FormRowTwo>

          <FormRowThree>
            <Label>
              Remarks
              <TextArea
                placeholder="Remarks"
                rows={3}
                {...register("remarks")}
              />
            </Label>
          </FormRowThree>
          <FormRowFour>
            <Label>
              Blood Group
              <BloodGroupInput
                placeholder="Blood Group"
                value="A+"
                {...register("bloodGroup")}
              />
            </Label>
            <HealthProblemRow>
              <HealthProblemTitle>Health Problems</HealthProblemTitle>
              <HealthProblemRowInner>
                {healthProblems.map((problem) => (
                  <HealthIconContainer
                    key={problem.id}
                    isSelected={selectedHealthProblems.includes(problem.id)}
                    onClick={() => handleHealthProblemClick(problem.id)}
                  >
                    <Image
                      src={problem.icon}
                      alt={problem.label}
                      width={40}
                      height={40}
                    />
                    <HealthIconLabel
                      isSelected={selectedHealthProblems.includes(problem.id)}
                    >
                      {problem.label}
                    </HealthIconLabel>

                    {/* Hidden input for form submission */}
                    <input
                      type="checkbox"
                      value={problem.id}
                      checked={selectedHealthProblems.includes(problem.id)}
                      {...register("healthProblems")}
                      style={{ display: "none" }}
                    />
                  </HealthIconContainer>
                ))}
              </HealthProblemRowInner>
            </HealthProblemRow>
          </FormRowFour>
          <FormRowFive>
            <LabelBold>Account Pin Code</LabelBold>
            <PinCode>
              {Array.from({ length: 4 }).map((_, idx) => (
                <PinInput key={idx} maxLength={1} {...register(`pin.${idx}`)} />
              ))}
            </PinCode>
          </FormRowFive>

          <button type="submit">Submit</button>
        </Form>
      </LeftContainer>

      <RightContainer>there</RightContainer>
    </Container>
  );
}
