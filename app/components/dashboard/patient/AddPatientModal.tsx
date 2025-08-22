import React, { useState } from "react";
import styled from "@emotion/styled";
import { AiOutlinePlus, AiOutlineClose } from "react-icons/ai";
import NepalFlag from "@/public/dashboard/NepalFlag.svg";
import Image from "next/image";
import AddIcon from "@/public/dashboard/patient/patient-form/AddIcon.svg";
import NoneIcon from "@/public/dashboard/patient/patient-form/NoneIcon.svg";
import FeverIcon from "@/public/dashboard/patient/patient-form/FeverIcon.svg";
import DigestionIcon from "@/public/dashboard/patient/patient-form/DigestionIcon.svg";
import SkinIcon from "@/public/dashboard/patient/patient-form/SkinIcon.svg";
import FamilyIcon from "@/public/dashboard/patient/patient-form/FamilyIcon.svg";
import ProfileIcon from "@/public/dashboard/patient/patient-form/Profile.svg";
import Separator from "../../home-page/testimonial-container/separator/Separator";

interface AddPatientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (patientData: PatientFormData) => void;
}

interface PatientFormData {
  fullName: string;
  mobileNumber: string;
  email: string;
  gender: string;
  age: string;
  remarks: string;
  bloodGroup: string;
  healthProblems: string[];
  accountPin: string;
  familyMembers: FamilyMember[];
}

interface FamilyMember {
  remarks: string;
  fullName: string;
  mobileNumber: string;
  relation: string;
  gender: string;
  age: string;
  bloodGroup: string;
  healthProblems: string[];
}

const ModalOverlay = styled.div<{ isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.2);
  display: ${({ isOpen }) => (isOpen ? "flex" : "none")};
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContainer = styled.div`
  border-radius: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;

  width: 90%;
  max-width: 520px;
  min-height: 60vh;
  max-height: 100vh;
  overflow-y: auto;
  position: relative;
  padding: 16px;
  background: var(
    --Yellow-Linear,
    linear-gradient(245deg, #fff 0%, #fff8f1 97.81%)
  );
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

const ModalHeader = styled.div`
  background: white;
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
  padding: 12px 0;
`;

const ModalTitle = styled.h2`
  color: #000;

  /* Button */
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 20px;
  right: 20px;
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #666;
  padding: 4px;

  &:hover {
    color: #333;
  }
`;

const ModalBody = styled.div`
  background: white;
  border-radius: 16px;
  padding-bottom: 24px;
  padding: 12px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4em;
`;
const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const PinLabel = styled.label`
  font-weight: 600;
  font-size: 14px;
`;

const FormRowOne = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;

  gap: 1em;
`;

const FormRowTwo = styled.div`
  display: flex;
  gap: 1em;
`;

const FormRowThree = styled.div``;
const FormRowFour = styled.div``;
const FormRowFive = styled.div``;
const FormRowSix = styled.div``;
const SymptomsContainer = styled.div``;

const Label = styled.label`
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #333;
`;

const Input = styled.input`
  width: 100%;
  padding: 6px 8px;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;

  &:focus {
    border-color: var(--color-primary, #7c3aed);
  }

  &::placeholder {
    color: #999;
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  font-size: 14px;
  outline: none;
  background: white;
  transition: border-color 0.2s;

  &:focus {
    border-color: var(--color-primary, #7c3aed);
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 6px 8px;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  font-size: 14px;
  outline: none;
  min-height: 80px;
  resize: vertical;
  transition: border-color 0.2s;

  &:focus {
    border-color: var(--color-primary, #7c3aed);
  }

  &::placeholder {
    color: #999;
  }
`;

const Row = styled.div`
  display: flex;
  gap: 12px;
`;

const Column = styled.div`
  flex: 1;
`;

const BloodGroupContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  margin-top: 8px;
  overflow-x: auto;
  white-space: nowrap;
  padding-bottom: 4px;

  /* Hide scrollbar for Webkit browsers */
  &::-webkit-scrollbar {
    display: none;
  }
