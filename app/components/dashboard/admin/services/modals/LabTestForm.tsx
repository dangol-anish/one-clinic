import ProcedureFive from "@/public/dashboard/services/form/ProcedureFive.svg";
import ProcedureFour from "@/public/dashboard/services/form/ProcedureFour.svg";
import ProcedureOne from "@/public/dashboard/services/form/ProcedureOne.svg";
import ProcedureThree from "@/public/dashboard/services/form/ProcedureThree.svg";
import ProcedureTwo from "@/public/dashboard/services/form/ProcedureTwo.svg";
import styled from "@emotion/styled";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store/store";
import { addLabTest, editLabTest, fetchMarketplaceItems } from "@/app/store/slices/serviceSlice";
import { useForm } from "react-hook-form";
import { AiOutlineCheck, AiOutlinePlus, AiOutlineSearch } from "react-icons/ai";
import { IoIosAdd } from "react-icons/io";
import HealthOne from "@/public/dashboard/patient/patient-details/HealthOne.svg";
import HealthTwo from "@/public/dashboard/patient/patient-details/HealthTwo.svg";
import HealthThree from "@/public/dashboard/patient/patient-details/HealthThree.svg";
import HealthFour from "@/public/dashboard/patient/patient-details/HealthFour.svg";
import ProfileIcon from "@/public/dashboard/patient/patient-details/ProfileIcon.svg";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { getAvatarSrc } from "@/app/utils/imageUtils";

interface LabTestFormProps {
  currentStep: number;
  onNext: (data: any) => void;
  onSubmit: (data: any) => void;
  setCurrentStep: (step: number) => void;
  onShowLabTestPreview: (data: any) => void; // New prop to handle showing preview
  initialData?: LabTestFormData;
  isEditing?: boolean;
  labTestId?: string;
}

type LabTestFormData = {
  testName: string;
  description: string;
  department: string[];
  testStatus: boolean;
  sampleType: string[];
  healthProblems: string[];
  testCost: number;
  resultEstimate: number | string;
  prescription: boolean;
  availability: "Home" | "Clinic";
  vat: number;
  vatIncluded: boolean;
  images: string[];
  guidelines: string[];
  features: string[];
  parameters: string[];
  preProcedure: string[];
  postProcedure: string[];
  afterCare?: string;
  timeSlots: string[];
};

const steps = [
  { title: "Basic Info" },
  { title: "Pricing" },
  { title: "Parameters" },
];

const availableDoctors = [
  {
    name: "Dr. Smith",
    img: ProcedureOne,
  },
  {
    name: "Dr. Jane",
    img: ProcedureTwo,
  },
  {
    name: "Dr. Alex",
    img: ProcedureThree,
  },
  {
    name: "Dr. Maria",
    img: ProcedureFour,
  },
  {
    name: "Dr. Lee",
    img: ProcedureFive,
  },
];

// All your existing styled components remain the same...
const DoctorsList = styled.div`
  display: flex;
  flex-wrap: wrap;
`;

const DoctorCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100px;
  text-align: center;
`;

const DoctorName = styled.span`
  margin-top: 8px;
  font-size: 14px;
  font-weight: 500;
  color: #342945;
`;

const Container = styled.div`
  width: 100%;
`;

const StepHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: white;
  padding: 1em;
`;

