"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/app/store/store";
import styled from "@emotion/styled";
import HealthOne from "@/public/dashboard/patient/patient-details/HealthOne.svg";
import HealthTwo from "@/public/dashboard/patient/patient-details/HealthTwo.svg";
import HealthThree from "@/public/dashboard/patient/patient-details/HealthThree.svg";
import HealthFour from "@/public/dashboard/patient/patient-details/HealthFour.svg";
import ProfileIcon from "@/public/dashboard/patient/patient-details/ProfileIcon.svg";
import Buttons from "@/app/components/dashboard/patient/ButtonContainer";
import TreatmentImage from "@/public/dashboard/patient/patient-details/TreatmentImg.svg";
import { CiCalendar, CiClock1 } from "react-icons/ci";
import NepalFlag from "@/public/dashboard/NepalFlag.svg";
import { useParams } from "next/navigation";
import {
  fetchPatientById,
  updatePatientData,
  deletePatient,
} from "@/app/store/slices/patientSlice";
import CalendarMock from "@/public/calendar/CalendarMock.svg";
import AppointmentEmpty from "@/public/dashboard/patient/EmptyAppointments.svg";
import { GENDER_OPTIONS, BLOOD_GROUP_OPTIONS } from "@/app/utils/constants";
import { DeleteConfirmModal } from "@/app/components/dashboard/patient/DeleteConfirmModal";
import AddAppointmentSearchModal from "@/app/components/dashboard/admin/appointment/AddAppointmentSearchModal";
import AddAppointmentModal from "@/app/components/dashboard/admin/appointment/AddAppointmentModal";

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

const RightContainer = styled.div`
  @media (min-width: 768px) {
    width: 50%;
    border: 1px solid var(--stroke);
    padding: 1em;
    border-radius: 16px;
    height: 600px; // Add this line - adjust height as needed
    display: flex;
    flex-direction: column;
  }
`;

const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const FilterRow = styled.div`
  display: flex;
  justify-content: space-between;
`;

const FiltersContainer = styled.div`
  display: flex;
  gap: 0.5em;
`;

interface FilterProps {
  active: boolean;
}

const Filter = styled.div<FilterProps>`
  border: ${(props) =>
    props.active
      ? "1px solid var(--primary-color);"
      : "1px solid var(--stroke);"};
  background: ${(props) =>
    props.active ? "var(--foundation)" : "transparent"};
  padding: 4px 12px;
  color: var(--primary-color);
  border-radius: 12px;
  cursor: pointer;
  font-weight: 500;
  transition: 0.2s all ease-in-out;
  display: flex;
  justify-content: center;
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
const PrimaryButton = styled.div`
  font-size: var(--font-button-size);
  background: var(--btn-primary-bg);
  color: white;
  border-radius: 16px;
  padding: 8px 12px;

  font-weight: var(--font-button-weight);
  border: 1px solid var(--btn-primary-bg);
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: transparent;
    color: var(--btn-primary-bg);
    transform: translateY(-1px);
    box-shadow: 0 10px 25px var(--nav-bg);
  }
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

const TreatmentContainer = styled.div`
  flex: 1;
  overflow-y: auto;
  margin-top: 1em;
`;

const TreatmentCard = styled.div`
  border: 1px solid var(--stroke);
  border-radius: 12px;
  padding: 8px 12px;
  margin-bottom: 1em; // Change from margin-top to margin-bottom
  display: flex;
  flex-direction: column;
  gap: 0.5em;
`;

const Separator = styled.div`
  display: flex;
  gap: 1em;
`;

const TreatmentTopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
const TreatmentTopRowOne = styled.div`
  display: flex;
  gap: 0.5em;
`;

const InfoContainer = styled.div``;

const StatusCard = styled.div`
  padding: 4px;
  border: 1px solid var(--highlight);
  color: var(--highlight);
  border-radius: 8px;
`;
const InfoContainerTop = styled.div`
  display: flex;
`;
const TreatmentName = styled.div``;
const TreatmentDuration = styled.div``;

