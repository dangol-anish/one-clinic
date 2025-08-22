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
import ProfileIcon from "@/public/dashboard/patient/patient-details/ProfileIcon.svg";
import Buttons from "@/app/components/dashboard/patient/ButtonContainer";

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

const BottomRow = styled.div``;

const BadgeRow = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;

const HeadingText = styled.div`
  font-size: 20px;
  padding-bottom: 4px;
`;

const BoxSection = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1em;
  max-height: 300px;
  overflow-y: auto;
`;

const Box = styled.div<{ isEditable?: boolean }>`
  border: 1px solid var(--stroke);
  border-radius: 12px;
  padding: 12px;
  display: flex;
  gap: 12px;
  cursor: ${(props) => (props.isEditable ? "pointer" : "default")};
  opacity: ${(props) => (props.isEditable ? 1 : 0.7)};
  transition: opacity 0.2s ease;

  &:hover {
    opacity: ${(props) => (props.isEditable ? 0.8 : 0.7)};
  }
`;

const IconWrapper = styled.div`
  border: 1px solid black;
  border-radius: 8px;
  padding: 2px;
`;

const BoxWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.2em;
`;

const BoxRowOne = styled.div`
  font-weight: 600;
`;

const BoxRowTwo = styled.div`
  color: var(--text-secondary);
`;

const BoxRowThree = styled.div`
  display: flex;
  gap: 8px;
`;

const Badge = styled.div`
  border: 1px solid var(--stroke);
  border-radius: 8px;
  padding: 2px 4px;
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

const Input = styled.input<{ isEditable?: boolean }>`
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
  width: 100%;
  outline: none;
  background: ${(props) => (props.isEditable ? "white" : "#f5f5f5")};
  cursor: ${(props) => (props.isEditable ? "text" : "not-allowed")};

  &:focus {
    border-color: ${(props) =>
      props.isEditable ? "var(--color-primary)" : "#ccc"};
  }
`;

const BloodGroupInput = styled.input<{ isEditable?: boolean }>`
  padding: 4px 8px;
  border: 1px solid #ccc;
  border-radius: 8px;
  width: 50px;
  height: 50px;
  background: ${(props) => (props.isEditable ? "white" : "#f5f5f5")};
  cursor: ${(props) => (props.isEditable ? "text" : "not-allowed")};
`;

const Label = styled.label`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.3em;
`;

const LabelBold = styled.label`
  display: flex;
  flex-direction: row;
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

const HealthIconContainer = styled.div<{
  isSelected: boolean;
  isEditable?: boolean;
}>`
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: ${(props) => (props.isEditable ? "pointer" : "not-allowed")};
  padding: 8px;
  border-radius: 12px;
  background: ${(props) =>
    props.isSelected ? "var(--foundation)" : "transparent"};
  border: ${(props) =>
    props.isSelected
      ? "1px solid var(--color-primary)"
      : "1px solid transparent"};
  transition: all 0.2s ease;
  opacity: ${(props) => (props.isEditable ? 1 : 0.6)};

  &:hover {
    background: ${(props) =>
      props.isEditable ? "var(--foundation)" : "transparent"};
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

const TextArea = styled.textarea<{ isEditable?: boolean }>`
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
  background: ${(props) => (props.isEditable ? "white" : "#f5f5f5")};
  cursor: ${(props) => (props.isEditable ? "text" : "not-allowed")};
  resize: ${(props) => (props.isEditable ? "vertical" : "none")};
