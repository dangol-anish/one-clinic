import {
  FamilyMember,
  FamilyMemberSchema,
  PatientFormData,
  PatientFormSchema,
} from "@/app/form/patientValidators";
import {
  addHealthProblem,
  getHealthProblems,
} from "@/app/services/healthProblemService";
import { submitPatient } from "@/app/store/slices/patientSlice";
import { AppDispatch, RootState } from "@/app/store/store";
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
import styled from "@emotion/styled";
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
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import AddAppointmentModal from "../admin/appointment/AddAppointmentModal";

interface HealthProblem {
  id: number;
  label: string;
  img: string | null;
}

interface AddPatientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: (patientData: PatientFormData) => void;
  onPatientAdded?: () => void;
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

  max-width: 520px;
  min-width: 40%;
  min-height: 20vh;
  max-height: 90vh;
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
  border-radius: 16px;
  padding-bottom: 24px;
  padding: 12px;
  width: 100%;

  padding-bottom: 0;
  overflow-y: auto;
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */

  &::-webkit-scrollbar {
    display: none; /* Chrome, Safari, Opera*/
  }
`;

const CustomModalBody = styled.div`
  border-radius: 16px;
  padding-bottom: 24px;
  padding: 12px 12px;
  margin-top: 12px;
  width: 100%;
  min-height: 300px;

  max-height: 300px;
  background: white;
`;

const ModalBodySuccess = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1em;
  justify-content: center;
  align-items: center;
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
  margin-bottom: 1em;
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

  /* Hide number input spinner arrows */
  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  /* Firefox */
  &[type="number"] {
    -moz-appearance: textfield;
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
  gap: 1em;
  margin-top: 12px;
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

const NextButton = styled.button<{ variant?: "primary" | "outline" }>`
  padding: 6px 24px;
  border-radius: 12px;
  font-size: 14px;
  cursor: pointer;

  background: ${({ variant }) =>
    variant === "outline" ? "white" : "var(--color-primary)"};
  color: ${({ variant }) =>
    variant === "outline" ? "var(--color-primary)" : "white"};
  border: 1px solid var(--color-primary);

  &:hover {
    background: ${({ variant }) =>
      variant === "outline" ? "var(--color-primary)" : "white"};
    color: ${({ variant }) =>
      variant === "outline" ? "white" : "var(--color-primary)"};
  }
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

const SearchBarContainer = styled.div`
  display: flex;
  align-items: center;

  border: 1px solid var(--stroke);
  border-radius: 12px;

  width: 100%;
  background: white;
`;

const SearchInput = styled.input`
  flex: 1;
  border: none;
  outline: none;

  font-size: 14px;
  border-radius: 12px 0 0 12px;
  background: transparent;
`;

const SearchButton = styled.button`
  background: var(--color-primary);
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 0 12px 12px 0;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;

  &:hover {
    opacity: 0.9;
  }
`;

const SearchIconWrapper = styled.div`
  display: flex;
  align-items: center;
  padding: 0 8px;
  color: #7e7e7e;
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

const CustomHealthProblemModalBody = styled.div`
  border-radius: 16px;
  min-height: 180px;
  min-width: 540px;
  width: 100%; // <-- Add this line to ensure full width
  display: flex;
  flex-direction: column;
`;

const DiseasesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  grid-auto-rows: minmax(60px, auto);
  gap: 12px;
  width: 100%;
  max-height: 240px;
  overflow-y: auto;
  padding: 8px 0;
`;

const TickIconWrapper = styled.div`
  position: absolute;
  top: -6px;
  right: -6px;
  background: var(--color-highlight);
  border-radius: 50%;

  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  z-index: 2;
`;

const NoResultsContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 160px;
  padding: 24px 0;
  width: 100%;
  text-align: center;
  gap: 12px;
`;

const NoResultsIcon = styled.div`
  margin-bottom: 8px;
`;

const AddSymptomButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  background: white;
  border: 1px solid var(--color-primary);
  color: var(--color-primary);

  border-radius: 12px;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: var(--color-primary);
    color: white;
  }
`;

const ModalDescription = styled.p`
  font-size: 14px;
`;
const ButtonGroup = styled.div`
  display: flex;
  gap: 12px;
`;
const Button = styled.button<{ variant?: "primary" | "outline" }>`
  padding: 6px 24px;
  border-radius: 12px;
  font-size: 14px;
  cursor: pointer;

  background: ${({ variant }) =>
    variant === "outline" ? "white" : "var(--color-primary)"};
  color: ${({ variant }) =>
    variant === "outline" ? "var(--color-primary)" : "white"};
  border: 1px solid var(--color-primary);

  &:hover {
    background: ${({ variant }) =>
      variant === "outline" ? "var(--color-primary)" : "white"};
    color: ${({ variant }) =>
      variant === "outline" ? "white" : "var(--color-primary)"};
  }
`;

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

