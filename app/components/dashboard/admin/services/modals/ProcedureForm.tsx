import ProcedureFive from "@/public/dashboard/services/form/ProcedureFive.svg";
import ProcedureFour from "@/public/dashboard/services/form/ProcedureFour.svg";
import ProcedureOne from "@/public/dashboard/services/form/ProcedureOne.svg";
import ProcedureThree from "@/public/dashboard/services/form/ProcedureThree.svg";
import ProcedureTwo from "@/public/dashboard/services/form/ProcedureTwo.svg";
import styled from "@emotion/styled";
import Image, { StaticImageData } from "next/image";
import React, { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { AiOutlineCheck, AiOutlinePlus, AiOutlineSearch } from "react-icons/ai";
import { IoIosAdd } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store/store";
import { addProcedure, editProcedure, fetchMarketplaceItems } from "@/app/store/slices/serviceSlice";
import {
  fetchDoctorsByClinic,
  selectDoctors,
  selectDoctorsStatus,
} from "@/app/store/slices/medicalStaffSlice";
import DoctorPlaceholder from "@/public/dashboard/patient/patient-details/ProfileIcon.svg";
import { getAvatarSrc } from "@/app/utils/imageUtils";

import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  procedureSchema,
  procedureStep1Schema,
  procedureStep2Schema,
  procedureStep3Schema,
  procedureStep4Schema,
  ProcedureFormData,
} from "@/app/form/procedureValidators";

// Helper to convert file to base64
const toBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });

interface ProcedureFormProps {
  onClose: () => void;
  onShowPreview: (data: ProcedureFormData, doctors: any[]) => void;
  initialData?: Partial<ProcedureFormData>;
  isEditing?: boolean;
  procedureId?: string;
}

const steps = [
  { title: "Basic Info" },
  { title: "Available Doctors" },
  { title: "Pricing & Duration" },
  { title: "Preparation Info" },
];

// Styled components remain the same...
const DoctorsList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
`;

const DoctorCard = styled.div<{ selected: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100px;
  text-align: center;
  cursor: pointer;
  border: 2px solid
    ${({ selected }) => (selected ? "var(--color-primary)" : "transparent")};
  border-radius: 12px;
  padding: 8px;
  transition: all 0.2s ease-in-out;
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
  align-items: center;
  gap: 100px;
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
  &:focus {
    outline: none;
    box-shadow: none;
    border-color: var(--stroke);
  }
  &:focus-visible {
    outline: none;
  }
`;

const SearchRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;

const SearchInputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 70%;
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
`;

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

  scrollbar-width: thin;
  &::-webkit-scrollbar {
    height: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: #c0bfc7;
    border-radius: 3px;
  }
`;

const Badge = styled.span`
  background: var(--foundation);

  color: var(--color-primary);
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
`;

const BadgeCloseButton = styled.button`
  background: none;
  border: none;
  color: var(--color-primary);
  margin-left: 5px;
  cursor: pointer;
  font-weight: bold;
`;

const SelectableBadge = styled(Badge)<{ selected: boolean }>`
  cursor: pointer;
  background: white;
  color: ${({ selected }) => (selected ? "var(--color-primary)" : "#8B8B8B")};
  border: ${({ selected }) =>
    selected ? "1px solid var(--color-primary)" : "1px solid #8B8B8B"};
  transition: 0.2s;
  user-select: none;
  min-width: 120px;
  text-align: center;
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

  /* Hide scrollbar for Chrome, Safari, Opera */
  &::-webkit-scrollbar {
    display: none;
  }

  /* Hide scrollbar for Firefox */
  scrollbar-width: none;

  /* Hide scrollbar for IE, Edge */
  -ms-overflow-style: none;

  padding-right: 8px;
  display: flex;
  flex-direction: column;
  gap: 1em;
`;

const ImagePreviewContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 10px;
`;

const ImagePreviewWrapper = styled.div`
  position: relative;
  width: 100px;
  height: 100px;
`;

const RemoveImageButton = styled.button`
  position: absolute;
  top: 2px;
  right: 2px;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  border: none;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
