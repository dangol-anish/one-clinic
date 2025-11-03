import ReactDOM from "react-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import {
  AiOutlineCheck,
  AiOutlineClose,
  AiOutlinePlus,
  AiOutlineSearch,
} from "react-icons/ai";
import { toast } from "react-toastify";

import NotFound from "@/public/dashboard/admin/search/NotFound.svg";
import NepalFlag from "@/public/dashboard/NepalFlag.svg";
import AddIcon from "@/public/dashboard/patient/patient-form/AddIcon.svg";
import DigestionIcon from "@/public/dashboard/patient/patient-form/DigestionIcon.svg";
import FamilyIcon from "@/public/dashboard/patient/patient-form/FamilyIcon.svg";
import FeverIcon from "@/public/dashboard/patient/patient-form/FeverIcon.svg";
import NoneIcon from "@/public/dashboard/patient/patient-form/NoneIcon.svg";
import ProfileIcon from "@/public/dashboard/patient/patient-form/Profile.svg";
import SkinIcon from "@/public/dashboard/patient/patient-form/SkinIcon.svg";
import Success from "@/public/dashboard/patient/success/FormSuccess.svg";

import {
  AddFamilyButton,
  AddSymptomButton,
  BackButton,
  BloodGroupContainer,
  BloodGroupOption,
  Button,
  ButtonContainer,
  ButtonGroup,
  CloseButton,
  CustomHealthProblemModalBody,
  CustomModalBody,
  DiseasesGrid,
  Divider,
  FamilyCardContainer,
  FamilyMemberCard,
  FamilyMemberRelation,
  FamilyMemberTitle,
  FlagIcon,
  FormGroup,
  FormRowFive,
  FormRowFour,
  FormRowOne,
  FormRowSix,
  FormRowThree,
  FormRowTwo,
  GeneratePinButton,
  HealthProblemIcon,
  HealthProblemItem,
  HealthProblemLabel,
  HealthProblemsContainer,
  InputWithFlag,
  InputWithFlagWrapper,
  Label,
  ModalBody,
  ModalBodySuccess,
  ModalContainer,
  ModalDescription,
  ModalHeader,
  ModalOverlay,
  ModalTitle,
  NextButton,
  NoResultsContainer,
  NoResultsIcon,
  PinInput,
  PinInputContainer,
  PinLabel,
  SearchBarContainer,
  SearchButton,
  SearchIconWrapper,
  SearchInput,
  Select,
  StyledInput,
  SymptomsContainer,
  TextArea,
  TickIconWrapper,
  TopRow,
} from "./NewPatient.style";
import {
  FamilyMember,
  FamilyMemberSchema,
  HealthProblem,
  PatientFormData,
  PatientFormSchema,
} from "./types";

interface AddPatientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: (patientData: PatientFormData) => void;
  initialData?: {
    mobileNumber: string;
    accountPin: string;
  };
}

const allDiseases: HealthProblem[] = [
  { id: 1, label: "Fever", img: FeverIcon },
  { id: 2, label: "Digestive", img: DigestionIcon },
  { id: 3, label: "Skin", img: SkinIcon },
  { id: 4, label: "None", img: NoneIcon },
  // Add more diseases to fill 50 items for 5x10 grid
  ...Array.from({ length: 46 }, (_, i) => ({
    id: i + 5,
    label: `Disease ${i + 1}`,
    img: NoneIcon,
  })),
];