`;
const BloodGroupOption = styled.button<{ selected: boolean }>`
  padding: 8px 16px;
  border: 1px solid
    ${({ selected }) =>
      selected ? "var(--color-primary, #7c3aed)" : "#e0e0e0"};
  border-radius: 12px;
  background: ${({ selected }) =>
    selected ? "var(--color-primary, #7c3aed)" : "white"};
  color: ${({ selected }) => (selected ? "white" : "#666")};
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: var(--color-primary, #7c3aed);
  }
`;

const HealthProblemsContainer = styled.div`
  display: flex;
  justify-content: space-around;

  gap: 16px;
`;

const HealthProblemItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
`;

const HealthProblemIcon = styled.div<{ selected: boolean; color: string }>`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: ${({ color, selected }) => (selected ? color : "#f0f0f0")};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  transition: all 0.2s;
  border: 2px solid
    ${({ selected, color }) => (selected ? color : "transparent")};
`;

const HealthProblemLabel = styled.span<{ selected: boolean }>`
  font-size: 10px;
  color: ${({ selected }) => (selected ? "#333" : "#666")};
  font-weight: ${({ selected }) => (selected ? "600" : "400")};
`;

const PinInputContainer = styled.div`
  display: flex;
  gap: 12px;
  justify-content: left;
  m
`;

const PinInput = styled.input`
  width: 32px;
  height: 32px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  text-align: center;
  font-size: 18px;
  font-weight: 600;
  outline: none;
  transition: border-color 0.2s;

  &:focus {
    border-color: var(--color-primary, #7c3aed);
  }
`;

const GeneratePinButton = styled.button`
  background: none;
  border: none;
  color: var(--color-primary, #7c3aed);
  font-size: 14px;
  cursor: pointer;
  text-decoration: underline;
  font-weight: 600;

  &:hover {
    opacity: 0.8;
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  justify-content: flex-end;
`;

const BackButton = styled.button`
  background: white;
  color: var(--color-primary);
  width: 100px;
  padding: 4px 8px;
  border-radius: 16px;
  font-size: 14px;
  font-weight: 600;
`;

const NextButton = styled.button`
  background: var(--color-primary);
  color: white;
  width: 100px;
  padding: 4px 8px;
  border-radius: 16px;
  font-size: 14px;
  font-weight: 600;
`;

const AddFamilyButton = styled.button`
  display: flex;
  gap: 0.5em;
  align-items: center;
  border: 1px solid var(--color-primary);
  color: var(--color-primary);
  border-radius: 16px;
  padding: 0 4px;
  font-size: 12px;
  cursor: pointer;
  margin-top: 8px;
`;

const FamilyMemberCard = styled.div`
  border: 1px solid var(--stroke);
  border-radius: 8px;
  display: flex;
  gap: 0.5em;
  padding: 2px 8px;
  min-width: 100px;
`;

const FamilyMemberTitle = styled.h4`
  font-size: 14px;
  font-weight: 600;
`;

const Divider = styled.div``;

const FamilyMemberRelation = styled.h4`
  font-size: 12px;
  font-weight: 400;
`;

const InputWithFlag = styled(Input)`
  padding-left: 44px;
`;
const FamilyCardContainer = styled.div`
  display: flex;
  gap: 0.5em;
  max-width: 100%;
  overflow-x: auto;
`;