`;

const DoctorImageWrapper = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  overflow: hidden;
  background: #f0f0f0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const ProcedureForm: React.FC<ProcedureFormProps> = ({
  onClose,
  onShowPreview,
  initialData,
  isEditing,
  procedureId,
}) => {
  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    getValues,
    reset,
    trigger,
  } = useForm<ProcedureFormData>({
    resolver: zodResolver(procedureSchema),
    defaultValues: {
      procedureName: initialData?.procedureName || "",
      description: initialData?.description || "",
      department: initialData?.department || [],
      serviceStatus: initialData?.serviceStatus ?? true,
      preConsultation: initialData?.preConsultation ?? false,
      procedureCost: initialData?.procedureCost || 0,
      estimatedDuration: initialData?.estimatedDuration || "",
      downtime: initialData?.downtime || 0,
      painLevel: initialData?.painLevel || "",
      doctors: initialData?.doctors || [],
      images: initialData?.images || [],
      whatWeOffer: initialData?.whatWeOffer || [],
      suppliesUsed: initialData?.suppliesUsed || [],
      preProcedure: initialData?.preProcedure || [],
      postProcedure: initialData?.postProcedure || [],
      guidelines: initialData?.guidelines || [],
    },
  });

  const dispatch: AppDispatch = useDispatch();
  const clinicId = useSelector(
    (state: RootState) => state.clinic.clinic?.data.id
  );
  const { status, error } = useSelector((state: RootState) => state.service);

  const availableDoctors = useSelector(selectDoctors);
  const doctorsStatus = useSelector(selectDoctorsStatus);
  const { lastFetchedClinicId } = useSelector(
    (state: RootState) => state.medicalStaff
  );

  const [currentStep, setCurrentStep] = useState(0);
  const [departmentInput, setDepartmentInput] = useState("");
  const [whatWeOfferInput, setWhatWeOfferInput] = useState("");
  const [suppliesUsedInput, setSuppliesUsedInput] = useState("");
  const [preProcedureInput, setPreProcedureInput] = useState("");
  const [postProcedureInput, setPostProcedureInput] = useState("");

  useEffect(() => {
    if (initialData) {
      console.log("ProcedureForm initialData:", initialData);
      const cleanedInitialData = {
        ...initialData,
        department: initialData.department || [],
        doctors: initialData.doctors || [],
        images: initialData.images || [],
        whatWeOffer: initialData.whatWeOffer || [],
        suppliesUsed: initialData.suppliesUsed || [],
        preProcedure: initialData.preProcedure || [],
        postProcedure: initialData.postProcedure || [],
        guidelines: initialData.guidelines || [],
      };
      reset(cleanedInitialData);
    }
  }, [initialData, reset]);

  useEffect(() => {
    if (clinicId && clinicId !== lastFetchedClinicId) {
      dispatch(fetchDoctorsByClinic(clinicId));
    }
  }, [clinicId, lastFetchedClinicId, dispatch]);

  const handleNext = async () => {
    let schema;
    switch (currentStep) {
      case 0:
        schema = procedureStep1Schema;
        break;
      case 1:
        schema = procedureStep2Schema;
        break;
      case 2:
        schema = procedureStep3Schema;
        break;
      case 3:
        schema = procedureStep4Schema;
        break;
      default:
        return;
    }

    const currentFormData = getValues();
    console.log("Form data for validation:", currentFormData); // Add this line
    const result = schema.safeParse(currentFormData);

    if (!result.success) {
      console.log("Validation errors:", result.error.issues); // Add this line
      result.error.issues.forEach((err) => {
        toast.error(err.message);
      });
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const selectedDepartments = watch("department") || [];
  const selectedDoctors = watch("doctors") || [];
  const selectedGuidelines = watch("guidelines") || [];
  const uploadedImages = watch("images") || [];
  console.log("uploadedImages:", uploadedImages);
  const selectedWhatWeOffer = watch("whatWeOffer") || [];
  const selectedSuppliesUsed = watch("suppliesUsed") || [];
  const selectedPreProcedure = watch("preProcedure") || [];
  const selectedPostProcedure = watch("postProcedure") || [];

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      try {
        const files = Array.from(e.target.files);
        const base64Promises = files.map((file) => toBase64(file));
        const newBase64Images = await Promise.all(base64Promises);
        const currentImages = watch("images") || [];
        setValue("images", [...currentImages, ...newBase64Images]);
        toast.success("Image(s) uploaded successfully!");
      } catch (error) {
        toast.error("Failed to upload image(s).");
      }
    }
  };

  const handleRemoveImage = (index: number) => {
    const currentImages = watch("images") || [];
    const newImages = currentImages.filter((_, i) => i !== index);
    setValue("images", newImages);
  };

  const toggleSelection = (
    field: "doctors" | "guidelines",
    value: string | number
  ) => {
    const currentValues = (watch(field) as any[]) || [];

    if (field === "doctors") {
      // Normalize the array to always work with numbers (IDs), handling objects like {id: 1} or {doctorId: 1}
      const getDoctorId = (v: any) => {
        if (typeof v === "object" && v !== null) {
          return v.id || v.doctorId;
        }
        return v;
      };

      const currentIds = currentValues
        .map(getDoctorId)
        .filter((id) => typeof id === "number");

      const newIds = currentIds.includes(value as number)
        ? currentIds.filter((id) => id !== value)
        : [...currentIds, value as number];

      setValue(field, newIds as any);
    } else {
      // Original logic for other fields like guidelines
      const newValues = currentValues.includes(value)
        ? currentValues.filter((v) => v !== value)
        : [...currentValues, value];
      setValue(field, newValues as any);
    }
  };

  const handleDepartmentAdd = () => {
    if (
      departmentInput.trim() &&
      !selectedDepartments.includes(departmentInput.trim())
    ) {
      setValue("department", [...selectedDepartments, departmentInput.trim()]);
      setDepartmentInput("");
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

  const removeDepartment = (deptToRemove: string) => {
    setValue(
      "department",
      selectedDepartments.filter((dept) => dept !== deptToRemove)
    );
  };

  const handleWhatWeOfferAdd = () => {
    if (
      whatWeOfferInput.trim() &&
      !selectedWhatWeOffer.includes(whatWeOfferInput.trim())
    ) {
      setValue("whatWeOffer", [
        ...selectedWhatWeOffer,
        whatWeOfferInput.trim(),
      ]);
      setWhatWeOfferInput("");
    }
  };

  const handleWhatWeOfferKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleWhatWeOfferAdd();
    }
  };

  const removeWhatWeOffer = (itemToRemove: string) => {
    setValue(
      "whatWeOffer",
      selectedWhatWeOffer.filter((item) => item !== itemToRemove)
    );
  };

  const handleSuppliesUsedAdd = () => {
    if (
      suppliesUsedInput.trim() &&
      !selectedSuppliesUsed.includes(suppliesUsedInput.trim())
    ) {
      setValue("suppliesUsed", [
        ...selectedSuppliesUsed,
        suppliesUsedInput.trim(),
      ]);
      setSuppliesUsedInput("");
    }
  };

  const handleSuppliesUsedKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSuppliesUsedAdd();
    }
  };

  const removeSuppliesUsed = (itemToRemove: string) => {
    setValue(
      "suppliesUsed",
      selectedSuppliesUsed.filter((item) => item !== itemToRemove)
    );
  };

  const handlePreProcedureAdd = () => {
    if (
      preProcedureInput.trim() &&
      !selectedPreProcedure.includes(preProcedureInput.trim())
    ) {
      setValue("preProcedure", [
        ...selectedPreProcedure,
        preProcedureInput.trim(),
      ]);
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

  const removePreProcedure = (itemToRemove: string) => {
    setValue(
      "preProcedure",
      selectedPreProcedure.filter((item) => item !== itemToRemove)
    );
  };

  const handlePostProcedureAdd = () => {
    if (
      postProcedureInput.trim() &&
      !selectedPostProcedure.includes(postProcedureInput.trim())
    ) {
      setValue("postProcedure", [
        ...selectedPostProcedure,
        postProcedureInput.trim(),
      ]);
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

  const removePostProcedure = (itemToRemove: string) => {
    setValue(
      "postProcedure",
      selectedPostProcedure.filter((item) => item !== itemToRemove)
    );
  };

  const handleFinalSubmit = async (data: ProcedureFormData) => {
    if (!clinicId) {
      toast.error("Clinic ID is not available. Cannot submit.");
      return;
    }

    // Explicitly convert potentially problematic fields to string before Zod validation
    const dataToValidate = {
      ...data,
      downtime: typeof data.downtime === 'number' ? String(data.downtime) : data.downtime,
      procedureCost: typeof data.procedureCost === 'number' ? String(data.procedureCost) : data.procedureCost,
      // Add other fields here if they are suspected of being numbers when Zod expects strings
    };
    console.log("Data being submitted to Zod (after explicit string conversion):", dataToValidate);
    const result = procedureSchema.safeParse(dataToValidate);
    console.log("Final submission validation result:", result); // Add this line

    if (!result.success) {
      result.error.issues.forEach((err) => {
        toast.error(err.message);
      });
      return;
    }

    const payload = {
      ...result.data,
      procedureCost: Number(result.data.procedureCost),
      downtime: Number(result.data.downtime),
      guidelines: result.data.guidelines.map((g: string) => ({ category: g })),
      clinicId: clinicId,
    };

    console.log("Payload to send (object):", payload);
    console.log("Payload to send:", JSON.stringify(payload, null, 2));

    try {
      if (isEditing && procedureId) {
        await dispatch(
          editProcedure({ clinicId, id: procedureId, data: payload })
        ).unwrap();
        toast.success("Procedure updated successfully!");
      } else {
        await dispatch(addProcedure(payload)).unwrap();
        toast.success("Procedure added successfully!");
      }
      if (clinicId) {
        dispatch(fetchMarketplaceItems(String(clinicId)));
      }
      onClose();
    } catch (err: any) {
      toast.error(err.message || "An error occurred during submission.");
    }
  };

  const handlePreviewClick = () => {
    const currentFormData = getValues();
    onShowPreview(currentFormData, availableDoctors);
  };

  const isLastStep = currentStep === steps.length - 1;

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

      <Form onSubmit={handleSubmit(handleFinalSubmit)}>
        {currentStep === 0 && (
          <FormContent>
            <FormGroup>
              <Label>Procedure Name</Label>
              <FormField
                {...register("procedureName")}
                placeholder="Enter procedure name"
              />
            </FormGroup>
            <FormGroup>
              <Label>Department/Category</Label>
              <TopRow>
                <SearchInputWrapper style={{ width: "100%" }}>
                  <SearchIcon />
                  <SearchInput
                    placeholder="Enter department and press Enter"
                    value={departmentInput}
                    onChange={(e) => setDepartmentInput(e.target.value)}
                    onKeyDown={handleDepartmentKeyDown}
                  />
                  <PlusIcon onClick={handleDepartmentAdd} />
                </SearchInputWrapper>

                <Controller
                  name="serviceStatus"
                  control={control}
                  render={({ field }) => (
                    <ToggleContainer>
                      <ToggleWrapper>
                        <ToggleCheckbox
                          type="checkbox"
                          checked={field.value}
                          onChange={field.onChange}
                        />
                        <Slider />
                      </ToggleWrapper>
                    </ToggleContainer>
                  )}
                />
              </TopRow>

              <BadgeContainer>
                {selectedDepartments.map((dept: string) => (
                  <Badge key={dept}>
                    {dept}
                    <BadgeCloseButton
                      type="button"
                      onClick={() => removeDepartment(dept)}
                    >
                      &times;
                    </BadgeCloseButton>
                  </Badge>
                ))}
              </BadgeContainer>
            </FormGroup>
            <FormGroup>
              <Label>Upload Images</Label>
              <UploadBox htmlFor="upload-photo">
                <UploadLabel>
                  <IoIosAdd size={24} /> Upload Image
                </UploadLabel>
                <input
                  id="upload-photo"
                  type="file"
                  multiple
                  style={{ display: "none" }}
                  onChange={handleImageUpload}
                />
              </UploadBox>
              <ImagePreviewContainer>
                {uploadedImages.map((image, index) => {
                  const imageSrc = getAvatarSrc(image);
                  console.log(`Image ${index} src:`, imageSrc);
                  return (
                                      <ImagePreviewWrapper key={index}>
                                        <Image
                                          src={getAvatarSrc(typeof image === 'object' && image.imageUrl ? image.imageUrl : image)}
                                          alt={`preview ${index}`}
                                          layout="fill"
                                          objectFit="cover"
                                          style={{ borderRadius: "8px" }}
                                        />
                                        <RemoveImageButton onClick={() => handleRemoveImage(index)}>
                                          &times;
                                        </RemoveImageButton>
                                      </ImagePreviewWrapper>                  );
                })}
              </ImagePreviewContainer>
            </FormGroup>
            <FormGroup>
              <Label>What is it for?</Label>
              <TextArea
                {...register("description")}
                placeholder="Describe the purpose of the procedure"
              />
            </FormGroup>
          </FormContent>
        )}

        {currentStep === 1 && (
          <FormContent>
            <FormGroup>
              <Label>Available Doctors</Label>
              <DoctorsList>
                {doctorsStatus === "loading" && <p>Loading doctors...</p>}
                {doctorsStatus === "succeeded" &&
                  availableDoctors.map((doctor) => (
                    <DoctorCard
                      key={doctor.id}
                      selected={selectedDoctors.includes(doctor.id)}
                      onClick={() => toggleSelection("doctors", doctor.id)}
                    >
                      <DoctorImageWrapper>
                        <Image
                          src={getAvatarSrc(doctor.images)}
                          alt={doctor.fullName}
                          width={60}
                          height={60}
                          style={{ objectFit: "cover" }}
                        />
                      </DoctorImageWrapper>
                      <DoctorName>{doctor.fullName}</DoctorName>
                    </DoctorCard>
                  ))}
                {doctorsStatus === "failed" && <p>Error loading doctors.</p>}
              </DoctorsList>
              <Controller
                name="preConsultation"
                control={control}
                render={({ field }) => (
                  <ToggleContainer>
                    <Label>Requires pre-consultation?</Label>
                    <ToggleWrapper>
                      <ToggleCheckbox
                        type="checkbox"
                        checked={field.value}
                        onChange={field.onChange}
                      />
                      <Slider />
                    </ToggleWrapper>
                  </ToggleContainer>
                )}
              />
            </FormGroup>
          </FormContent>
        )}

        {currentStep === 2 && (
          <FormContent>
            <FormRow>
              <FormGroup>
                <Label>Procedure Cost</Label>
                <FormField
                  type="text"
                  {...register("procedureCost")}
                  placeholder="Enter cost"
                  onChange={(e) => {
                    const value = e.target.value;
                    const filteredValue = value.replace(/[^0-9.]/g, '');
                    const finalValue = filteredValue.split('.').slice(0, 2).join('.');
                    setValue("procedureCost", finalValue);
                  }}
                />
              </FormGroup>
              <FormGroup>
                <Label>Procedure Duration</Label>
                <FormField as="select" {...register("estimatedDuration")}>
                  <option value="">Select duration</option>
                  <option value="15 minutes">15 minutes</option>
                  <option value="30 minutes">30 minutes</option>
                  <option value="45 minutes">45 minutes</option>
                  <option value="1 hour">1 hour</option>
                  <option value="1 hour 30 mins">1 hour 30 mins</option>
                </FormField>
              </FormGroup>
            </FormRow>
            <FormGroup>
              <Label>What we offer?</Label>
              <SearchInputWrapper style={{ width: "100%" }}>
                <SearchIcon />
                <SearchInput
                  placeholder="Enter item and press Enter"
                  value={whatWeOfferInput}
                  onChange={(e) => setWhatWeOfferInput(e.target.value)}
                  onKeyDown={handleWhatWeOfferKeyDown}
                />
                <PlusIcon onClick={handleWhatWeOfferAdd} />
              </SearchInputWrapper>
              <BadgeContainer>
                {selectedWhatWeOffer.map((item: string) => (
                  <Badge key={item}>
                    {item}
                    <BadgeCloseButton
                      type="button"
                      onClick={() => removeWhatWeOffer(item)}
                    >
                      &times;
                    </BadgeCloseButton>
                  </Badge>
                ))}
              </BadgeContainer>
            </FormGroup>
          </FormContent>
        )}

        {currentStep === 3 && (
          <FormContent>
            <FormRow>
              <FormGroup>
                <Label>Downtime (days)</Label>
                <FormField
                  type="text"
                  {...register("downtime")}
                  placeholder="e.g. 7"
                />
              </FormGroup>
              <FormGroup>
                <Label>Pain Level</Label>
                <FormField as="select" {...register("painLevel")}>
                  <option value="">Select pain level</option>
                  <option value="Low">Low</option>
                  <option value="Mild">Mild</option>
                  <option value="Severe">Severe</option>
                </FormField>
              </FormGroup>
            </FormRow>
            <FormGroup>
              <Label>Supplies Used</Label>
              <SearchInputWrapper style={{ width: "100%" }}>
                <SearchIcon />
                <SearchInput
                  placeholder="Enter supply and press Enter"
                  value={suppliesUsedInput}
                  onChange={(e) => setSuppliesUsedInput(e.target.value)}
                  onKeyDown={handleSuppliesUsedKeyDown}
                />
                <PlusIcon onClick={handleSuppliesUsedAdd} />
              </SearchInputWrapper>
              <BadgeContainer>
                {selectedSuppliesUsed.map((item: string) => (
                  <Badge key={item}>
                    {item}
                    <BadgeCloseButton
                      type="button"
                      onClick={() => removeSuppliesUsed(item)}
                    >
                      &times;
                    </BadgeCloseButton>
                  </Badge>
                ))}
              </BadgeContainer>
            </FormGroup>
            <FormGroup>
              <Label>Guidelines</Label>
              <ScrollableBadgeContainer>
                {[
                  "Pre and Post Care",
                  "Post Procedure",
                  "Symptoms",
                  "Dos and Donts",
                ].map((guideline) => (
                  <SelectableBadge
                    key={guideline}
                    selected={selectedGuidelines.includes(guideline)}
                    onClick={() => toggleSelection("guidelines", guideline)}
                  >
                    {guideline}
                  </SelectableBadge>
                ))}
              </ScrollableBadgeContainer>
            </FormGroup>
            <FormGroup>
              <Label>Before Care Instructions</Label>
              <SearchInputWrapper style={{ width: "100%" }}>
                <SearchIcon />
                <SearchInput
                  placeholder="Enter instruction and press Enter"
                  value={preProcedureInput}
                  onChange={(e) => setPreProcedureInput(e.target.value)}
                  onKeyDown={handlePreProcedureKeyDown}
                />
                <PlusIcon onClick={handlePreProcedureAdd} />
              </SearchInputWrapper>
              <BadgeContainer>
                {selectedPreProcedure.map((item: string) => (
                  <Badge key={item}>
                    {item}
                    <BadgeCloseButton
                      type="button"
                      onClick={() => removePreProcedure(item)}
                    >
                      &times;
                    </BadgeCloseButton>
                  </Badge>
                ))}
              </BadgeContainer>
            </FormGroup>
            <FormGroup>
              <Label>After Care Instructions</Label>
              <SearchInputWrapper style={{ width: "100%" }}>
                <SearchIcon />
                <SearchInput
                  placeholder="Enter instruction and press Enter"
                  value={postProcedureInput}
                  onChange={(e) => setPostProcedureInput(e.target.value)}
                  onKeyDown={handlePostProcedureKeyDown}
                />
                <PlusIcon onClick={handlePostProcedureAdd} />
              </SearchInputWrapper>
              <BadgeContainer>
                {selectedPostProcedure.map((item: string) => (
                  <Badge key={item}>
                    {item}
                    <BadgeCloseButton
                      type="button"
                      onClick={() => removePostProcedure(item)}
                    >
                      &times;
                    </BadgeCloseButton>
                  </Badge>
                ))}
              </BadgeContainer>
            </FormGroup>
          </FormContent>
        )}
      </Form>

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
          <Button type="button" variant="outline" onClick={handlePreviewClick}>
            Preview
          </Button>
        )}
        <Button
          type="button"
          variant="primary"
          onClick={() => {
            if (isLastStep) {
              handleSubmit(handleFinalSubmit, (errors) => {
                console.log("handleSubmit errors (full object):", errors); // Log the full errors object
                Object.values(errors).forEach((error) => {
                  if (error && error.message) {
                    toast.error(error.message);
                  } else if (error && error.type === 'custom' && error.message) { // Handle custom Zod errors if they are structured differently
                    toast.error(error.message);
                  } else {
                    // Fallback for unexpected error structures
                    console.error("Unhandled error structure:", error);
                    toast.error("Validation error: " + (error ? JSON.stringify(error) : "Unknown error"));
                  }
                });
              })();
            } else {
              handleNext();
            }
          }}
        >
          {isLastStep
            ? status === "loading"
              ? "Submitting..."
              : "Submit"
            : "Next"}
        </Button>
      </ButtonGroup>
    </Container>
  );
};

export default ProcedureForm;
