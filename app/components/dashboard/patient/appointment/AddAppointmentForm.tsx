import React, { useState } from "react";
import { AiOutlinePlus, AiOutlineSearch, AiOutlineCheck } from "react-icons/ai";
import NepalFlag from "@/public/dashboard/NepalFlag.svg";
import Image from "next/image";
import AddIcon from "@/public/dashboard/patient/patient-form/AddIcon.svg";
import NoneIcon from "@/public/dashboard/patient/patient-form/NoneIcon.svg";
import FeverIcon from "@/public/dashboard/patient/patient-form/FeverIcon.svg";
import DigestionIcon from "@/public/dashboard/patient/patient-form/DigestionIcon.svg";
import SkinIcon from "@/public/dashboard/patient/patient-form/SkinIcon.svg";
import FamilyIcon from "@/public/dashboard/patient/patient-form/FamilyIcon.svg";
import ProfileIcon from "@/public/dashboard/patient/patient-form/Profile.svg";
import NotFound from "@/public/dashboard/admin/search/NotFound.svg";
import {
  FormContainer,
  InputWithFlagWrapper,
  FlagIcon,
  ModalHeader,
  ModalTitle,
  ModalBody,
  CustomModalBody,
  FormGroup,
  FormRowOne,
  FormRowTwo,
  FormRowThree,
  FormRowFour,
  FormRowFive,
  FormRowSix,
  Label,
  StyledInput as Input,
  TextArea,
  BloodGroupContainer,
  BloodGroupOption,
  HealthProblemsContainer,
  HealthProblemItem,
  HealthProblemLabel,
  ButtonContainer,
  BackButton,
  NextButton,
  AddFamilyButton,
  SearchBarContainer,
  SearchIconWrapper,
  SearchInput,
  SearchButton,
  FamilyMemberCard,
  Divider,
  FamilyMemberTitle,
  FamilyMemberRelation,
  InputWithFlag,
  FamilyCardContainer,
  CustomHealthProblemModalBody,
  DiseasesGrid,
  TickIconWrapper,
  NoResultsContainer,
  NoResultsIcon,
  AddSymptomButton,
} from "./styles";

const allDiseases = [
  { id: "fever", label: "Fever", img: FeverIcon },
  { id: "digestive", label: "Digestive", img: DigestionIcon },
  { id: "skin", label: "Skin", img: SkinIcon },
  { id: "none", label: "None", img: NoneIcon },
  // Add more diseases to fill 50 items for 5x10 grid
  ...Array.from({ length: 46 }, (_, i) => ({
    id: `disease${i + 1}`,
    label: `Disease ${i + 1}`,
    img: NoneIcon,
  })),
];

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