const StepItem = styled.div<{ active: boolean; completed: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  color: ${({ active, completed }) =>
    active || completed ? "var(--color-primary)" : "#c0bfc7"};
  font-weight: ${({ active }) => (active ? "700" : "600")};
  font-size: 12px;
`;

const StepCircle = styled.div<{ active: boolean; completed: boolean }>`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid
    ${({ active, completed }) =>
      active || completed ? "var(--color-primary)" : "#c0bfc7"};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
  background: #fff;
  color: ${({ active, completed }) =>
    active || completed ? "var(--color-primary)" : "#c0bfc7"};
`;

const StepLine = styled.div<{ completed: boolean }>`
  flex: 1;
  height: 2px;
  background: ${({ completed }) =>
    completed ? "var(--color-primary)" : "#c0bfc7"};
  margin: 0 8px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 0.5em;
  background: white;
  padding: 1rem;
  border-bottom-left-radius: 16px;
  border-bottom-right-radius: 16px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
`;

const FormRow = styled.div`
  display: flex;
  flex: 1;
  gap: 1em;
`;

const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
`;

const Label = styled.label`
  color: var(--Primary-Text, #342945);
  font-family: Urbanist;
  font-size: 14px;
  font-weight: 400;
  line-height: 140%;
`;

const FormField = styled.input`
  padding: 0.5rem;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  font-size: 14px;
  width: 100%;
  &:focus {
    outline: none;
    box-shadow: none;
    border-color: var(--stroke);
  }
  &:focus-visible {
    outline: none;
    box-shadow: none;
  }
`;

const SearchRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1em;

  justify-content: center;
  height: 40px;
`;

const SearchRowNew = styled.div`
  display: flex;
  align-items: center;
  gap: 1em;

  justify-content: space-between;
  height: 40px;
`;

const SearchInputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  min-width: 200px;
`;

const MiddleWrapper = styled.label``;
const ToggleSpaceWrapper = styled.label`
  width: 25%;

  display: flex;
  justify-content: flex-end;
`;

const SearchInputWrapperFull = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
`;

const SearchIcon = styled(AiOutlineSearch)`
  position: absolute;
  left: 10px;
  color: #999;
`;

const SearchInput = styled.input`
  padding: 0.5rem 2.5rem 0.5rem 2rem;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  font-size: 14px;
  width: 100%;
  &:focus {
    outline: none;
    box-shadow: none;
    border-color: var(--stroke);
  }
  &:focus-visible {
    outline: none;
    box-shadow: none;
  }
`;

const PlusIcon = styled(AiOutlinePlus)`
  position: absolute;
  right: 10px;
  cursor: pointer;
  color: var(--color-primary);
`;

const ToggleWrapper = styled.label`
  position: relative;
  display: inline-block;
  width: 50px;
  height: 26px;
`;

const ToggleContainer = styled.label`
  display: flex;
  gap: 1em;
  align-items: center;
  padding-top: 1em;
`;

const ToggleText = styled.label``;

const TextArea = styled.textarea`
  padding: 0.5rem;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  font-size: 14px;
  resize: vertical;
  min-height: 120px;
  &:focus {
    outline: none;
    box-shadow: none;
    border-color: var(--stroke);
  }
  &:focus-visible {
    outline: none;
    box-shadow: none;
  }
`;

const ToggleCheckbox = styled.input`
  opacity: 0;
  width: 0;
  height: 0;

  &:checked + span {
    background-color: var(--color-primary);
  }

  &:checked + span:before {
    transform: translateX(24px);
  }
`;

const Slider = styled.span`
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  transition: 0.4s;
  border-radius: 34px;

  &:before {
    position: absolute;
    content: "";
    height: 20px;
    width: 20px;
    left: 3px;
    bottom: 3px;
    background-color: white;
    transition: 0.4s;
    border-radius: 50%;
  }
`;

const BadgeContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

const ScrollableBadgeContainer = styled.div`
  display: flex;
  gap: 8px;
  overflow-x: auto;
  overflow-y: hidden; /* Prevent vertical scroll */
  width: 520px; /* or set a fixed width like 300px */
  max-width: 100%; /* ensures it doesn’t exceed parent width */
  padding-bottom: 4px; /* optional: space for scrollbar */
  white-space: nowrap; /* prevents wrapping */

  /* Optional: hide default scrollbar for a cleaner look */
  &::-webkit-scrollbar {
    height: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.2);
    border-radius: 3px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
`;

const Badge = styled.span`
  background: var(--foundation);
  color: var(--color-primary);
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
`;

const SelectableBadge = styled(Badge)<{ selected: boolean }>`
  cursor: pointer;
  background: white;
  color: ${({ selected }) => (selected ? "var(--color-primary)" : "#8B8B8B")};
  border: ${({ selected }) =>
    selected ? "1px solid var(--color-primary)" : "1px solid #8B8B8B"};
  background: ${({ selected }) =>
    selected ? "var(--foundation)" : "1px solid #8B8B8B"};
  transition: 0.2s;
  user-select: none;
  min-width: 120px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000; /* Add high z-index to ensure it appears on top */
`;

const ModalContent = styled.div`
  background: white;
  padding: 1rem;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 300px;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  justify-content: flex-end;
`;

const Button = styled.button<{ variant: "primary" | "outline" }>`
  padding: 8px 16px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  border: 1px solid var(--color-primary);
  background-color: ${(props) =>
    props.variant === "primary" ? "var(--color-primary)" : "white"};
  color: ${(props) =>
    props.variant === "primary" ? "white" : "var(--color-primary)"};
`;

const UploadBox = styled.label`
  border-radius: 7.796px;
  border: 1px dashed var(--Highlight, #f59080);
  background: #fff8f2;
  margin-bottom: 0.5em;
  color: var(--Dark-Secondary-Text, #7e7e7e);
  text-align: center;
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 230px;
  height: 150px;
  cursor: pointer;
`;

const BottomTextContainer = styled.div``;
const BottomButtonContainer = styled.div`
  padding-top: 1em;
`;

const UploadLabel = styled.div`
  font-size: 14px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const AddContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding-bottom: 1em;
`;

const FormContent = styled.div`
  max-height: 400px;
  overflow-y: auto;
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
  &::-webkit-scrollbar {
    display: none; /* Chrome, Safari, Opera */
  }
  padding-right: 8px;
  display: flex;
  flex-direction: column;
  gap: 1em;
`;

const HealthProblemRow = styled.div``;

const HealthProblemTitle = styled.div`
  display: flex;
`;

const HealthProblemRowInner = styled.div`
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
  padding-bottom: 0;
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
`;

const HealthIconLabel = styled.span<{ isSelected: boolean }>`
  font-size: 12px;
  color: ${(props) =>
    props.isSelected ? "var(--color-primary)" : "var(--text-secondary)"};
  font-weight: ${(props) => (props.isSelected ? "600" : "400")};
`;

const SelectableBadgesContainer = styled.div`
  display: flex;
  gap: 8px;

  height: 40px;
`;

const SelectableBadgeOption = styled(SelectableBadge)<{ selected: boolean }>`
  min-width: 105px;
  padding: 6px 12px;
  text-align: center;
`;

const LabTestForm: React.FC<LabTestFormProps> = ({
  currentStep,
  onNext,
  onSubmit,
  setCurrentStep,
  onShowLabTestPreview, // New prop
  initialData,
  isEditing,
  labTestId,
}) => {
  const { register, handleSubmit, getValues, setValue, watch, reset, trigger, setError, clearErrors, formState: { errors } } =
    useForm<LabTestFormData>({
      defaultValues: {
        testName: "",
        description: "",
        department: [],
        testStatus: true,
        sampleType: [],
        healthProblems: [],
        testCost: 0,
        resultEstimate: 0,
        prescription: false,
        availability: "Home",
        vat: 0,
        vatIncluded: false,
        images: [],
        guidelines: [],
        features: [],
        parameters: [],
        preProcedure: [],
        postProcedure: [],
        timeSlots: [],
      },
    });

  const onError = (errors: any) => {
    for (const key in errors) {
      if (errors[key]?.message) {
        toast.error(errors[key].message);
      }
    }
  };
  const dispatch: AppDispatch = useDispatch();
  const clinicId = useSelector(
    (state: RootState) => state.clinic.clinic?.data.id
  );
  const [categories, setCategories] = useState<string[]>([
    "Cardiology",
    "Neurology",
  ]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [departmentSearch, setDepartmentSearch] = useState("");
  const [sampleTypeInput, setSampleTypeInput] = useState("");
  const [parametersInput, setParametersInput] = useState("");
  const [preProcedureInput, setPreProcedureInput] = useState("");
  const [postProcedureInput, setPostProcedureInput] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [serviceToggle, setServiceToggle] = useState<boolean>(true); // testStatus
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [selectedHealthProblems, setSelectedHealthProblems] = useState<
    string[]
  >([]);
  const [prescriptionToggle, setPrescriptionToggle] = useState<boolean>(false);
  const [vatIncludedToggle, setVatIncludedToggle] = useState<boolean>(false);
  const [selectedLocation, setSelectedLocation] = useState<"Home" | "Clinic">(
    "Home"
  );
  const [timeSlotInput, setTimeSlotInput] = useState("");

  // State to store all form data
  const [formData, setFormData] = useState<any>({});

  // Map labels to ids (fallback if initialData.healthProblems are labels)
  const healthProblemLabelToId: Record<string, string> = {
    Fever: "fever",
    Digestion: "digestion",
    Skin: "skin",
    "Joint Pain": "jointPain",
  };

  // Prefill when editing
  useEffect(() => {
    if (initialData) {
      reset(initialData);

      setSelectedCategories(initialData.department || []);
      setServiceToggle(initialData.testStatus ?? true);
      setSelectedGuidelines(initialData.guidelines || []);
      setPrescriptionToggle(initialData.prescription ?? false);
      setVatIncludedToggle(initialData.vatIncluded ?? false);
      setSelectedLocation((initialData.availability as any) || "Home");

      if (Array.isArray(initialData.healthProblems)) {
        const ids = initialData.healthProblems.map((hp) =>
          healthProblemLabelToId[hp] ? healthProblemLabelToId[hp] : hp
        );
        setSelectedHealthProblems(ids);
      }

      if (initialData.features && initialData.features.length > 0) {
        setValue("afterCare", initialData.features.join("\n"));
      }
      if (initialData.preProcedure) {
        setValue("preProcedure", initialData.preProcedure);
      }
      if (initialData.postProcedure) {
        setValue("postProcedure", initialData.postProcedure);
      }
      if (initialData.timeSlots) {
        setValue("timeSlots", initialData.timeSlots);
      }
    }
  }, [initialData, reset, setValue]);

  // Images handling (base64), matching ProductForm behavior but without visual change
  const toBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const base64Promises = files.map((file) => toBase64(file));
      const newBase64Images = await Promise.all(base64Promises);
      const currentImages = watch("images") || [];
      setValue("images", [...currentImages, ...newBase64Images]);
    }
  };
  const handleAddCategory = () => {
    if (newCategory && !categories.includes(newCategory)) {
      setCategories([...categories, newCategory]);
    }
    setShowModal(false);
    setNewCategory("");
  };

  const handleSelectCategory = (value: string) => {
    if (!selectedCategories.includes(value)) {
      setSelectedCategories([...selectedCategories, value]);
    }
    setDepartmentSearch("");
  };

  const healthProblems = [
    { id: "fever", label: "Fever", icon: HealthOne },
    { id: "digestion", label: "Digestion", icon: HealthTwo },
    { id: "skin", label: "Skin", icon: HealthThree },
    { id: "jointPain", label: "Joint Pain", icon: HealthFour },
  ];

  const [guidelines, setGuidelines] = useState([
    "Pre and Post Care",
    "Post-Procedure",
    "Dos and Donts",
  ]);
  const [selectedGuidelines, setSelectedGuidelines] = useState<string[]>([]);

  const filteredCategories = categories.filter((c) =>
    c.toLowerCase().includes(departmentSearch.toLowerCase())
  );
  const filteredSampleTypes = categories.filter((c) =>
    c.toLowerCase().includes(sampleTypeInput.toLowerCase())
  );

  const locationOptions: ("Home" | "Clinic")[] = ["Home", "Clinic"];

  const toggleGuideline = (guideline: string) => {
    if (selectedGuidelines.includes(guideline)) {
      setSelectedGuidelines(selectedGuidelines.filter((g) => g !== guideline));
    } else {
      setSelectedGuidelines([...selectedGuidelines, guideline]);
    }
  };

  const removeCategory = (categoryToRemove: string) => {
    setSelectedCategories(
      selectedCategories.filter((cat) => cat !== categoryToRemove)
    );
  };

  const handleDepartmentAdd = () => {
    if (
      departmentSearch.trim() &&
      !selectedCategories.includes(departmentSearch.trim())
    ) {
      setSelectedCategories([...selectedCategories, departmentSearch.trim()]);
      setDepartmentSearch("");
    }
  };

  const handleDepartmentKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleDepartmentAdd();
    }
  };

  const handleSampleTypeAdd = () => {
    const current = (watch("sampleType") || []) as string[];
    if (sampleTypeInput.trim() && !current.includes(sampleTypeInput.trim())) {
      setValue("sampleType", [...current, sampleTypeInput.trim()]);
      setSampleTypeInput("");
    }
  };

  const handleSampleTypeKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSampleTypeAdd();
    }
  };

  const removeSampleType = (value: string) => {
    const current = (watch("sampleType") || []) as string[];
    setValue(
      "sampleType",
      current.filter((v) => v !== value)
    );
  };

  const handleParametersAdd = () => {
    const current = (watch("parameters") || []) as string[];
    if (parametersInput.trim() && !current.includes(parametersInput.trim())) {
      setValue("parameters", [...current, parametersInput.trim()]);
      setParametersInput("");
    }
  };

  const handleParametersKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleParametersAdd();
    }
  };

  const removeParameter = (value: string) => {
    const current = (watch("parameters") || []) as string[];
    setValue(
      "parameters",
      current.filter((v) => v !== value)
    );
  };

  const handlePreProcedureAdd = () => {
    const current = (watch("preProcedure") || []) as string[];
    if (
      preProcedureInput.trim() &&
      !current.includes(preProcedureInput.trim())
    ) {
      setValue("preProcedure", [...current, preProcedureInput.trim()]);
      setPreProcedureInput("");
    }
  };

  const handlePreProcedureKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handlePreProcedureAdd();
    }
  };

  const removePreProcedure = (value: string) => {
    const current = (watch("preProcedure") || []) as string[];
    setValue(
      "preProcedure",
      current.filter((v) => v !== value)
    );
  };

  const handlePostProcedureAdd = () => {
    const current = (watch("postProcedure") || []) as string[];
    if (
      postProcedureInput.trim() &&
      !current.includes(postProcedureInput.trim())
    ) {
      setValue("postProcedure", [...current, postProcedureInput.trim()]);
      setPostProcedureInput("");
    }
  };

  const handlePostProcedureKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handlePostProcedureAdd();
    }
  };

  const removePostProcedure = (value: string) => {
    const current = (watch("postProcedure") || []) as string[];
    setValue(
      "postProcedure",
      current.filter((v) => v !== value)
    );
  };

      const handleNextStep = (data: any) => {
      const stepData = {
        ...data,
        department: selectedCategories,
        testStatus: serviceToggle,
        guidelines: selectedGuidelines,
        prescription: prescriptionToggle,
        vatIncluded: vatIncludedToggle,
        availability: selectedLocation,
        sampleType: (watch("sampleType") || []) as string[],
        features: (watch("features") || []) as string[],
        parameters: (watch("parameters") || []) as string[],
        healthProblems: selectedHealthProblems,
        timeSlots: (watch("timeSlots") || []) as string[],
      };
  
      const healthProblems = [
        { id: "fever", label: "Fever", icon: HealthOne },
        { id: "digestion", label: "Digestion", icon: HealthTwo },
        { id: "skin", label: "Skin", icon: HealthThree },
        { id: "jointPain", label: "Joint Pain", icon: HealthFour },
      ];
  
      // Store the current step data
      setFormData((prev: any) => ({ ...prev, ...stepData }));
  
      onNext(stepData);
    };
  
    const handleFinalSubmit = (data: any) => {
      console.log("handleFinalSubmit called!", data); // used for preview
  
      // Use the chip-added arrays directly from form state
      const preProcedure = ((watch("preProcedure") || []) as string[]).slice();
      const postProcedure = ((watch("postProcedure") || []) as string[]).slice();
  
      // Optionally map features from multi-line After Care textarea
      const featuresFromAfterCare = (
        data.afterCare
          ? (data.afterCare as string)
              .split("\n")
              .map((s: string) => s.trim())
              .filter(Boolean)
          : []
      ) as string[];
  
      const finalData: LabTestFormData = {
        ...(formData as LabTestFormData),
        ...(data as LabTestFormData),
        department: selectedCategories,
        testStatus: serviceToggle,
        guidelines: selectedGuidelines,
        prescription: prescriptionToggle,
        vatIncluded: vatIncludedToggle,
        availability: selectedLocation,
        preProcedure,
        postProcedure,
        images: watch("images") || [],
        sampleType: (watch("sampleType") || []) as any,
        features: ((watch("features") || []) as string[]).length
          ? ((watch("features") || []) as any)
          : (featuresFromAfterCare as any),
        parameters: (watch("parameters") || []) as any,
        healthProblems: selectedHealthProblems,
        timeSlots: (watch("timeSlots") || []) as any,
      };
  
      console.log("Final data:", finalData); // Debug log
  
      // Store the final form data
      setFormData(finalData);
  
      // Call the parent to show preview (this will close the main modal)
      onShowLabTestPreview(finalData);
    };
  const handleDirectSubmit = async (data: any) => {
    if (!clinicId) {
      alert("Clinic ID is not available. Cannot submit.");
      return;
    }

    const preProcedure = ((watch("preProcedure") || []) as string[]).slice();
    const postProcedure = ((watch("postProcedure") || []) as string[]).slice();

    const featuresFromAfterCare = (
      data.afterCare
        ? (data.afterCare as string)
            .split("\n")
            .map((s: string) => s.trim())
            .filter(Boolean)
        : []
    ) as string[];

    const healthProblemIdToLabel: Record<string, string> = {
      fever: "Fever",
      digestion: "Digestion",
      skin: "Skin",
      jointPain: "Joint Pain",
    };
    const toHealthProblemLabels = (ids: string[]) =>
      (ids || []).map((id) => healthProblemIdToLabel[id]).filter(Boolean);

    const payload = {
      testName: data.testName || "",
      description: data.description || "",
      department: selectedCategories,
      testStatus: serviceToggle,
      sampleType: (watch("sampleType") || []) as string[],
      healthProblems: toHealthProblemLabels(selectedHealthProblems),
      testCost: Number(data.testCost) || 0,
      resultEstimate: Number(data.resultEstimate) || 0,
      prescription: prescriptionToggle,
      availability: selectedLocation,
      vat: Number(data.vat) || 0,
      vatIncluded: vatIncludedToggle,
      clinicId: String(clinicId), // Ensure clinicId is string for payload
      images: (watch("images") || []) as string[],
      features: ((watch("features") || []) as string[]).length
        ? ((watch("features") || []) as string[])
        : featuresFromAfterCare,
      parameters: (watch("parameters") || []) as string[],
      preProcedure,
      postProcedure,
      guidelines: selectedGuidelines.map((g) => ({ category: g })),
    } as const;

    try {
      if (isEditing && labTestId) {
        await dispatch(
          editLabTest({
            clinicId: String(clinicId),
            id: labTestId,
            data: payload as any,
          })
        ).unwrap();
        toast.success("Lab Test updated successfully!");
      } else {
        await dispatch(addLabTest(payload) as any).unwrap();
        toast.success("Lab Test added successfully!");
      }
      if (clinicId) {
        dispatch(fetchMarketplaceItems(String(clinicId)));
      }
      // Add a small delay before calling onSubmit to allow toast to be visible
      setTimeout(() => {
        onSubmit?.(payload);
      }, 500);
    } catch (err: any) {
      toast.error(err.message || "An error occurred during submission.");
    }
  };

  const isLastStep = currentStep === steps.length - 1;

  const handleHealthProblemClick = (problemId: string) => {
    // Only allow clicking when editing

    setSelectedHealthProblems((prev) => {
      if (prev.includes(problemId)) {
        return prev.filter((id) => id !== problemId);
      } else {
        return [...prev, problemId];
      }
    });
  };

  return (
    <Container>
      <StepHeader>
        {steps.map((step, idx) => (
          <React.Fragment key={idx}>
            <StepItem
              active={idx === currentStep}
              completed={idx < currentStep}
            >
              <StepCircle
                active={idx === currentStep}
                completed={idx < currentStep}
              >
                {idx < currentStep ? <AiOutlineCheck size={12} /> : idx + 1}
              </StepCircle>
              {step.title}
            </StepItem>
            {idx < steps.length - 1 && (
              <StepLine completed={idx < currentStep} />
            )}
          </React.Fragment>
        ))}
      </StepHeader>

      <Form id={`LabTestForm-step-${currentStep}`}>
        {currentStep === 0 && (
          <FormContent>
            <FormGroup>
              <Label htmlFor={`step${currentStep}`}>Test Name</Label>
              <FormField
                id={`step${currentStep}`}
                {...register("testName", { required: "Test Name is required" })}
                placeholder={`Enter info for ${steps[currentStep].title}`}
              />
            </FormGroup>

            <FormGroup>
              <TopRow>
                <Label>Department/Category</Label>
                <Label>Test Status</Label>
              </TopRow>

              <SearchRowNew>
                <SearchInputWrapper>
                  <SearchIcon size={16} />
                  <SearchInput
                    placeholder="Search or select category"
                    value={departmentSearch}
                    onChange={(e) => setDepartmentSearch(e.target.value)}
                    onKeyDown={handleDepartmentKeyDown}
                    list="department-categories"
                  />
                  <PlusIcon size={18} onClick={() => setShowModal(true)} />
                  <datalist id="department-categories">
                    {filteredCategories.map((cat) => (
                      <option key={cat} value={cat} />
                    ))}
                  </datalist>
                </SearchInputWrapper>
                <ToggleSpaceWrapper>
                  <ToggleWrapper>
                    <ToggleCheckbox
                      type="checkbox"
                      checked={serviceToggle}
                      onChange={() => setServiceToggle(!serviceToggle)}
                    />
                    <Slider />
                  </ToggleWrapper>
                </ToggleSpaceWrapper>
              </SearchRowNew>

              {departmentSearch &&
                filteredCategories.includes(departmentSearch) && (
                  <Button
                    variant="outline"
                    type="button"
                    onClick={handleDepartmentAdd}
                  >
                    Add
                  </Button>
                )}

              <BadgeContainer>
                {selectedCategories.map((cat) => (
                  <Badge key={cat}>
                    {cat}
                    <button
                      type="button"
                      onClick={() => removeCategory(cat)}
                      style={{
                        background: "none",
                        border: "none",
                        color: "var(--color-primary)",
                        marginLeft: "5px",
                        cursor: "pointer",
                        fontWeight: "bold",
                      }}
                    >
                      &times;
                    </button>
                  </Badge>
                ))}
              </BadgeContainer>
            </FormGroup>

            <FormGroup>
              <TopRow>
                <Label>Sample Type</Label>
              </TopRow>

              <SearchRow>
                <SearchInputWrapperFull>
                  <SearchIcon size={16} />
                  <SearchInput
                    placeholder="Search or select sample type"
                    value={sampleTypeInput}
                    onChange={(e) => setSampleTypeInput(e.target.value)}
                    onKeyDown={handleSampleTypeKeyDown}
                    list="sample-types"
                  />
                  <PlusIcon size={18} onClick={() => setShowModal(true)} />
                  <datalist id="sample-types">
                    {filteredSampleTypes.map((cat) => (
                      <option key={cat} value={cat} />
                    ))}
                  </datalist>
                </SearchInputWrapperFull>
              </SearchRow>

              <BadgeContainer>
                {(watch("sampleType") || []).map((item: string) => (
                  <Badge key={item}>
                    {item}
                    <button
                      type="button"
                      onClick={() => removeSampleType(item)}
                      style={{
                        background: "none",
                        border: "none",
                        color: "var(--color-primary)",
                        marginLeft: "5px",
                        cursor: "pointer",
                        fontWeight: "bold",
                      }}
                    >
                      &times;
                    </button>
                  </Badge>
                ))}
              </BadgeContainer>

              {sampleTypeInput &&
                filteredSampleTypes.includes(sampleTypeInput) && (
                  <Button
                    variant="outline"
                    type="button"
                    onClick={handleSampleTypeAdd}
                  >
                    Add
                  </Button>
                )}

              <HealthProblemRow>
                <Label>Health Problems</Label>
                <HealthProblemRowInner>
                  {healthProblems.map((problem) => (
                    <HealthIconContainer
                      key={problem.id}
                      isSelected={selectedHealthProblems.includes(problem.id)}
                      onClick={() => handleHealthProblemClick(problem.id)}
                      isEditable={true}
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
                        {...register("healthProblems")}
                        style={{ display: "none" }}
                      />
                    </HealthIconContainer>
                  ))}
                </HealthProblemRowInner>
              </HealthProblemRow>

              {departmentSearch &&
                filteredCategories.includes(departmentSearch) && (
                  <Button
                    variant="outline"
                    type="button"
                    onClick={() => handleSelectCategory(departmentSearch)}
                  >
                    Add
                  </Button>
                )}

              {/* <BadgeContainer>
                {selectedCategories.map((cat) => (
                  <Badge key={cat}>{cat}</Badge>
                ))}
              </BadgeContainer> */}
            </FormGroup>
            <FormGroup>
              <Label>Upload Images</Label>
              <UploadBox htmlFor={`upload-photo`}>
                <UploadLabel style={{ display: "var(--color-highlight)" }}>
                  <AddContainer>
                    <IoIosAdd
                      size={24}
                      style={{
                        color: "white",
                        backgroundColor: "var(--color-highlight)",
                        width: "25px",
                        height: "25px",
                        borderRadius: "50%",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    />
                  </AddContainer>
                  Upload Image
                </UploadLabel>
                <input
                  id={`upload-photo`}
                  type="file"
                  multiple
                  style={{ display: "none" }}
                  onChange={handleImageUpload}
                />
              </UploadBox>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "10px",
                  marginTop: "10px",
                }}
              >
                {(watch("images") || []).map((image, index) => (
                  <div
                    key={index}
                    style={{
                      position: "relative",
                      width: "100px",
                      height: "100px",
                    }}
                  >
                    <Image
                      src={getAvatarSrc(image)}
                      alt={`preview ${index}`}
                      fill
                      style={{ borderRadius: "8px", objectFit: "cover" }}
                    />
                    <button
                      onClick={() => {
                        const currentImages = watch("images") || [];
                        const newImages = currentImages.filter(
                          (_: string, i: number) => i !== index
                        );
                        setValue("images", newImages);
                      }}
                      style={{
                        position: "absolute",
                        top: "2px",
                        right: "2px",
                        background: "rgba(0, 0, 0, 0.5)",
                        color: "white",
                        border: "none",
                        borderRadius: "50%",
                        width: "20px",
                        height: "20px",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "12px",
                      }}
                    >
                      &times;
                    </button>
                  </div>
                ))}
              </div>
            </FormGroup>
            <FormGroup>
              <Label htmlFor="description">What is it for?</Label>
              <TextArea
                id="description"
                {...register("description", { required: "Description is required" })}
                placeholder="Describe the purpose of the procedure"
              />
            </FormGroup>
          </FormContent>
        )}

        {currentStep === 1 && (
          <FormContent>
            <FormGroup>
              <TopRow>
                <Label>Test Cost</Label>
                <Label>Result Estimate</Label>
                <Label>Prescription?</Label>
              </TopRow>

              <SearchRow>
                <SearchInputWrapper>
                  <FormField
                    id={`step${currentStep}`}
                    type="text"
                    {...register("testCost", {
                      required: "Test Cost is required",
                      valueAsNumber: true,
                    })}
                    placeholder={`Enter test cost`}
                    onChange={(e) => {
                      const value = e.target.value;
                      const filteredValue = value.replace(/[^0-9.]/g, ''); // Allow digits and a single decimal point
                      const finalValue = filteredValue.split('.').slice(0, 2).join('.'); // Ensure only one decimal point
                      setValue("testCost", finalValue);
                    }}
                  />
                </SearchInputWrapper>
                <MiddleWrapper>
                  <FormField
                    placeholder="e.g., 4 Hr"
                    type="text"
                    {...register("resultEstimate", {
                      required: "Result Estimate is required",
                      valueAsNumber: true,
                    })}
                    onChange={(e) => {
                      const value = e.target.value;
                      const filteredValue = value.replace(/[^0-9.]/g, ''); // Allow digits and a single decimal point
                      const finalValue = filteredValue.split('.').slice(0, 2).join('.'); // Ensure only one decimal point
                      setValue("resultEstimate", finalValue);
                    }}
                  />
                </MiddleWrapper>
                <ToggleSpaceWrapper>
                  <ToggleWrapper>
                    <ToggleCheckbox
                      type="checkbox"
                      checked={prescriptionToggle}
                      onChange={() =>
                        setPrescriptionToggle(!prescriptionToggle)
                      }
                    />
                    <Slider />
                  </ToggleWrapper>
                </ToggleSpaceWrapper>
              </SearchRow>
            </FormGroup>
            <FormGroup>
              <TopRow>
                <Label>Availability</Label>
                <Label>VAT </Label>
                <Label>VAT Included?</Label>
              </TopRow>

              <SearchRow>
                <SelectableBadgesContainer>
                  {locationOptions.map((option) => (
                    <SelectableBadgeOption
                      key={option}
                      selected={selectedLocation === option}
                      onClick={() => setSelectedLocation(option)}
                    >
                      {option}
                    </SelectableBadgeOption>
                  ))}
                </SelectableBadgesContainer>

                <MiddleWrapper>
                  <FormField
                    type="text"
                    placeholder="12%"
                    {...register("vat", {
                      required: "VAT is required",
                      valueAsNumber: true,
                      max: {
                        value: 100,
                        message: "VAT amount cannot exceed 100%",
                      },
                    })}
                    onChange={(e) => {
                      const value = e.target.value;
                      const filteredValue = value.replace(/[^0-9.]/g, ''); // Allow digits and a single decimal point
                      const finalValue = filteredValue.split('.').slice(0, 2).join('.'); // Ensure only one decimal point
                      setValue("vat", finalValue);
                    }}
                  />
                </MiddleWrapper>
                <ToggleSpaceWrapper>
                  <ToggleWrapper>
                    <ToggleCheckbox
                      type="checkbox"
                      checked={vatIncludedToggle}
                      onChange={() => setVatIncludedToggle(!vatIncludedToggle)}
                    />
                    <Slider />
                  </ToggleWrapper>
                </ToggleSpaceWrapper>
              </SearchRow>
            </FormGroup>

            <FormGroup>
              <Label htmlFor="afterCare">What we offer?</Label>
              <TextArea
                id="afterCare"
                {...register("afterCare", { required: "What we offer is required" })}
                placeholder="Describe post-procedure care instructions"
              />
            </FormGroup>

            <FormGroup>
              <Label>Time Slots</Label>
              <SearchInputWrapperFull>
                <SearchIcon size={16} />
                <SearchInput
                  placeholder="Add time slot (e.g., 9:00 AM - 10:00 AM)"
                  value={timeSlotInput}
                  onChange={(e) => setTimeSlotInput(e.target.value)}
                  onKeyDown={handleTimeSlotKeyDown}
                />
                <PlusIcon size={18} onClick={handleAddTimeSlot} />
              </SearchInputWrapperFull>
              <BadgeContainer>
                {(watch("timeSlots") || []).map((slot: string) => (
                  <Badge key={slot}>
                    {slot}
                    <button
                      type="button"
                      onClick={() => removeTimeSlot(slot)}
                      style={{
                        background: "none",
                        border: "none",
                        color: "var(--color-primary)",
                        marginLeft: "5px",
                        cursor: "pointer",
                        fontWeight: "bold",
                      }}
                    >
                      &times;
                    </button>
                  </Badge>
                ))}
              </BadgeContainer>
            </FormGroup>
          </FormContent>
        )}

        {currentStep === 2 && (
          <FormContent>
            <FormRow>
              <FormGroup>
                <Label>Parameters Used</Label>
                <SearchInputWrapperFull>
                  <SearchIcon size={16} />
                  <SearchInput
                    placeholder="Enter parameter and press Enter"
                    value={parametersInput}
                    onChange={(e) => setParametersInput(e.target.value)}
                    onKeyDown={handleParametersKeyDown}
                  />
                  <PlusIcon size={18} onClick={handleParametersAdd} />
                </SearchInputWrapperFull>
                <BadgeContainer>
                  {(watch("parameters") || []).map((p: string) => (
                    <Badge key={p}>
                      {p}
                      <button
                        type="button"
                        onClick={() => removeParameter(p)}
                        style={{
                          background: "none",
                          border: "none",
                          color: "var(--color-primary)",
                          marginLeft: "5px",
                          cursor: "pointer",
                          fontWeight: "bold",
                        }}
                      >
                        &times;
                      </button>
                    </Badge>
                  ))}
                </BadgeContainer>
              </FormGroup>
            </FormRow>

            <FormRow>
              <FormGroup>
                <Label>Guidelines</Label>
                <ScrollableBadgeContainer>
                  {guidelines.map((guideline) => (
                    <SelectableBadge
                      key={guideline}
                      selected={selectedGuidelines.includes(guideline)}
                      onClick={() => toggleGuideline(guideline)}
                    >
                      {guideline}
                    </SelectableBadge>
                  ))}
                </ScrollableBadgeContainer>
              </FormGroup>
            </FormRow>
            <FormGroup>
              <Label>Pre Procedure</Label>
              <SearchInputWrapperFull>
                <SearchIcon size={16} />
                <SearchInput
                  placeholder="Enter instruction and press Enter"
                  value={preProcedureInput}
                  onChange={(e) => setPreProcedureInput(e.target.value)}
                  onKeyDown={handlePreProcedureKeyDown}
                />
                <PlusIcon size={18} onClick={handlePreProcedureAdd} />
              </SearchInputWrapperFull>
              <BadgeContainer>
                {(watch("preProcedure") || []).map((item: string) => (
                  <Badge key={item}>
                    {item}
                    <button
                      type="button"
                      onClick={() => removePreProcedure(item)}
                      style={{
                        background: "none",
                        border: "none",
                        color: "var(--color-primary)",
                        marginLeft: "5px",
                        cursor: "pointer",
                        fontWeight: "bold",
                      }}
                    >
                      &times;
                    </button>
                  </Badge>
                ))}
              </BadgeContainer>
            </FormGroup>
            <FormGroup>
              <Label>Post Procedure</Label>
              <SearchInputWrapperFull>
                <SearchIcon size={16} />
                <SearchInput
                  placeholder="Enter instruction and press Enter"
                  value={postProcedureInput}
                  onChange={(e) => setPostProcedureInput(e.target.value)}
                  onKeyDown={handlePostProcedureKeyDown}
                />
                <PlusIcon size={18} onClick={handlePostProcedureAdd} />
              </SearchInputWrapperFull>
              <BadgeContainer>
                {(watch("postProcedure") || []).map((item: string) => (
                  <Badge key={item}>
                    {item}
                    <button
                      type="button"
                      onClick={() => removePostProcedure(item)}
                      style={{
                        background: "none",
                        border: "none",
                        color: "var(--color-primary)",
                        marginLeft: "5px",
                        cursor: "pointer",
                        fontWeight: "bold",
                      }}
                    >
                      &times;
                    </button>
                  </Badge>
                ))}
              </BadgeContainer>
            </FormGroup>
          </FormContent>
        )}
      </Form>

      {/* Remove the preview modal from here - it will be handled by parent */}

      <ButtonGroup>
        {currentStep > 0 && (
          <Button
            type="button"
            variant="outline"
            onClick={() => setCurrentStep(currentStep - 1)}
          >
            Back
          </Button>
        )}
        {isLastStep && (
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              handleSubmit(handleFinalSubmit)();
            }}
          >
            Preview
          </Button>
        )}
        <Button
          type="button"
          variant="primary"
          onClick={async () => {
            let isValid = false;
            let fieldsToValidate: (keyof LabTestFormData)[] = [];
            let hasArrayErrors = false;

            if (currentStep === 0) {
              fieldsToValidate = ["testName", "description"];
              if (selectedCategories.length === 0) {
                setError("department", { type: "required", message: "At least one department/category is required" });
                hasArrayErrors = true;
              } else {
                if (errors.department) clearErrors("department");
              }
              if ((watch("sampleType") || []).length === 0) {
                setError("sampleType", { type: "required", message: "At least one sample type is required" });
                hasArrayErrors = true;
              } else {
                if (errors.sampleType) clearErrors("sampleType");
              }
              if (selectedHealthProblems.length === 0) {
                setError("healthProblems", { type: "required", message: "At least one health problem is required" });
                hasArrayErrors = true;
              } else {
                if (errors.healthProblems) clearErrors("healthProblems");
              }
              if ((watch("images") || []).length === 0) {
                setError("images", { type: "required", message: "At least one image is required" });
                hasArrayErrors = true;
              } else {
                if (errors.images) clearErrors("images");
              }
            } else if (currentStep === 1) {
              fieldsToValidate = ["testCost", "resultEstimate", "vat", "afterCare"];
              if ((watch("timeSlots") || []).length === 0) {
                setError("timeSlots", { type: "required", message: "At least one time slot is required" });
                hasArrayErrors = true;
              } else {
                if (errors.timeSlots) clearErrors("timeSlots");
              }
              // No array fields to validate directly in step 1 that are not already handled by register
            } else if (currentStep === 2) {
              fieldsToValidate = []; // No direct input fields to trigger for step 2, handled by array checks
              if ((watch("parameters") || []).length === 0) {
                setError("parameters", { type: "required", message: "At least one parameter is required" });
                hasArrayErrors = true;
              } else {
                if (errors.parameters) clearErrors("parameters");
              }
              if (selectedGuidelines.length === 0) {
                setError("guidelines", { type: "required", message: "At least one guideline is required" });
                hasArrayErrors = true;
              } else {
                if (errors.guidelines) clearErrors("guidelines");
              }
              if ((watch("preProcedure") || []).length === 0) {
                setError("preProcedure", { type: "required", message: "At least one pre-procedure instruction is required" });
                hasArrayErrors = true;
              } else {
                if (errors.preProcedure) clearErrors("preProcedure");
              }
              if ((watch("postProcedure") || []).length === 0) {
                setError("postProcedure", { type: "required", message: "At least one post-procedure instruction is required" });
                hasArrayErrors = true;
              } else {
                if (errors.postProcedure) clearErrors("postProcedure");
              }
            }

            isValid = await trigger(fieldsToValidate);

            if (!isValid || hasArrayErrors) {
              isValid = false;
              console.log("Validation errors:", errors);
              Object.values(errors).forEach((err: any) => {
                if (err?.message) {
                  toast.error(err.message);
                }
              });
            }

            if (isValid) {
              isLastStep
                ? handleSubmit(handleDirectSubmit, onError)()
                : setCurrentStep(currentStep + 1);
            }
          }}
        >
          {isLastStep ? "Submit" : "Next"}
        </Button>
      </ButtonGroup>

      {/* Category Addition Modal */}
      {showModal && (
        <ModalOverlay>
          <ModalContent>
            <Label>Add Custom Category</Label>
            <FormField
              placeholder="Enter category"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
            />
            <Button variant="primary" type="button" onClick={handleAddCategory}>
              Add
            </Button>
          </ModalContent>
        </ModalOverlay>
      )}
    <ToastContainer />
    </Container>
  );
};

export default LabTestForm;