const InfoContainerDown = styled.div``;

const DoctorName = styled.div``;

const TreatmentBottomRow = styled.div`
  display: flex;
  justify-content: space-between;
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

const InputSmall = styled.input<{ isEditable?: boolean }>`
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
  width: 20%;
  outline: none;
  background: ${(props) => (props.isEditable ? "white" : "#f5f5f5")};
  cursor: ${(props) => (props.isEditable ? "text" : "not-allowed")};

  &:focus {
    border-color: ${(props) =>
      props.isEditable ? "var(--color-primary)" : "#ccc"};
  }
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

const Select = styled.select<{ isEditable?: boolean }>`
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
  width: 100%;
  outline: none;
  background: ${(props) => (props.isEditable ? "white" : "#f5f5f5")};
  cursor: ${(props) => (props.isEditable ? "pointer" : "not-allowed")};

  &:focus {
    border-color: ${(props) =>
      props.isEditable ? "var(--color-primary)" : "#ccc"};
  }
`;

const SelectSmall = styled.select<{ isEditable?: boolean }>`
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #ccc;
  width: 20%;
  border-radius: 8px;

  outline: none;
  background: ${(props) => (props.isEditable ? "white" : "#f5f5f5")};
  cursor: ${(props) => (props.isEditable ? "pointer" : "not-allowed")};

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
    opacity: ${(props) => (props.isEditable ? 0.8 : 0.7)};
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

const RightPayment = styled.div`
  display: flex;
  gap: 0.5em;
`;
const Amount = styled.div`
  display: flex;
  align-items: center;
`;
const Status = styled.div`
  color: #22c55e;
  background: #e9fff1;
  padding: 4px;
  border-radius: 8px;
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

const TextBottom = styled.div``;

const CardBottomRow = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.2em;
  background: var(--color-secondary);
  padding: 2px;
  border-radius: 8px;
  color: var(--color-primary);
`;

const TextArea = styled.textarea<{ isEditable?: boolean }>`
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 8px;

  background: ${(props) => (props.isEditable ? "white" : "#f5f5f5")};
  cursor: ${(props) => (props.isEditable ? "text" : "not-allowed")};
  resize: ${(props) => (props.isEditable ? "vertical" : "none")};

  &:focus {
    border-color: var(--color-primary); /* active state border color */
    outline: none; /* removes default browser outline */
  }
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

interface StatusBadgeProps {
  status: string;
}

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
      case "Unknown":
        return "#f5f5f5";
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
      case "Unknown":
        return "#888";
      default:
        return "#666";
    }
  }};
`;

const InputWithFlagWrapper = styled.div`
  position: relative;
  width: 100%;
`;

const FlagIcon = styled.div`
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  z-index: 2;
  pointer-events: none;
`;

const InputWithFlag = styled(Input)`
  padding-left: 44px;
`;

type PatientFormInputs = {
  fullName: string;
  mobile: string;
  email: string;
  gender: string;
  age: number;
  remarks: string;
  bloodGroup: string;
  healthProblems?: string[]; // Made optional
  pin?: string[]; // Made optional
};

const EmptyStateContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  text-align: center;
  color: var(--text-secondary);
`;

const EmptyStateText = styled.div`
  margin-top: 1em;
  font-size: 1.2em;
`;