const NewPatientForm: React.FC<AddPatientModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}) => {
  const [allDiseasesState, setAllDiseases] =
    useState<HealthProblem[]>(allDiseases);

  const handleAddNewSymptom = async () => {
    if (searchTerm) {
      const newSymptom: HealthProblem = {
        id: allDiseasesState.length + 1,
        label: searchTerm,
        img: NoneIcon,
      };
      setAllDiseases((prev) => [...prev, newSymptom]);
      setSearchTerm("");
      setSearchActive(false);
    }
  };

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    getValues,
    formState: { errors },
    reset,
    trigger,
  } = useForm<PatientFormData>({
    resolver: zodResolver(PatientFormSchema),
    defaultValues: {
      fullName: "",
      mobileNumber: initialData?.mobileNumber || "",
      email: "", // Keep as empty string for optional email
      gender: "",
      age: 1, // Changed from 0 to 1 to meet min requirement
      remarks: "",
      bloodGroup: "",
      healthProblems: [],
      accountPin: initialData?.accountPin || "",
      familyMembers: [],
    },
  });

  const {
    fields: familyMembers,
    append,
    remove,
    update,
  } = useFieldArray({
    control,
    name: "familyMembers",
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [editingFamilyIndex, setEditingFamilyIndex] = useState<number | null>(
    null
  );
  const [currentFamilyMember, setCurrentFamilyMember] = useState<FamilyMember>({
    fullName: "",
    mobileNumber: "",
    relation: "",
    gender: "",
    age: 0,
    bloodGroup: "",
    healthProblems: [],
    remarks: "",
  });

  const [selectedCustomDiseases, setSelectedCustomDiseases] = useState<
    string[]
  >([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchActive, setSearchActive] = useState(false);

  // Add a state for saved message
  const [savedMessage, setSavedMessage] = useState("");

  // Enum options based on your schema
  const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
  const genderOptions = ["male", "female", "other"];
  const relationOptions = [
    "father",
    "mother",
    "brother",
    "sister",
    "spouse",
    "child",
    "other",
  ];

  useEffect(() => {
    if (isOpen) {
      // Reset to step 1 whenever the modal opens
      setCurrentStep(1);
      setEditingFamilyIndex(null);
      setCurrentFamilyMember({
        fullName: "",
        mobileNumber: "",
        relation: "",
        gender: "",
        age: 0,
        bloodGroup: "",
        healthProblems: [],
        remarks: "",
      });
      setSavedMessage("");
      reset({
        fullName: "",
        mobileNumber: initialData?.mobileNumber || "",
        email: "",
        gender: "",
        age: 1,
        remarks: "",
        bloodGroup: "",
        healthProblems: [],
        accountPin: initialData?.accountPin || "",
        familyMembers: [],
      }); // Reset react-hook-form state
    }
  }, [isOpen, reset, initialData]);

  const handleAddHealthProblem = () => {
    setCurrentStep(3); // Go to custom health problem step
  };

  const handleBloodGroupSelect = (group: string) => {
    setValue("bloodGroup", group, { shouldValidate: true });
  };

  const handleHealthProblemToggle = (problemId: string) => {
    const currentProblems = watch("healthProblems") || [];
    if (currentProblems.includes(problemId)) {
      setValue(
        "healthProblems",
        currentProblems.filter((p) => p !== problemId),
        { shouldValidate: true }
      );
    } else {
      setValue("healthProblems", [...currentProblems, problemId], {
        shouldValidate: true,
      });
    }
  };

  const handlePinChange = (index: number, value: string) => {
    if (value.length <= 1) {
      const currentPin = watch("accountPin") || "";
      const newPinArray = currentPin.padEnd(4, " ").split(""); // Ensure 4 characters
      newPinArray[index] = value;
      const newPin = newPinArray.join("").replace(/ /g, ""); // Remove spaces
      setValue("accountPin", newPin, { shouldValidate: true });

      // Auto-focus next input (updated for 4-digit)
      if (value && index < 3) {
        const nextInput = document.querySelector(
          `input[data-pin-index="${index + 1}"]`
        ) as HTMLInputElement;
        if (nextInput) nextInput.focus();
      }
    }
  };
  const generateRandomPin = () => {
    const pin = Math.floor(1000 + Math.random() * 9000).toString(); // 4 digits instead of 6
    setValue("accountPin", pin, { shouldValidate: true });
  };

  const addFamilyMember = () => {
    append({
      fullName: "",
      mobileNumber: "",
      relation: "",
      gender: "",
      age: 0,
      bloodGroup: "",
      healthProblems: [],
      remarks: "",
    });
  };

  const updateFamilyMember = (
    index: number,
    field: keyof FamilyMember,
    value: any
  ) => {
    update(index, { ...familyMembers[index], [field]: value });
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

  const onSave = async () => {
    const step1Fields = [
      "fullName",
      "mobileNumber",
      "email",
      "gender",
      "age",
      "remarks",
      "bloodGroup",
      "healthProblems",
      "accountPin",
    ];

    const isFormValid = await trigger(step1Fields as (keyof PatientFormData)[]);

    if (!isFormValid) {
      step1Fields.forEach((field) => {
        const error = errors[field as keyof PatientFormData];
        if (error?.message) {
          toast.error(`${field}: ${error.message}`);
        }
      });
      return;
    }

    const formData = getValues();

    const cleanedData = {
      ...formData,
      email: formData.email === "" ? undefined : formData.email,
    };

    const result = PatientFormSchema.safeParse(cleanedData);

    if (result.success) {
      if (onSubmit) {
        onSubmit(result.data);
      }
      toast.success("Patient data is valid!");
      setCurrentStep(4);
    } else {
      console.error("Validation errors:", result.error.issues);
      result.error.issues.forEach((err) => {
        toast.error(`${err.path.join(".")}: ${err.message}`);
      });
    }
  };

  const handleNext = async () => {
    if (currentStep === 1) {
      const fieldsToValidate: (keyof PatientFormData)[] = [
        "fullName",
        "mobileNumber",
        "email",
        "gender",
        "age",
        "remarks",
        "bloodGroup",
        "healthProblems",
        "accountPin",
      ];
      const isStep1Valid = await trigger(fieldsToValidate);

      if (!isStep1Valid) {
        Object.entries(errors).forEach(([field, error]) => {
          if (
            error?.message &&
            fieldsToValidate.includes(field as keyof PatientFormData)
          ) {
            toast.error(`${field}: ${error.message}`);
          }
        });
        return;
      }
      setCurrentStep(2);
    } else if (currentStep === 2) {
      const result = FamilyMemberSchema.safeParse(currentFamilyMember);
      if (result.success) {
        if (editingFamilyIndex !== null) {
          update(editingFamilyIndex, currentFamilyMember);
        } else {
          append(currentFamilyMember);
        }
        setCurrentStep(1);
        setEditingFamilyIndex(null);
        setCurrentFamilyMember({
          fullName: "",
          mobileNumber: "",
          relation: "",
          gender: "",
          age: 0,
          bloodGroup: "",
          healthProblems: [],
          remarks: "",
        });
      } else {
        result.error.issues.forEach((err) => {
          toast.error(err.message);
        });
      }
    } else if (currentStep === 3) {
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

  const handleCustomDiseaseToggle = (id: number) => {
    const strId = String(id);
    setSelectedCustomDiseases((prev) =>
      prev.includes(strId) ? prev.filter((d) => d !== strId) : [...prev, strId]
    );
  };

  const filteredDiseases = allDiseasesState.filter((d) =>
    d.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <ModalOverlay isOpen={isOpen}>
      <ModalContainer>
        {currentStep === 3 ? (
          <CustomHealthProblemModalBody>
            <ModalHeader>
              <ModalTitle>Search Symptoms</ModalTitle>
              <CloseButton onClick={onClose}>
                <AiOutlineClose />
              </CloseButton>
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
                  <AddSymptomButton onClick={handleAddNewSymptom}>
                    <AiOutlinePlus size={18} />
                    Add New Symptom
                  </AddSymptomButton>
                </NoResultsContainer>
              ) : (
                <DiseasesGrid>
                  {(searchActive && searchTerm
                    ? filteredDiseases
                    : allDiseasesState
                  ).map((problem) => {
                    const selected = selectedCustomDiseases.includes(
                      String(problem.id)
                    );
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
                            src={problem.img || NoneIcon}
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
              <BackButton onClick={() => setCurrentStep(1)}>Back</BackButton>
              <NextButton onClick={handleNext}>Save</NextButton>
            </ButtonContainer>
          </CustomHealthProblemModalBody>
        ) : currentStep === 4 ? (
          <ModalBodySuccess>
            <Image src={Success} height={140} width={140} alt="Success" />
            <ModalTitle>Patient Record Saved</ModalTitle>

            <ModalDescription>
              The patient record has been successfully saved.
            </ModalDescription>
            <ButtonGroup>
              <Button variant="outline" onClick={onClose}>
                Close
              </Button>
            </ButtonGroup>
          </ModalBodySuccess>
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
                <CloseButton onClick={onClose}>
                  <AiOutlineClose />
                </CloseButton>
              </ModalHeader>
              {currentStep === 1 ? (
                <FormGroup>
                  <FormRowOne>
                    <Label>
                      Full name
                      <Controller
                        name="fullName"
                        control={control}
                        render={({ field }) => (
                          <StyledInput placeholder="Full Name" {...field} />
                        )}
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
                        <Controller
                          name="mobileNumber"
                          control={control}
                          render={({ field }) => (
                            <InputWithFlag
                              placeholder="Mobile Number"
                              {...field}
                              maxLength={10}
                              inputMode="numeric"
                              pattern="[0-9]*"
                              onChange={(e) => {
                                const value = e.target.value.replace(/\D/g, "");
                                field.onChange(value.slice(0, 10));
                              }}
                            />
                          )}
                        />
                      </InputWithFlagWrapper>
                    </Label>
                  </FormRowOne>
                  <FormRowTwo>
                    <Label>
                      Email
                      <Controller
                        name="email"
                        control={control}
                        render={({ field }) => (
                          <StyledInput
                            placeholder="Email"
                            type="email"
                            {...field}
                          />
                        )}
                      />
                    </Label>
                    <Label>
                      Gender
                      <Controller
                        name="gender"
                        control={control}
                        render={({ field }) => (
                          <Select {...field}>
                            <option value="">Select Gender</option>
                            {genderOptions.map((option) => (
                              <option key={option} value={option}>
                                {option.charAt(0).toUpperCase() +
                                  option.slice(1)}
                              </option>
                            ))}
                          </Select>
                        )}
                      />
                    </Label>
                    <Label>
                      Age
                      <Controller
                        name="age"
                        control={control}
                        render={({ field }) => (
                          <StyledInput
                            placeholder="Age"
                            type="number"
                            {...field}
                            onChange={(e) => {
                              const value = Number(e.target.value);
                              field.onChange(value > 120 ? 120 : value);
                            }}
                          />
                        )}
                      />
                    </Label>
                  </FormRowTwo>
                  <FormRowThree>
                    <Label>
                      Remarks
                      <Controller
                        name="remarks"
                        control={control}
                        render={({ field }) => (
                          <TextArea placeholder="Remarks" rows={3} {...field} />
                        )}
                      />
                    </Label>
                  </FormRowThree>

                  <FormRowFour>
                    <Label>Blood Group</Label>
                    <BloodGroupContainer>
                      {bloodGroups.map((group) => (
                        <BloodGroupOption
                          key={group}
                          selected={watch("bloodGroup") === group}
                          onClick={() => handleBloodGroupSelect(group)}
                          type="button"
                          style={{
                            border:
                              watch("bloodGroup") === group
                                ? "1.5px solid var(--color-primary, #7c3aed)"
                                : "",
                            background:
                              watch("bloodGroup") === group
                                ? "var(--color-foundation, #f5f3ff)"
                                : "",
                            color:
                              watch("bloodGroup") === group
                                ? "var(--color-primary, #7c3aed)"
                                : "",
                          }}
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
                            onClick={() =>
                              handleHealthProblemToggle(problem.id)
                            }
                            style={{
                              alignItems: "center",
                              cursor: "pointer",
                              flex: "0 0 auto",
                            }}
                          >
                            <div
                              style={{
                                borderRadius: "50%",
                                background: (
                                  watch("healthProblems") || []
                                ).includes(problem.id)
                                  ? "#F2EFF6"
                                  : "#fff",
                                border: (
                                  watch("healthProblems") || []
                                ).includes(problem.id)
                                  ? "2px solid var(--color-primary)"
                                  : "2px solid transparent",

                                transition: "all 0.2s",
                                boxShadow: (
                                  watch("healthProblems") || []
                                ).includes(problem.id)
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
                              selected={(
                                watch("healthProblems") || []
                              ).includes(problem.id)}
                              style={{
                                color: (watch("healthProblems") || []).includes(
                                  problem.id
                                )
                                  ? "var(--color-primary, #7c3aed)"
                                  : "#666",
                                fontWeight: (
                                  watch("healthProblems") || []
                                ).includes(problem.id)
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
                    {familyMembers.length > 0 && (
                      <FamilyCardContainer style={{ marginBottom: 8 }}>
                        {familyMembers.map((member, idx) => (
                          <FamilyMemberCard
                            key={member.id}
                            style={{ cursor: "pointer" }}
                            onClick={() => {
                              setEditingFamilyIndex(idx);
                              setCurrentFamilyMember({
                                ...member,
                                healthProblems: [
                                  ...(member.healthProblems ?? []),
                                ],
                              });
                              setCurrentStep(2);
                            }}
                          >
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
                        setCurrentFamilyMember({
                          fullName: "",
                          mobileNumber: "",
                          relation: "",
                          gender: "",
                          age: 0,
                          bloodGroup: "",
                          healthProblems: [],
                          remarks: "",
                        });
                        setCurrentStep(2);
                      }}
                    >
                      <Image
                        src={FamilyIcon}
                        alt="Add"
                        width={12}
                        height={12}
                      />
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
                        <StyledInput
                          placeholder="Full Name"
                          value={currentFamilyMember.fullName}
                          onChange={(e) =>
                            setCurrentFamilyMember({
                              ...currentFamilyMember,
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
                            maxLength={10}
                            value={currentFamilyMember.mobileNumber}
                            inputMode="numeric"
                            pattern="[0-9]*"
                            onChange={(e) => {
                              const value = e.target.value.replace(/\D/g, ""); // Remove non-digits
                              setCurrentFamilyMember({
                                ...currentFamilyMember,
                                mobileNumber: value.slice(0, 10),
                              });
                            }}
                          />
                        </InputWithFlagWrapper>
                      </Label>
                    </FormRowOne>
                    <FormRowTwo>
                      <Label>
                        Relation
                        <Select
                          value={currentFamilyMember.relation}
                          onChange={(e) =>
                            setCurrentFamilyMember({
                              ...currentFamilyMember,
                              relation: e.target.value,
                            })
                          }
                        >
                          <option value="">Select Relation</option>
                          {relationOptions.map((option) => (
                            <option key={option} value={option}>
                              {option.charAt(0).toUpperCase() + option.slice(1)}
                            </option>
                          ))}
                        </Select>
                      </Label>
                      <Label>
                        Gender
                        <Select
                          value={currentFamilyMember.gender}
                          onChange={(e) =>
                            setCurrentFamilyMember({
                              ...currentFamilyMember,
                              gender: e.target.value,
                            })
                          }
                        >
                          <option value="">Select Gender</option>
                          {genderOptions.map((option) => (
                            <option key={option} value={option}>
                              {option.charAt(0).toUpperCase() + option.slice(1)}
                            </option>
                          ))}
                        </Select>
                      </Label>
                      <Label>
                        Age
                        <StyledInput
                          placeholder="Age"
                          type="number"
                          value={currentFamilyMember.age}
                          onChange={(e) => {
                            const value = Number(e.target.value);
                            setCurrentFamilyMember({
                              ...currentFamilyMember,
                              age: value > 120 ? 120 : value,
                            });
                          }}
                        />{" "}
                      </Label>
                    </FormRowTwo>
                    <FormRowThree>
                      <Label>
                        Remarks
                        <TextArea
                          placeholder="Remarks"
                          rows={3}
                          value={currentFamilyMember.remarks || ""}
                          onChange={(e) =>
                            setCurrentFamilyMember({
                              ...currentFamilyMember,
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
                            selected={currentFamilyMember.bloodGroup === group}
                            onClick={() =>
                              setCurrentFamilyMember({
                                ...currentFamilyMember,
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
                                const selected = (
                                  currentFamilyMember.healthProblems ?? []
                                ).includes(problem.id);
                                setCurrentFamilyMember({
                                  ...currentFamilyMember,
                                  healthProblems: selected
                                    ? (
                                        currentFamilyMember.healthProblems ?? []
                                      ).filter((p) => p !== problem.id)
                                    : [
                                        ...(currentFamilyMember.healthProblems ??
                                          []),
                                        problem.id,
                                      ],
                                });
                              }}
                            >
                              <div
                                style={{
                                  borderRadius: "50%",
                                  background: (
                                    currentFamilyMember.healthProblems ?? []
                                  ).includes(problem.id)
                                    ? "#F2EFF6"
                                    : "#fff",
                                  border: (
                                    currentFamilyMember.healthProblems ?? []
                                  ).includes(problem.id)
                                    ? "2px solid var(--color-primary)"
                                    : "2px solid transparent",
                                  transition: "all 0.2s",
                                  boxShadow: (
                                    currentFamilyMember.healthProblems ?? []
                                  ).includes(problem.id)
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
                                selected={(
                                  currentFamilyMember.healthProblems ?? []
                                ).includes(problem.id)}
                                style={{
                                  color: (
                                    currentFamilyMember.healthProblems ?? []
                                  ).includes(problem.id)
                                    ? "var(--color-primary, #7c3aed)"
                                    : "#666",
                                  fontWeight: (
                                    currentFamilyMember.healthProblems ?? []
                                  ).includes(problem.id)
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
                      <GeneratePinButton
                        onClick={generateRandomPin}
                        type="button"
                      >
                        Generate Pin
                      </GeneratePinButton>
                    </div>
                  </TopRow>

                  <PinInputContainer>
                    {[0, 1, 2, 3].map(
                      (
                        index // Correctly 4 inputs for 4-digit PIN
                      ) => (
                        <PinInput
                          key={index}
                          type="number"
                          maxLength={1}
                          value={watch("accountPin")[index] || ""}
                          onChange={(e) =>
                            handlePinChange(index, e.target.value)
                          }
                          data-pin-index={index}
                        />
                      )
                    )}
                  </PinInputContainer>
                </FormGroup>
              </ModalBody>
            )}
            <ButtonContainer>
              <BackButton onClick={handleBack}>
                {currentStep === 1 ? "Cancel" : "Back"}
              </BackButton>
              {currentStep === 1 && (
                <NextButton onClick={onSave}>Save</NextButton>
              )}
              {currentStep === 2 && (
                <NextButton onClick={handleNext}>Save Family Member</NextButton>
              )}
            </ButtonContainer>
          </>
        )}
      </ModalContainer>
    </ModalOverlay>,
    document.body
  );
};

export default NewPatientForm;