const AddAppointmentForm: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<PatientFormData>({
    fullName: "John Doe",
    mobileNumber: "9876543210",
    email: "johndoe@example.com",
    gender: "Male",
    age: "30",
    remarks: "This is a remark.",
    bloodGroup: "A+",
    healthProblems: ["fever"],
    accountPin: "123456",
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
  const [selectedCustomDiseases, setSelectedCustomDiseases] = useState<
    string[]
  >([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchActive, setSearchActive] = useState(false);

  const bloodGroups = ["A+", "B+", "AB+", "O+", "A-", "B-", "AB-", "O-"];

  const handleInputChange = (field: keyof PatientFormData, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleAddHealthProblem = () => {
    setCurrentStep(3);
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

  const healthProblemsOptions = [
    { id: "add", label: "Add", img: AddIcon },
    { id: "none", label: "None", img: NoneIcon },
    { id: "fever", label: "Fever", img: FeverIcon },
    { id: "digestive", label: "Digestive", img: DigestionIcon },
    { id: "skin", label: "Skin", img: SkinIcon },
  ];

  const handleNext = () => {
    if (currentStep === 1) {
      setCurrentStep(2);
    } else if (currentStep === 2) {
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
      setCurrentStep(1);
    }
  };

  const handleBack = () => {
    if (currentStep === 2) {
      setCurrentStep(1);
      setEditingFamilyIndex(null);
    } else if (currentStep === 3) {
      setCurrentStep(1);
    }
  };

  // Handler for selecting/deselecting diseases in custom modal
  const handleCustomDiseaseToggle = (id: string) => {
    setSelectedCustomDiseases((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    );
  };

  // Filter diseases by search term
  const filteredDiseases = allDiseases.filter((d) =>
    d.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <FormContainer>
      {currentStep === 3 ? (
        <CustomHealthProblemModalBody>
          <ModalHeader>
            <ModalTitle>Search Symptoms</ModalTitle>
          </ModalHeader>
          <SearchBarContainer>
            <SearchIconWrapper>
              <AiOutlineSearch size={18} />
            </SearchIconWrapper>
            <SearchInput
              placeholder="Search By Patient name or ID"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setSearchActive(true);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") setSearchActive(true);
              }}
            />
            <SearchButton onClick={() => setSearchActive(true)} type="button">
              Search
            </SearchButton>
          </SearchBarContainer>
          <CustomModalBody>
            {searchActive && searchTerm && filteredDiseases.length === 0 ? (
              <NoResultsContainer>
                <NoResultsIcon>
                  <Image
                    src={NotFound}
                    alt="No Symptom"
                    width={80}
                    height={80}
                  />
                </NoResultsIcon>
                <div
                  style={{
                    color: "#7e7e7e",
                    fontWeight: 500,
                    marginBottom: 8,
                  }}
                >
                  Couldn't Find your Symptom ?
                </div>
                <AddSymptomButton>
                  <AiOutlinePlus size={18} />
                  Add New Symptom
                </AddSymptomButton>
              </NoResultsContainer>
            ) : (
              <DiseasesGrid>
                {(searchActive && searchTerm
                  ? filteredDiseases
                  : allDiseases
                ).map((problem) => {
                  const selected = selectedCustomDiseases.includes(problem.id);
                  return (
                    <HealthProblemItem
                      key={problem.id}
                      onClick={() => handleCustomDiseaseToggle(problem.id)}
                      style={{ userSelect: "none", position: "relative" }}
                    >
                      <div
                        style={{
                          borderRadius: "50%",
                          background: selected ? "#F2EFF6" : "#fff",
                          transition: "all 0.2s",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: 36,
                          height: 36,
                          margin: "0 auto",
                          boxShadow: selected ? "0 0 0 2px #ede9fe" : "none",
                          position: "relative",
                        }}
                      >
                        <Image
                          src={problem.img}
                          alt="Image"
                          width={28}
                          height={28}
                          style={{ display: "block" }}
                        />
                        {selected && (
                          <TickIconWrapper>
                            <AiOutlineCheck size={14} color="white" />
                          </TickIconWrapper>
                        )}
                      </div>
                      <HealthProblemLabel
                        selected={selected}
                        style={{
                          color: selected
                            ? "var(--color-primary, #7c3aed)"
                            : "#666",
                          fontWeight: selected ? 600 : 400,
                          fontSize: 12,
                          textAlign: "center",
                          marginTop: 4,
                        }}
                      >
                        {problem.label}
                      </HealthProblemLabel>
                    </HealthProblemItem>
                  );
                })}
              </DiseasesGrid>
            )}
          </CustomModalBody>
          <ButtonContainer>
            <BackButton onClick={handleBack}>Back</BackButton>
            <NextButton onClick={handleNext}>Save</NextButton>
          </ButtonContainer>
        </CustomHealthProblemModalBody>
      ) : (
        <>
          <ModalBody>
            <ModalHeader>
              <ModalTitle>
                {currentStep === 1
                  ? "Add Patient details"
                  : currentStep === 2
                  ? "Add family member details"
                  : "Add Custom Health Problem"}
              </ModalTitle>
            </ModalHeader>
            {currentStep === 1 ? (
              <FormGroup>
                <FormRowOne>
                  <Label>
                    Full name
                    <Input
                      placeholder="Full Name"
                      value={formData.fullName}
                      onChange={(e) =>
                        handleInputChange("fullName", e.target.value)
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
                        value={formData.mobileNumber}
                        onChange={(e) =>
                          handleInputChange("mobileNumber", e.target.value)
                        }
                      />
                    </InputWithFlagWrapper>
                  </Label>
                </FormRowOne>
                <FormRowTwo>
                  <Label>
                    Email
                    <Input
                      placeholder="Email"
                      type="Email"
                      value={formData.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                    />
                  </Label>
                  <Label>
                    Gender
                    <Input
                      placeholder="Gender"
                      value={formData.gender}
                      onChange={(e) =>
                        handleInputChange("gender", e.target.value)
                      }
                    />
                  </Label>
                  <Label>
                    Age
                    <Input
                      placeholder="Age"
                      value={formData.age}
                      onChange={(e) => handleInputChange("age", e.target.value)}
                    />
                  </Label>
                </FormRowTwo>
                <FormRowThree>
                  <Label>
                    Remarks
                    <TextArea
                      placeholder="Remarks"
                      rows={3}
                      value={formData.remarks}
                      onChange={(e) =>
                        handleInputChange("remarks", e.target.value)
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
                              border: formData.healthProblems.includes(
                                problem.id
                              )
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
                              color: formData.healthProblems.includes(
                                problem.id
                              )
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
                          setFamilyForm({
                            ...familyForm,
                            gender: e.target.value,
                          })
                        }
                      />
                    </Label>
                    <Label>
                      Age
                      <Input
                        placeholder="Age"
                        value={familyForm.age}
                        onChange={(e) =>
                          setFamilyForm({
                            ...familyForm,
                            age: e.target.value,
                          })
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
                            setFamilyForm({
                              ...familyForm,
                              bloodGroup: group,
                            })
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
                              const selected =
                                familyForm.healthProblems.includes(problem.id);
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
              <></>
            )}
          </ModalBody>
        </>
      )}
    </FormContainer>
  );
};

export default AddAppointmentForm;