const AddPatientModal: React.FC<AddPatientModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<PatientFormData>({
    fullName: "",
    mobileNumber: "",
    email: "",
    gender: "",
    age: "",
    remarks: "",
    bloodGroup: "",
    healthProblems: [],
    accountPin: "",
    familyMembers: [],
  });
  const [editingFamilyIndex, setEditingFamilyIndex] = useState<number | null>(
    null
  );
  const [familyForm, setFamilyForm] = useState<FamilyMember>({
    fullName: "",
    mobileNumber: "",
    relation: "",
    gender: "",
    age: "",
    bloodGroup: "",
    healthProblems: [],
    remarks: "",
  });

  const bloodGroups = ["A+", "B+", "AB+", "O+", "A-", "B-", "AB-", "O-"];

  const handleInputChange = (field: keyof PatientFormData, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleAddHealthProblem = () => {
    setCurrentStep(3); // Go to custom health problem step
  };
  const handleBloodGroupSelect = (group: string) => {
    handleInputChange("bloodGroup", group);
  };

  const handleHealthProblemToggle = (problemId: string) => {
    const currentProblems = formData.healthProblems;
    if (currentProblems.includes(problemId)) {
      handleInputChange(
        "healthProblems",
        currentProblems.filter((p) => p !== problemId)
      );
    } else {
      handleInputChange("healthProblems", [...currentProblems, problemId]);
    }
  };

  const handlePinChange = (index: number, value: string) => {
    if (value.length <= 1) {
      const newPin = formData.accountPin.split("");
      newPin[index] = value;
      handleInputChange("accountPin", newPin.join(""));

      // Auto-focus next input
      if (value && index < 5) {
        const nextInput = document.querySelector(
          `input[data-pin-index="${index + 1}"]`
        ) as HTMLInputElement;
        if (nextInput) nextInput.focus();
      }
    }
  };

  const generateRandomPin = () => {
    const pin = Math.floor(100000 + Math.random() * 900000).toString();
    handleInputChange("accountPin", pin);
  };

  const addFamilyMember = () => {
    const newMember: FamilyMember = {
      fullName: "",
      mobileNumber: "",
      relation: "",
      gender: "",
      age: "",
      bloodGroup: "",
      healthProblems: [],
      remarks: "",
    };
    handleInputChange("familyMembers", [...formData.familyMembers, newMember]);
  };

  const updateFamilyMember = (
    index: number,
    field: keyof FamilyMember,
    value: any
  ) => {
    const updatedMembers = formData.familyMembers.map((member, i) =>
      i === index ? { ...member, [field]: value } : member
    );
    handleInputChange("familyMembers", updatedMembers);
  };

  const healthProblemsOptions = [
    {
      id: "add",
      label: "Add",
      img: AddIcon,
    },
    {
      id: "none",
      label: "None",
      img: NoneIcon,
    },
    {
      id: "fever",
      label: "Fever",
      img: FeverIcon,
    },
    {
      id: "digestive",
      label: "Digestive",
      img: DigestionIcon,
    },
    {
      id: "skin",
      label: "Skin",
      img: SkinIcon,
    },
  ];

  const handleNext = () => {
    if (currentStep === 1) {
      setCurrentStep(2);
    } else if (currentStep === 2) {
      // Save family member
      let updatedMembers = [...formData.familyMembers];
      if (editingFamilyIndex !== null) {
        updatedMembers[editingFamilyIndex] = familyForm;
      } else {
        updatedMembers.push(familyForm);
      }
      setFormData({ ...formData, familyMembers: updatedMembers });
      setCurrentStep(1);
      setEditingFamilyIndex(null);
      setFamilyForm({
        fullName: "",
        mobileNumber: "",
        relation: "",
        gender: "",
        age: "",
        bloodGroup: "",
        healthProblems: [],
        remarks: "",
      });
    } else if (currentStep === 3) {
      // For now, just go back to step 1 (or previous step)
      setCurrentStep(1);
    }
  };

  const handleBack = () => {
    if (currentStep === 2) {
      setCurrentStep(1);
      setEditingFamilyIndex(null);
    } else if (currentStep === 3) {
      setCurrentStep(1); // Return to main form
    } else {
      onClose();
    }
  };

  const isStep1Valid = () => {
    return (
      formData.fullName &&
      formData.mobileNumber &&
      formData.gender &&
      formData.age &&
      formData.bloodGroup
    );
  };

  const isStep2Valid = () => {
    return formData.accountPin.length === 6;
  };

  if (!isOpen) return null;

  return (
    <ModalOverlay isOpen={isOpen}>
      <ModalContainer>
        <ModalBody>
          <ModalHeader>
            <ModalTitle>
              {currentStep === 1
                ? "Add Patient details"
                : currentStep === 2
                ? "Add family member details"
                : "Add Custom Health Problem"}
            </ModalTitle>
            <CloseButton onClick={onClose}>
              <AiOutlineClose />
            </CloseButton>
          </ModalHeader>
          {currentStep === 1 ? (
            <FormGroup>
              <FormRowOne>
                <Label>
                  Full name
                  <Input placeholder="Full Name" />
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
                    <InputWithFlag placeholder="Mobile Number" />
                  </InputWithFlagWrapper>
                </Label>
              </FormRowOne>
              <FormRowTwo>
                <Label>
                  Email
                  <Input placeholder="Email" type="Email" />
                </Label>
                <Label>
                  Gender
                  <Input placeholder="Gender" />
                </Label>
                <Label>
                  Age
                  <Input placeholder="Age" />
                </Label>
              </FormRowTwo>
              <FormRowThree>
                <Label>
                  Remarks
                  <TextArea placeholder="Remarks" rows={3} />
                </Label>
              </FormRowThree>

              <FormRowFour>
                <Label>BloodGroup</Label>
                <BloodGroupContainer>
                  {bloodGroups.map((group) => (
                    <BloodGroupOption
                      key={group}
                      selected={formData.bloodGroup === group}
                      onClick={() => handleBloodGroupSelect(group)}
                      type="button"
                      style={
                        formData.bloodGroup === group
                          ? {
                              border:
                                "1.5px solid var(--color-primary, #7c3aed)",
                              background: "var(--color-foundation, #f5f3ff)",
                              color: "var(--color-primary, #7c3aed)",
                            }
                          : {}
                      }
                    >
                      {group}
                    </BloodGroupOption>
                  ))}
                </BloodGroupContainer>
              </FormRowFour>

              <FormRowFive>
                <Label>Health Problems</Label>
                <HealthProblemsContainer>
                  {healthProblemsOptions.map((problem) =>
                    problem.id === "add" ? (
                      <HealthProblemItem
                        key={problem.id}
                        onClick={handleAddHealthProblem}
                        style={{
                          alignItems: "center",
                          cursor: "pointer",
                          flex: "0 0 auto",
                        }}
                      >
                        <div
                          style={{
                            borderRadius: "50%",
                            background: "#fff",
                            border: "2px solid transparent",
                            transition: "all 0.2s",
                          }}
                        >
                          <Image
                            src={problem.img}
                            alt="Image"
                            width={36}
                            height={36}
                            style={{ display: "block" }}
                          />
                        </div>
                        <HealthProblemLabel
                          selected={false}
                          style={{
                            color: "#666",
                            fontWeight: 400,
                            fontSize: 14,
                            textAlign: "center",
                          }}
                        >
                          {problem.label}
                        </HealthProblemLabel>
                      </HealthProblemItem>
                    ) : (
                      <HealthProblemItem
                        key={problem.id}
                        onClick={() => handleHealthProblemToggle(problem.id)}
                        style={{
                          alignItems: "center",
                          cursor: "pointer",
                          flex: "0 0 auto",
                        }}
                      >
                        <div
                          style={{
                            borderRadius: "50%",
                            background: formData.healthProblems.includes(
                              problem.id
                            )
                              ? "#F2EFF6"
                              : "#fff",
                            border: formData.healthProblems.includes(problem.id)
                              ? "2px solid var(--color-primary)"
                              : "2px solid transparent",

                            transition: "all 0.2s",
                            boxShadow: formData.healthProblems.includes(
                              problem.id
                            )
                              ? "0 0 0 2px #ede9fe"
                              : "none",
                          }}
                        >
                          <Image
                            src={problem.img}
                            alt="Image"
                            width={36}
                            height={36}
                            style={{ display: "block" }}
                          />
                        </div>
                        <HealthProblemLabel
                          selected={formData.healthProblems.includes(
                            problem.id
                          )}
                          style={{
                            color: formData.healthProblems.includes(problem.id)
                              ? "var(--color-primary, #7c3aed)"
                              : "#666",
                            fontWeight: formData.healthProblems.includes(
                              problem.id
                            )
                              ? 600
                              : 400,
                            fontSize: 14,
                            textAlign: "center",
                          }}
                        >
                          {problem.label}
                        </HealthProblemLabel>
                      </HealthProblemItem>
                    )
                  )}
                </HealthProblemsContainer>
              </FormRowFive>

              <FormRowSix>
                {formData.familyMembers.length > 0 && (
                  <FamilyCardContainer style={{ marginBottom: 8 }}>
                    {formData.familyMembers.map((member, idx) => (
                      <FamilyMemberCard key={idx} style={{}}>
                        <Image
                          src={ProfileIcon}
                          height={16}
                          width={16}
                          alt="Profile"
                        />
                        <Divider>
                          <FamilyMemberTitle>
                            {member.fullName}
                          </FamilyMemberTitle>
                          <FamilyMemberRelation>
                            {member.relation}
                          </FamilyMemberRelation>
                        </Divider>
                      </FamilyMemberCard>
                    ))}
                  </FamilyCardContainer>
                )}
                <AddFamilyButton
                  type="button"
                  onClick={() => {
                    setEditingFamilyIndex(null);
                    setFamilyForm({
                      fullName: "",
                      mobileNumber: "",
                      relation: "",
                      gender: "",
                      age: "",
                      bloodGroup: "",
                      healthProblems: [],
                      remarks: "",
                    });
                    setCurrentStep(2);
                  }}
                >
                  <Image src={FamilyIcon} alt="Add" width={12} height={12} />
                  Add Family Member
                </AddFamilyButton>
              </FormRowSix>
            </FormGroup>
          ) : currentStep === 2 ? (
            <>
              <FormGroup>
                <FormRowOne>
                  <Label>
                    Full name
                    <Input
                      placeholder="Full Name"
                      value={familyForm.fullName}
                      onChange={(e) =>
                        setFamilyForm({
                          ...familyForm,
                          fullName: e.target.value,
                        })
                      }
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
                        value={familyForm.mobileNumber}
                        onChange={(e) =>
                          setFamilyForm({
                            ...familyForm,
                            mobileNumber: e.target.value,
                          })
                        }
                      />
                    </InputWithFlagWrapper>
                  </Label>
                </FormRowOne>
                <FormRowTwo>
                  <Label>
                    Relation
                    <Input
                      placeholder="Relation"
                      value={familyForm.relation}
                      onChange={(e) =>
                        setFamilyForm({
                          ...familyForm,
                          relation: e.target.value,
                        })
                      }
                    />
                  </Label>
                  <Label>
                    Gender
                    <Input
                      placeholder="Gender"
                      value={familyForm.gender}
                      onChange={(e) =>
                        setFamilyForm({ ...familyForm, gender: e.target.value })
                      }
                    />
                  </Label>
                  <Label>
                    Age
                    <Input
                      placeholder="Age"
                      value={familyForm.age}
                      onChange={(e) =>
                        setFamilyForm({ ...familyForm, age: e.target.value })
                      }
                    />
                  </Label>
                </FormRowTwo>
                <FormRowThree>
                  <Label>
                    Remarks
                    <TextArea
                      placeholder="Remarks"
                      rows={3}
                      value={familyForm.remarks || ""}
                      onChange={(e) =>
                        setFamilyForm({
                          ...familyForm,
                          remarks: e.target.value,
                        })
                      }
                    />
                  </Label>
                </FormRowThree>
                <FormRowFour>
                  <Label>BloodGroup</Label>
                  <BloodGroupContainer>
                    {bloodGroups.map((group) => (
                      <BloodGroupOption
                        key={group}
                        selected={familyForm.bloodGroup === group}
                        onClick={() =>
                          setFamilyForm({ ...familyForm, bloodGroup: group })
                        }
                        type="button"
                      >
                        {group}
                      </BloodGroupOption>
                    ))}
                  </BloodGroupContainer>
                </FormRowFour>
                <FormRowFive>
                  <Label>Health Problems</Label>
                  <HealthProblemsContainer>
                    {healthProblemsOptions.map((problem) =>
                      problem.id === "add" ? (
                        <HealthProblemItem
                          key={problem.id}
                          onClick={handleAddHealthProblem}
                          style={{
                            alignItems: "center",
                            cursor: "pointer",
                            flex: "0 0 auto",
                          }}
                        >
                          <div
                            style={{
                              borderRadius: "50%",
                              background: "#fff",
                              border: "2px solid transparent",
                              transition: "all 0.2s",
                            }}
                          >
                            <Image
                              src={problem.img}
                              alt="Image"
                              width={36}
                              height={36}
                              style={{ display: "block" }}
                            />
                          </div>
                          <HealthProblemLabel
                            selected={false}
                            style={{
                              color: "#666",
                              fontWeight: 400,
                              fontSize: 14,
                              textAlign: "center",
                            }}
                          >
                            {problem.label}
                          </HealthProblemLabel>
                        </HealthProblemItem>
                      ) : (
                        <HealthProblemItem
                          key={problem.id}
                          onClick={() => {
                            const selected = familyForm.healthProblems.includes(
                              problem.id
                            );
                            setFamilyForm({
                              ...familyForm,
                              healthProblems: selected
                                ? familyForm.healthProblems.filter(
                                    (p) => p !== problem.id
                                  )
                                : [...familyForm.healthProblems, problem.id],
                            });
                          }}
                        >
                          <div
                            style={{
                              borderRadius: "50%",
                              background: familyForm.healthProblems.includes(
                                problem.id
                              )
                                ? "#F2EFF6"
                                : "#fff",
                              border: familyForm.healthProblems.includes(
                                problem.id
                              )
                                ? "2px solid var(--color-primary)"
                                : "2px solid transparent",
                              transition: "all 0.2s",
                              boxShadow: familyForm.healthProblems.includes(
                                problem.id
                              )
                                ? "0 0 0 2px #ede9fe"
                                : "none",
                            }}
                          >
                            <Image
                              src={problem.img}
                              alt="Image"
                              width={36}
                              height={36}
                              style={{ display: "block" }}
                            />
                          </div>
                          <HealthProblemLabel
                            selected={familyForm.healthProblems.includes(
                              problem.id
                            )}
                            style={{
                              color: familyForm.healthProblems.includes(
                                problem.id
                              )
                                ? "var(--color-primary, #7c3aed)"
                                : "#666",
                              fontWeight: familyForm.healthProblems.includes(
                                problem.id
                              )
                                ? 600
                                : 400,
                              fontSize: 14,
                              textAlign: "center",
                            }}
                          >
                            {problem.label}
                          </HealthProblemLabel>
                        </HealthProblemItem>
                      )
                    )}
                  </HealthProblemsContainer>
                </FormRowFive>
              </FormGroup>
            </>
          ) : (
            <SymptomsContainer></SymptomsContainer>
          )}
        </ModalBody>
        {currentStep === 1 && (
          <ModalBody>
            {" "}
            <FormGroup>
              <TopRow>
                {" "}
                <PinLabel>Account Pin Code</PinLabel>
                <div style={{ textAlign: "center" }}>
                  <GeneratePinButton onClick={generateRandomPin} type="button">
                    Generate Pin
                  </GeneratePinButton>
                </div>
              </TopRow>

              <PinInputContainer>
                {[0, 1, 2, 3].map((index) => (
                  <PinInput
                    key={index}
                    type="number"
                    maxLength={1}
                    value={formData.accountPin[index] || ""}
                    onChange={(e) => handlePinChange(index, e.target.value)}
                    data-pin-index={index}
                  />
                ))}
              </PinInputContainer>
            </FormGroup>
          </ModalBody>
        )}

        <ButtonContainer>
          <BackButton onClick={handleBack}>
            {currentStep === 1 ? "Cancel" : "Back"}
          </BackButton>
          <NextButton onClick={handleNext}>
            {currentStep === 1
              ? "Continue"
              : currentStep === 2
              ? "Save"
              : "Save"}
          </NextButton>
        </ButtonContainer>
      </ModalContainer>
    </ModalOverlay>
  );
};

export default AddPatientModal;