const AddPatientModal: React.FC<AddPatientModalProps> = ({
  isOpen,
  onClose,
  onPatientAdded,
}) => {
  const [allDiseases, setAllDiseases] = useState<HealthProblem[]>([]);

  useEffect(() => {
    if (isOpen) {
      const fetchHealthProblems = async () => {
        const problems = await getHealthProblems();
        setAllDiseases(problems);
      };
      fetchHealthProblems();
    }
  }, [isOpen]);

  const handleAddNewSymptom = async () => {
    if (searchTerm) {
      const addedSymptom = await addHealthProblem(searchTerm);
      if (addedSymptom) {
        setAllDiseases((prev) => [...prev, addedSymptom]);
        setSearchTerm("");
        setSearchActive(false);
      }
    }
  };

  const dispatch = useDispatch<AppDispatch>();

  const clinic = useSelector((state: RootState) => state.clinic.clinic);

  const clinicId = clinic?.data.id;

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
      mobileNumber: "",
      email: "", // Keep as empty string for optional email
      gender: "",
      age: 1, // Changed from 0 to 1 to meet min requirement
      remarks: "",
      bloodGroup: "",
      healthProblems: [],
      accountPin: "",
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
      reset(); // Reset react-hook-form state
    }
  }, [isOpen, reset]);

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

  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);

  const handleScheduleClick = () => {
    setIsAppointmentModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsAppointmentModalOpen(false);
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
    // Only validate step 1 fields (exclude familyMembers)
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

    const isFormValid = await trigger(step1Fields);

    if (!isFormValid) {
      // Show specific field errors for step 1 only
      step1Fields.forEach((field) => {
        const error = errors[field as keyof PatientFormData];
        if (error?.message) {
          toast.error(`${field}: ${error.message}`);
        }
      });
      return;
    }

    const formData = getValues();

    // Clean up email field - convert empty string to undefined for optional field
    const cleanedData = {
      ...formData,
      email: formData.email === "" ? undefined : formData.email,
    };

    const result = PatientFormSchema.safeParse(cleanedData);

    if (result.success) {
      const patientDataWithClinic = {
        ...result.data,
        clinicId: clinicId,
      };
      try {
        await dispatch(submitPatient(patientDataWithClinic)).unwrap();
        toast.success("Patient added successfully!");
        setCurrentStep(4);
        if (onPatientAdded) {
          onPatientAdded();
        }
      } catch (error: any) {
        toast.error("Failed to add patient. Duplicate mobile number or email.");
      }
    } else {
      console.error("Validation errors:", result.error.errors);
      result.error.errors.forEach((err) => {
        toast.error(`${err.path.join(".")}: ${err.message}`);
      });
    }
  };
  // const onSave = async () => {
  //   // First trigger form validation
  //   const isFormValid = await trigger();

  //   if (!isFormValid) {
  //     // Show specific field errors
  //     Object.entries(errors).forEach(([field, error]) => {
  //       if (error?.message) {
  //         toast.error(`${field}: ${error.message}`);
  //       }
  //     });
  //     return;
  //   }

  //   const formData = getValues();

  //   // Clean up email field - convert empty string to undefined for optional field
  //   const cleanedData = {
  //     ...formData,
  //     email: formData.email === "" ? undefined : formData.email,
  //   };

  //   const result = PatientFormSchema.safeParse(cleanedData);

  //   if (result.success) {
  //     const patientDataWithClinic = {
  //       ...result.data,
  //       clinicId: clinicId,
  //     };
  //     dispatch(submitPatient(patientDataWithClinic));
  //     toast.success("Patient added successfully!");
  //     setCurrentStep(4);
  //     if (onPatientAdded) {
  //       onPatientAdded();
  //     }
  //   } else {
  //     console.error("Validation errors:", result.error.errors);
  //     result.error.errors.forEach((err) => {
  //       toast.error(`${err.path.join(".")}: ${err.message}`);
  //     });
  //   }
  // };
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
        // Save family member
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
        result.error.errors.forEach((err) => {
          toast.error(err.message);
        });
      }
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

  if (!isOpen) return null;

  return (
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
                    {/* You can replace this with your own SVG or image */}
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
                    : allDiseases
                  ).map((problem) => {
                    const selected = selectedCustomDiseases.includes(
                      problem.id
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
              Do you want to create an appointment for this patient now?
            </ModalDescription>
            <ButtonGroup>
              <Button variant="outline" onClick={onClose}>
                Not Now
              </Button>
              <Button onClick={handleScheduleClick}>
                Schedule Appointment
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
                          <Input placeholder="Full Name" {...field} />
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
                          <Input placeholder="Email" type="email" {...field} />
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
                          <Input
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
                          style={
                            watch("bloodGroup") === group
                              ? {
                                  border:
                                    "1.5px solid var(--color-primary, #7c3aed)",
                                  background:
                                    "var(--color-foundation, #f5f3ff)",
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
                                healthProblems: [...member.healthProblems],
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
                        <Input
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
                        <Input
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
                                const selected =
                                  currentFamilyMember.healthProblems.includes(
                                    problem.id
                                  );
                                setCurrentFamilyMember({
                                  ...currentFamilyMember,
                                  healthProblems: selected
                                    ? currentFamilyMember.healthProblems.filter(
                                        (p) => p !== problem.id
                                      )
                                    : [
                                        ...currentFamilyMember.healthProblems,
                                        problem.id,
                                      ],
                                });
                              }}
                            >
                              <div
                                style={{
                                  borderRadius: "50%",
                                  background:
                                    currentFamilyMember.healthProblems.includes(
                                      problem.id
                                    )
                                      ? "#F2EFF6"
                                      : "#fff",
                                  border:
                                    currentFamilyMember.healthProblems.includes(
                                      problem.id
                                    )
                                      ? "2px solid var(--color-primary)"
                                      : "2px solid transparent",
                                  transition: "all 0.2s",
                                  boxShadow:
                                    currentFamilyMember.healthProblems.includes(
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
                                selected={currentFamilyMember.healthProblems.includes(
                                  problem.id
                                )}
                                style={{
                                  color:
                                    currentFamilyMember.healthProblems.includes(
                                      problem.id
                                    )
                                      ? "var(--color-primary, #7c3aed)"
                                      : "#666",
                                  fontWeight:
                                    currentFamilyMember.healthProblems.includes(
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
      <AddAppointmentModal
        isOpen={isAppointmentModalOpen}
        onClose={handleCloseModal}
        patientId="12345"
        patientName="John Doe"
      />
    </ModalOverlay>
  );
};

export default AddPatientModal;