// ================= Component =================
export default function PatientDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const selectedPatient = useSelector(
    (state: RootState) => state.patient.selectedPatient
  );

  console.log("selectedPatient from Redux store:", selectedPatient);

  const [selectedHealthProblems, setSelectedHealthProblems] = useState<
    string[]
  >([]);
  const [isEditing, setIsEditing] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string>("Consultations");
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [showAddAppointmentSearchModal, setShowAddAppointmentSearchModal] =
    useState(false);
  const [showAddAppointmentModal, setShowAddAppointmentModal] = useState(false);

  const { register, handleSubmit, reset, setValue } =
    useForm<PatientFormInputs>();

  // Define functions before the return statement
  const handleHealthProblemClick = (problemId: string) => {
    // Removed if (!isEditing) return; as per user request

    setSelectedHealthProblems((prev) => {
      const updated = prev.includes(problemId)
        ? prev.filter((id) => id !== problemId)
        : [...prev, problemId];

      // Update form value
      setValue("healthProblems", updated);
      return updated;
    });
  };

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleSave = async (data: PatientFormInputs) => {
    console.log("Saving data:", data);

    try {
      // Destructure to explicitly exclude fields that should NOT be sent
      const { healthProblems, pin, mobile, ...restOfData } = data;

      // Construct the payload to send to the backend
      // Map 'mobile' from form to 'mobileNumber' for API
      // Preserve family members and other important data from selectedPatient
      const patientDataToSend = {
        ...restOfData, // Includes fullName, email, gender, age, remarks, bloodGroup
        mobileNumber: mobile, // Map 'mobile' from form to 'mobileNumber' for API
        // Preserve data that's not in the form but should be kept
        familyMembers: selectedPatient?.familyMembers || [],
        healthProblems: selectedPatient?.healthProblems || [],
        // Preserve any other fields that might exist
        ...(selectedPatient?.patientStatus && {
          patientStatus: selectedPatient.patientStatus,
        }),
        ...(selectedPatient?.id && { id: selectedPatient.id }),
      };

      console.log("Data being sent to API:", patientDataToSend);

      // Dispatch the update thunk and wait for it to complete
      const resultAction = await dispatch(
        updatePatientData({
          id: id as string,
          patientData: patientDataToSend,
        }) as any
      );

      // Check if the update was successful
      if (updatePatientData.fulfilled.match(resultAction)) {
        console.log(
          "Update successful, updated patient:",
          resultAction.payload
        );
        setIsEditing(false);
      } else {
        console.error("Update failed:", resultAction.payload);
        // Handle error - maybe show a toast notification
      }
    } catch (error) {
      console.error("Error updating patient:", error);
      // Handle error - maybe show a toast notification
    }
  };

  const handleDelete = async () => {
    try {
      const resultAction = await dispatch(deletePatient(id as string) as any);

      if (deletePatient.fulfilled.match(resultAction)) {
        console.log("Patient deleted successfully");
        setIsDeleteModalOpen(false); // Close modal
        // Redirect to patients list or dashboard
        window.history.back();
      } else {
        console.error("Delete failed:", resultAction.payload);
        alert("Failed to delete patient. Please try again.");
      }
    } catch (error) {
      console.error("Error deleting patient:", error);
      alert("An error occurred while deleting the patient.");
    }
  };

  const handleDeleteClick = () => {
    setIsDeleteModalOpen(true);
  };

  const handleOpenAddAppointmentSearchModal = () => {
    setShowAddAppointmentSearchModal(true);
  };

  const handleCloseAddAppointmentSearchModal = () => {
    setShowAddAppointmentSearchModal(false);
  };

  const handleOpenAddAppointmentModal = () => {
    setShowAddAppointmentModal(true);
    setShowAddAppointmentSearchModal(false); // Close search modal when opening add appointment modal
  };

  const handleCloseAddAppointmentModal = () => {
    setShowAddAppointmentModal(false);
  };

  useEffect(() => {
    if (id) {
      dispatch(fetchPatientById(id as string) as any);
    }
  }, [id, dispatch]);

  // Initialize form with patient data when component mounts or patient changes
  useEffect(() => {
    if (selectedPatient) {
      console.log("Fetched selected patient data:", selectedPatient);
      // Map the health problems from the patient data
      const healthProblemsFromPatient = Array.isArray(
        selectedPatient.healthProblems
      )
        ? selectedPatient.healthProblems.map((problem) => problem.id)
        : [];
      setSelectedHealthProblems(healthProblemsFromPatient);

      // Parse the account pin if it exists
      const pinArray = selectedPatient.accountPin
        ? selectedPatient.accountPin.split("")
        : ["", "", "", ""];

      // Reset form with patient data
      reset({
        fullName: selectedPatient.fullName || "",
        mobile: selectedPatient.mobileNumber || "",
        email: selectedPatient.email || "",
        gender: selectedPatient.gender || "",
        age: selectedPatient.age || 0,
        remarks: selectedPatient.remarks || "",
        bloodGroup: selectedPatient.bloodGroup || "",
        healthProblems: healthProblemsFromPatient,
        pin: pinArray,
      });
    }
  }, [selectedPatient, reset]);

  const availableHealthProblems = [
    { id: "fever", label: "Fever", icon: HealthOne },
    { id: "digestion", label: "Digestion", icon: HealthTwo },
    { id: "skin", label: "Skin", icon: HealthThree },
    { id: "jointPain", label: "Joint Pain", icon: HealthFour },
  ];

  // Use actual family members data from selectedPatient if available
  const familyMembers = selectedPatient?.familyMembers || [];

  const treatmentCard: any[] = []; // Removed hardcoded data

  const filters: string[] = ["Consultations", "Lab Report", "Medication"];

  if (!selectedPatient) {
    return <Container>Loading patient data...</Container>;
  }

  return (
    <Container>
      <LeftContainer>
        <TopRow>
          <HeadingText>Patient Details</HeadingText>
        </TopRow>
        <BadgeRow>
          {/* <StatusBadge status={selectedPatient.patientStatus}>
            {selectedPatient.patientStatus}
          </StatusBadge> */}
        </BadgeRow>
        <Form onSubmit={handleSubmit(handleSave)}>
          <FormRowOne>
            <Label>
              Full name
              <Input
                placeholder="Full Name"
                isEditable={isEditing}
                readOnly={!isEditing}
                {...register("fullName")}
              />
            </Label>
            <Label>
              Enter Mobile Number
              <InputWithFlagWrapper>
                <FlagIcon>
                  <Image
                    src={NepalFlag}
                    alt="Nepal Flag"
                    width={24}
                    height={18}
                  />
                </FlagIcon>
                <InputWithFlag
                  placeholder="Mobile Number"
                  isEditable={isEditing}
                  readOnly={!isEditing}
                  {...register("mobile")}
                />
              </InputWithFlagWrapper>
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
              {isEditing ? (
                <Select isEditable={isEditing} {...register("gender")}>
                  {GENDER_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </Select>
              ) : (
                <Input
                  placeholder="Gender"
                  isEditable={isEditing}
                  readOnly={!isEditing}
                  {...register("gender")}
                />
              )}
            </Label>
            <Label>
              Age
              <Input
                placeholder="Age"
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
              {isEditing ? (
                <SelectSmall isEditable={isEditing} {...register("bloodGroup")}>
                  {BLOOD_GROUP_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </SelectSmall>
              ) : (
                <InputSmall
                  placeholder="Blood Group"
                  isEditable={isEditing}
                  readOnly={!isEditing}
                  {...register("bloodGroup")}
                />
              )}
            </Label>
            {/* <HealthProblemRow>
              <HealthProblemTitle>Health Problems</HealthProblemTitle>
              <HealthProblemRowInner>
                {availableHealthProblems.map((problem) => {
                  const isSelected = selectedHealthProblems.includes(
                    problem.id
                  );
                  return (
                    <HealthIconContainer
                      key={problem.id}
                      isSelected={isSelected}
                      isEditable={false} // Set to false to make it uneditable
                      onClick={() => handleHealthProblemClick(problem.id)}
                    >
                      <Image
                        src={problem.icon}
                        alt={problem.label}
                        width={40}
                        height={40}
                      />
                      <HealthIconLabel isSelected={isSelected}>
                        {problem.label}
                      </HealthIconLabel>
                    </HealthIconContainer>
                  );
                })}
              </HealthProblemRowInner>
            </HealthProblemRow> */}
          </FormRowFour>
        </Form>

        <BottomRow>
          <HeadingText>Family Members</HeadingText>
          <BoxSection>
            {familyMembers.map((member, index) => (
              <Box key={index} isEditable={false}>
                {" "}
                <Image
                  src={ProfileIcon}
                  alt="Family Member"
                  height={50}
                  width={50}
                />
                <BoxWrapper>
                  <BoxRowOne>{member.fullName}</BoxRowOne>
                  <BoxRowTwo>{member.mobileNumber}</BoxRowTwo>
                  <BoxRowThree>
                    <Badge>{member.relation}</Badge>
                    <Badge>{member.gender}</Badge>
                    <Badge>{member.age}</Badge>
                    <Badge>{member.bloodGroup}</Badge>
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
          onDelete={handleDeleteClick} // Changed from handleDelete
        />
      </LeftContainer>

      <RightContainer>
        <TopRow>
          <HeadingText>Appointment History</HeadingText>
          <PrimaryButton onClick={handleOpenAddAppointmentSearchModal}>
            Create Appointment
          </PrimaryButton>
        </TopRow>
        <FilterRow>
          <FiltersContainer>
            {filters.map((filter) => (
              <Filter
                key={filter}
                active={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </Filter>
            ))}
          </FiltersContainer>
        </FilterRow>
        <TreatmentContainer>
          {treatmentCard.length === 0 ? (
            <EmptyStateContainer>
              <Image
                src={AppointmentEmpty}
                alt="No Appointments"
                width={200}
                height={200}
              />
              <EmptyStateText>No appointments found.</EmptyStateText>
            </EmptyStateContainer>
          ) : (
            treatmentCard.map((treatment, index) => (
              <TreatmentCard key={index}>
                <TreatmentTopRow>
                  <Separator>
                    <Image
                      src={treatment.treatmentImage}
                      height={40}
                      width={40}
                      alt="Treatment Image"
                    />
                    <InfoContainer>
                      <InfoContainerTop>
                        <TreatmentTopRowOne>
                          <TreatmentName>
                            {treatment.treatmentName}
                          </TreatmentName>
                          <TreatmentDuration>
                            {treatment.treatmentDuration}
                          </TreatmentDuration>
                        </TreatmentTopRowOne>
                      </InfoContainerTop>
                      <InfoContainerDown>
                        <DoctorName>{treatment.treatmentDoctor}</DoctorName>
                      </InfoContainerDown>
                    </InfoContainer>
                  </Separator>
                  <StatusCard>{treatment.treatmentStatus}</StatusCard>
                </TreatmentTopRow>
                <TreatmentBottomRow>
                  <CardBottomRow>
                    <CiCalendar />
                    <TextBottom>{treatment.treatmentDate}</TextBottom>
                    <CiClock1 />
                    <TextBottom>{treatment.treatmentTime}</TextBottom>
                  </CardBottomRow>
                  <RightPayment>
                    <Amount>Rs. {treatment.treatmentPrice}</Amount>
                    <Status>{treatment.treatmentPayment}</Status>
                  </RightPayment>
                </TreatmentBottomRow>
              </TreatmentCard>
            ))
          )}
        </TreatmentContainer>
      </RightContainer>
      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDelete}
        patientName={selectedPatient?.fullName || "this patient"}
      />

      {showAddAppointmentSearchModal && (
        <AddAppointmentSearchModal
          onClose={handleCloseAddAppointmentSearchModal}
          onOpenAddPatient={() => {
            /* Not directly adding patient from here */
          }}
          onOpenAddAppointment={handleOpenAddAppointmentModal}
          selectedPatientProp={selectedPatient} // Pass the current patient as selected
          onPatientSelect={() => {}} // No need to select patient again
        />
      )}

      {showAddAppointmentModal && selectedPatient && (
        <AddAppointmentModal
          isOpen={showAddAppointmentModal}
          onClose={handleCloseAddAppointmentModal}
          patientId={String(selectedPatient.id)}
          patientName={selectedPatient.fullName}
        />
      )}
    </Container>
  );
}