`;

const PinInput = styled.input<{ isEditable?: boolean }>`
  width: 40px;
  text-align: center;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 8px;
  background: ${(props) => (props.isEditable ? "white" : "#f5f5f5")};
  cursor: ${(props) => (props.isEditable ? "text" : "not-allowed")};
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

  const [isEditing, setIsEditing] = useState(false);

  const handleHealthProblemClick = (problemId: string) => {
    if (!isEditing) return; // Only allow clicking when editing

    setSelectedHealthProblems((prev) => {
      if (prev.includes(problemId)) {
        return prev.filter((id) => id !== problemId);
      } else {
        return [...prev, problemId];
      }
    });
  };

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleSave = (data: PatientFormInputs) => {
    console.log("Saving data:", data);
    setIsEditing(false);
    // Add your save logic here
  };

  const handleDelete = () => {
    console.log("Delete patient");
    // Add your delete logic here
  };

  const healthProblems = [
    { id: "fever", label: "Fever", icon: HealthOne },
    { id: "digestion", label: "Digestion", icon: HealthTwo },
    { id: "skin", label: "Skin", icon: HealthThree },
    { id: "jointPain", label: "Joint Pain", icon: HealthFour },
  ];

  const parentsList = [
    {
      name: "Amanda Hart",
      phone: "+977 9876543210",
      relation: "Father",
      gender: "Male",
      age: 28,
      bloodGroup: "A+",
      photo: ProfileIcon,
    },
    {
      name: "Amanda Hart",
      phone: "+977 9876543210",
      relation: "Father",
      gender: "Male",
      age: 28,
      bloodGroup: "A+",
      photo: ProfileIcon,
    },
    {
      name: "Amanda Hart",
      phone: "+977 9876543210",
      relation: "Father",
      gender: "Male",
      age: 28,
      bloodGroup: "A+",
      photo: ProfileIcon,
    },
    {
      name: "Amanda Hart",
      phone: "+977 9876543210",
      relation: "Father",
      gender: "Male",
      age: 28,
      bloodGroup: "A+",
      photo: ProfileIcon,
    },
    {
      name: "Amanda Hart",
      phone: "+977 9876543210",
      relation: "Father",
      gender: "Male",
      age: 28,
      bloodGroup: "A+",
      photo: ProfileIcon,
    },
    {
      name: "Amanda Hart",
      phone: "+977 9876543210",
      relation: "Father",
      gender: "Male",
      age: 28,
      bloodGroup: "A+",
      photo: ProfileIcon,
    },
    {
      name: "Amanda Hart",
      phone: "+977 9876543210",
      relation: "Father",
      gender: "Male",
      age: 28,
      bloodGroup: "A+",
      photo: ProfileIcon,
    },
  ];

  const { register, handleSubmit } = useForm<PatientFormInputs>();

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
        <Form onSubmit={handleSubmit(handleSave)}>
          <FormRowOne>
            <Label>
              Full name
              <Input
                placeholder="Full Name"
                defaultValue={selectedPatient.patientFullName}
                isEditable={isEditing}
                readOnly={!isEditing}
                {...register("fullName")}
              />
            </Label>
            <Label>
              Enter Mobile Number
              <Input
                placeholder="Mobile Number"
                defaultValue={selectedPatient.patientPhoneNumber}
                isEditable={isEditing}
                readOnly={!isEditing}
                {...register("mobile")}
              />
            </Label>
          </FormRowOne>

          <FormRowTwo>
            <Label>
              Email
              <Input
                placeholder="Email"
                type="email"
                isEditable={isEditing}
                readOnly={!isEditing}
                {...register("email")}
              />
            </Label>
            <Label>
              Gender
              <Input
                placeholder="Gender"
                defaultValue={selectedPatient.patientGender}
                isEditable={isEditing}
                readOnly={!isEditing}
                {...register("gender")}
              />
            </Label>
            <Label>
              Age
              <Input
                placeholder="Age"
                defaultValue={selectedPatient.patientAge}
                type="number"
                isEditable={isEditing}
                readOnly={!isEditing}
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
                isEditable={isEditing}
                readOnly={!isEditing}
                {...register("remarks")}
              />
            </Label>
          </FormRowThree>
          <FormRowFour>
            <Label>
              Blood Group
              <BloodGroupInput
                placeholder="Blood Group"
                defaultValue="A+"
                isEditable={isEditing}
                readOnly={!isEditing}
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
                    isEditable={isEditing}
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

                    <input
                      type="checkbox"
                      value={problem.id}
                      checked={selectedHealthProblems.includes(problem.id)}
                      disabled={!isEditing}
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
                <PinInput
                  key={idx}
                  maxLength={1}
                  isEditable={isEditing}
                  readOnly={!isEditing}
                  {...register(`pin.${idx}`)}
                />
              ))}
            </PinCode>
          </FormRowFive>
        </Form>
        <BottomRow>
          <HeadingText>Family Members</HeadingText>
          <BoxSection>
            {parentsList.map((parent, index) => (
              <Box key={index} isEditable={isEditing}>
                <Image
                  src={parent.photo}
                  alt="Parent Image"
                  height={50}
                  width={50}
                />
                <BoxWrapper>
                  <BoxRowOne>{parent.name}</BoxRowOne>
                  <BoxRowTwo>{parent.phone}</BoxRowTwo>
                  <BoxRowThree>
                    <Badge>{parent.relation}</Badge>
                    <Badge>{parent.gender}</Badge>
                    <Badge>{parent.age}</Badge>
                    <Badge>{parent.bloodGroup}</Badge>
                  </BoxRowThree>
                </BoxWrapper>
              </Box>
            ))}
          </BoxSection>
        </BottomRow>
        <Buttons
          isEditing={isEditing}
          onEdit={handleEditToggle}
          onSave={handleSubmit(handleSave)}
          onDelete={handleDelete}
        />
      </LeftContainer>

      <RightContainer>there</RightContainer>
    </Container>
  );
}
