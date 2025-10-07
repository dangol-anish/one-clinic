import React, { useState } from "react";
import { Control, Controller, useForm } from "react-hook-form";
import styled from "@emotion/styled";
import { AiOutlineCheck, AiOutlinePlus, AiOutlineSearch } from "react-icons/ai";
import { IoIosAdd } from "react-icons/io";
import Image from "next/image";
import { useSelector } from "react-redux";
import NepalFlag from "@/public/dashboard/admin/team/Nepal.svg";

import { RootState } from "@/app/store/store";

interface AddManagementTeamFormProps {
  currentStep: number;
  onNext: (data: any) => void;
  onSubmit: (data: any) => void;
  setCurrentStep: (step: number) => void;
  onShowManagementTeamPreview: (data: any) => void;
}

const steps = [{ title: "Basic Info" }, { title: "Availability" }];

// Styled components
const Container = styled.div`
  width: 100%;
`;

type Period = "morning" | "afternoon" | "evening";

interface Slot {
  label: string;
  selected: boolean;
}

interface DayAvailability {
  day: string;
  enabled: boolean;
  expanded: boolean;
  slots: Record<Period, Slot[]>;
}

const StepHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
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
  width: 100px;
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

const SearchBarContainer = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  width: 100%;
  max-width: 400px;
`;

const FormRow = styled.div`
  display: flex;
  flex: 1;
  gap: 1em;
`;

const Label = styled.label`
  color: var(--Primary-Text, #342945);
  font-family: Urbanist;
  font-size: 14px;
  font-weight: 400;
  line-height: 140%;
`;

const BadgeContainerSelect = styled.div`
  display: flex;
  gap: 1em;
  justify-content: center;
`;

const BadgeSelect = styled.div<{ selected: boolean }>`
  padding: 4px 12px;
  border-radius: 12px;
  border: 1px solid
    ${(props) => (props.selected ? "var(--color-primary)" : "var(--stroke)")};
  background-color: ${(props) =>
    props.selected ? "var(--foundation)" : "white"};
  color: ${(props) => (props.selected ? "var(--color-primary)" : "black")};
  font-weight: ${(props) => (props.selected ? "600" : "400")};
  cursor: pointer;
  transition: all 0.2s ease;
  user-select: none;

  &:hover {
    border-color: #8b5cf6;
    background-color: #f9fafb;
  }
`;

const PhoneInputWrapper = styled.div`
  position: relative;
  width: 100%;
`;

const PhoneIcon = styled.div`
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  pointer-events: none;
`;

const FormField = styled.input`
  padding: 0.5rem;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  font-size: 14px;
  width: 100%;
  &:focus {
    outline: none;
    border-color: var(--color-primary);
  }
`;

const PhoneInput = styled(FormField)`
  padding-left: 40px;
`;

const SelectField = styled.select`
  padding: 0.5rem;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  font-size: 14px;
  width: 100%;
  &:focus {
    outline: none;
    border-color: var(--color-primary);
  }
`;

const ToggleWrapper = styled.label`
  position: relative;
  display: inline-block;
  width: 50px;
  height: 26px;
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

const TextArea = styled.textarea`
  padding: 0.5rem;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  font-size: 14px;
  resize: vertical;
  min-height: 120px;
  &:focus {
    outline: none;
    border-color: var(--color-primary);
  }
`;

const BadgeContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

const Badge = styled.span`
  background: var(--color-primary);
  color: white;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
`;

const BadgeCloseButton = styled.button`
  background: none;
  border: none;
  color: white;
  margin-left: 4px;
  cursor: pointer;
  font-size: 12px;
  padding: 0;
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

const ProfileImagePreviewWrapper = styled.div`
  position: relative;
  width: 230px;
  height: 150px;
  border-radius: 7.796px;
  overflow: hidden;
  margin-top: 0.5em;
  border: 1px solid var(--stroke);
`;

const PreviewImage = styled(Image)`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const RemoveImageButton = styled.button`
  position: absolute;
  top: 5px;
  right: 5px;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  border: none;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 14px;
  font-weight: bold;
  z-index: 10;

  &:hover {
    background: rgba(0, 0, 0, 0.7);
  }
`;

const FormContent = styled.div`
  max-height: 400px;
  overflow-y: auto;
  padding-right: 8px;
  display: flex;
  flex-direction: column;
  gap: 1em;
`;

const FormRowInner = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  gap: 1em;
`;

const DayCard = styled.div`
  border: 1px solid var(--stroke);
  border-radius: 16px;
  background: #fff;
  padding: 12px;
`;

const DayHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: default;
`;

const DayName = styled.span<{ $enabled: boolean }>`
  font-weight: 600;
  color: ${({ $enabled }) => ($enabled ? "#2F2F2F" : "#9CA3AF")};
`;

const SlotsWrap = styled.div`
  margin-top: 10px;
  border-radius: 12px;
  background: #ffffff;
  padding: 8px 4px 4px;
`;

const PeriodLabel = styled.div`
  font-size: 12px;
  font-weight: 600;
  color: #f59080;
  margin: 8px 8px 6px;
`;

const ChipRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 0 8px 8px 8px;
`;

const SlotChip = styled.button<{ $selected: boolean }>`
  border-radius: 12px;
  padding: 6px 10px;
  font-size: 12px;
  line-height: 1;
  cursor: pointer;
  border: 1.5px solid
    ${({ $selected }) => ($selected ? "var(--color-primary)" : "#E5E7EB")};
  background: ${({ $selected }) =>
    $selected ? "var(--foundation, #F5F3FF)" : "#F5F5F5"};
  color: ${({ $selected }) => ($selected ? "var(--color-primary)" : "#6B7280")};
  user-select: none;
`;

const SearchIconWrapper = styled.div`
  display: flex;
  align-items: center;
  padding: 0 8px;
  color: #7e7e7e;
`;

const SearchInputNew = styled.input`
  flex: 1;
  border: none;
  outline: none;
  font-size: 14px;
  border-radius: 12px 0 0 12px;
  background: transparent;
`;

const FormGroupInner = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

// Helper function to deeply clone and clean data
const cleanFormData = (data: any): any => {
  if (data === null || data === undefined) return data;

  if (Array.isArray(data)) {
    return data.map((item) => cleanFormData(item));
  }

  if (typeof data === "object") {
    // Handle File objects or objects with base64
    if (data.base64 && data.type) {
      return {
        base64: data.base64,
        type: data.type,
        name: data.name || "image",
      };
    }

    const cleaned: any = {};
    for (const key in data) {
      if (data.hasOwnProperty(key)) {
        cleaned[key] = cleanFormData(data[key]);
      }
    }
    return cleaned;
  }

  return data;
};

// Transform slots to time ranges and merge consecutive slots
const transformSlotsToTimeRanges = (slots: Record<Period, Slot[]>) => {
  const allSlots: { startTime: string; endTime: string }[] = [];

  Object.values(slots).forEach((periodSlots) => {
    periodSlots.forEach((slot) => {
      if (slot.selected) {
        const parts = slot.label.split("–");
        if (parts.length === 2) {
          allSlots.push({
            startTime: parts[0].trim(),
            endTime: parts[1].trim(),
          });
        }
      }
    });
  });

  if (allSlots.length === 0) return [];

  allSlots.sort((a, b) => a.startTime.localeCompare(b.startTime));

  const mergedSlots = [{ ...allSlots[0] }];
  for (let i = 1; i < allSlots.length; i++) {
    const lastMerged = mergedSlots[mergedSlots.length - 1];
    const current = allSlots[i];

    if (lastMerged.endTime === current.startTime) {
      lastMerged.endTime = current.endTime;
    } else {
      mergedSlots.push({ ...current });
    }
  }

  return mergedSlots;
};

// Map form data to clean API payload
const mapFormDataToApiPayload = (
  formData: any,
  availability: DayAvailability[],
  activeToggle: boolean,
  selectedAccess: string[],
  clinicId: number | undefined
) => {
  // Clean the form data first
  const cleanedFormData = cleanFormData(formData);

  if (!clinicId) {
    console.error("Clinic ID is missing, cannot proceed.");
    return null;
  }

  const workingDays = availability
    .filter((day) => day.enabled)
    .map((day) => {
      const timeSlots = transformSlotsToTimeRanges(day.slots);
      return {
        dayOfWeek: day.day.toLowerCase(),
        isActive: true,
        timeSlots: timeSlots.length > 0 ? timeSlots : [],
      };
    });

  const payload: any = {
    clinicId: clinicId,
    fullName: cleanedFormData.firstName || "",
    role: cleanedFormData.role || "",
    status: activeToggle ? "active" : "inactive",
    workingDays: workingDays,
  };

  if (cleanedFormData.gender) payload.gender = cleanedFormData.gender;
  if (cleanedFormData.age) payload.age = parseInt(cleanedFormData.age, 10);
  if (cleanedFormData.phone) payload.phoneNumber = cleanedFormData.phone;
  if (cleanedFormData.email) payload.email = cleanedFormData.email;
  if (cleanedFormData.departments && cleanedFormData.departments.length > 0) {
    payload.department = cleanedFormData.departments;
  }
  if (cleanedFormData.address) payload.address = cleanedFormData.address;
  if (cleanedFormData.description)
    payload.description = cleanedFormData.description;

  // Handle profile photo - extract only the base64 string
  if (cleanedFormData.profilePhoto?.base64) {
    payload.images = [cleanedFormData.profilePhoto.base64];
  }

  if (selectedAccess && selectedAccess.length > 0) {
    payload.systemAccessPermissions = selectedAccess;
  }

  return payload;
};

const AddManagementTeamForm: React.FC<AddManagementTeamFormProps> = ({
  currentStep,
  onNext,
  onSubmit,
  setCurrentStep,
  onShowManagementTeamPreview,
}) => {
  const { register, handleSubmit, watch, setValue, control } = useForm();
  const selectedRole = watch("role");
  const currentDepartmentInput = watch("currentDepartmentInput");

  const clinicId = useSelector((state: RootState) => state.clinic.clinic?.data.id);

  const [activeToggle, setActiveToggle] = useState(false);
  const [hasUserUploadedPhoto, setHasUserUploadedPhoto] = useState(false);
  const [accumulatedFormData, setAccumulatedFormData] = useState<any>({});
  const [selectedAccess, setSelectedAccess] = useState<string[]>([]);

  const handleProfilePhotoChange = async (
    file: File | null,
    onChange: (value: any) => void
  ) => {
    if (!file) {
      onChange(null);
      setHasUserUploadedPhoto(false);
      return;
    }

    try {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        const base64Data = base64String.split(",")[1]; // Remove data:image/...;base64, prefix

        const fileData = {
          base64: base64Data,
          type: file.type,
          name: file.name,
        };

        onChange(fileData);
        setHasUserUploadedPhoto(true);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Error converting file to base64:", error);
      onChange(null);
      setHasUserUploadedPhoto(false);
    }
  };

  const ages = Array.from({ length: 63 }, (_, i) => ({
    value: (i + 18).toString(),
    label: (i + 18).toString(),
  }));

  const roles = [
    { value: "receptionist", label: "Receptionist" },
    { value: "accountant", label: "Accountant" },
  ];

  const genders = [
    { value: "female", label: "Female" },
    { value: "male", label: "Male" },
    { value: "other", label: "Other" },
  ];

  const initialSlots = {
    morning: [
      { label: "06:00–06:30", selected: false },
      { label: "06:30–07:30", selected: false },
      { label: "08:30–09:00", selected: false },
      { label: "09:00–09:30", selected: false },
      { label: "09:30–10:00", selected: false },
      { label: "10:00–11:30", selected: false },
      { label: "11:30–12:00", selected: false },
    ],
    afternoon: [
      { label: "06:00–06:30", selected: false },
      { label: "06:30–07:30", selected: false },
      { label: "08:30–09:00", selected: false },
      { label: "09:00–09:30", selected: false },
      { label: "09:30–10:00", selected: false },
      { label: "10:00–11:30", selected: false },
      { label: "11:30–12:00", selected: false },
    ],
    evening: [
      { label: "06:00–06:30", selected: false },
      { label: "06:30–07:30", selected: false },
      { label: "08:30–09:00", selected: false },
      { label: "09:00–09:30", selected: false },
      { label: "09:30–10:00", selected: false },
      { label: "10:00–11:30", selected: false },
      { label: "11:30–12:00", selected: false },
    ],
  } as const;

  const [availability, setAvailability] = useState<DayAvailability[]>([
    {
      day: "Sunday",
      enabled: false,
      expanded: false,
      slots: JSON.parse(JSON.stringify(initialSlots)),
    },
    {
      day: "Monday",
      enabled: false,
      expanded: false,
      slots: JSON.parse(JSON.stringify(initialSlots)),
    },
    {
      day: "Tuesday",
      enabled: false,
      expanded: false,
      slots: JSON.parse(JSON.stringify(initialSlots)),
    },
    {
      day: "Wednesday",
      enabled: false,
      expanded: false,
      slots: JSON.parse(JSON.stringify(initialSlots)),
    },
    {
      day: "Thursday",
      enabled: false,
      expanded: false,
      slots: JSON.parse(JSON.stringify(initialSlots)),
    },
    {
      day: "Friday",
      enabled: false,
      expanded: false,
      slots: JSON.parse(JSON.stringify(initialSlots)),
    },
    {
      day: "Saturday",
      enabled: false,
      expanded: false,
      slots: JSON.parse(JSON.stringify(initialSlots)),
    },
  ]);

  const toggleDayEnabled = (idx: number): void => {
    setAvailability((prev) =>
      prev.map((d, i) =>
        i === idx
          ? {
              ...d,
              enabled: !d.enabled,
              expanded: i === idx && !d.enabled ? true : d.expanded,
            }
          : d
      )
    );
  };

  const toggleExpand = (idx: number): void => {
    setAvailability((prev) =>
      prev.map((d, i) => (i === idx ? { ...d, expanded: !d.expanded } : d))
    );
  };

  const toggleSlot = (
    dayIndex: number,
    period: Period,
    slotIndex: number
  ): void => {
    setAvailability((prev) =>
      prev.map((d, i) =>
        i !== dayIndex
          ? d
          : {
              ...d,
              slots: {
                ...d.slots,
                [period]: d.slots[period].map((s, si) =>
                  si === slotIndex ? { ...s, selected: !s.selected } : s
                ),
              },
            }
      )
    );
  };

  const handleFinalSubmitAndPreview = () => {
    const apiPayload = mapFormDataToApiPayload(
      accumulatedFormData,
      availability,
      activeToggle,
      selectedAccess,
      clinicId
    );
    if (apiPayload) {
      console.log("Final cleaned API Payload:", apiPayload);
      onShowManagementTeamPreview(apiPayload);
    }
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

      <Form>
        {currentStep === 0 && (
          <FormContent>
            <FormRow>
              <FormGroup>
                <Label>First Name</Label>
                <FormField
                  {...register("firstName", { required: true })}
                  placeholder="Enter full name"
                />
              </FormGroup>
            </FormRow>
            <FormRow>
              <FormGroup>
                <Label>Choose</Label>
                <BadgeContainerSelect>
                  {roles.map((role) => (
                    <BadgeSelect
                      key={role.value}
                      onClick={() => setValue("role", role.value)}
                      selected={selectedRole === role.value}
                    >
                      {role.label}
                    </BadgeSelect>
                  ))}
                </BadgeContainerSelect>
              </FormGroup>

              <FormGroup>
                <Label>Gender</Label>
                <SelectField {...register("gender")}>
                  <option value="">Select gender</option>
                  {genders.map((gender) => (
                    <option key={gender.value} value={gender.value}>
                      {gender.label}
                    </option>
                  ))}
                </SelectField>
              </FormGroup>

              <FormGroup>
                <Label>Age</Label>
                <SelectField {...register("age")}>
                  <option value="">Select age</option>
                  {ages.map((age) => (
                    <option key={age.value} value={age.value}>
                      {age.label}
                    </option>
                  ))}
                </SelectField>
              </FormGroup>
            </FormRow>

            <FormRow>
              <FormGroup>
                <Label>Phone</Label>
                <PhoneInputWrapper>
                  <PhoneIcon>
                    <Image
                      src={NepalFlag}
                      alt="Nepal Flag"
                      width={20}
                      height={14}
                    />
                  </PhoneIcon>
                  <PhoneInput
                    type="tel"
                    {...register("phone", { required: true })}
                    placeholder="Enter phone number"
                  />
                </PhoneInputWrapper>
              </FormGroup>

              <FormGroup>
                <Label>Email</Label>
                <FormField
                  type="email"
                  {...register("email", { required: true })}
                  placeholder="Enter email address"
                />
              </FormGroup>
            </FormRow>

            <FormRow>
              <FormGroup>
                <Label>Department</Label>
                <SearchBarContainer>
                  <SearchIconWrapper>
                    <AiOutlineSearch size={18} />
                  </SearchIconWrapper>
                  <Controller
                    name="departments"
                    control={control}
                    defaultValue={[]}
                    render={({ field }) => (
                      <>
                        <SearchInputNew
                          placeholder="Enter department"
                          value={currentDepartmentInput || ""}
                          onChange={(e) =>
                            setValue("currentDepartmentInput", e.target.value)
                          }
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              const value = currentDepartmentInput?.trim();
                              if (value && !field.value?.includes(value)) {
                                field.onChange([...(field.value || []), value]);
                                setValue("currentDepartmentInput", "");
                              }
                            }
                          }}
                        />
                        <SearchButton
                          type="button"
                          onClick={() => {
                            const value = currentDepartmentInput?.trim();
                            if (value && !field.value?.includes(value)) {
                              field.onChange([...(field.value || []), value]);
                              setValue("currentDepartmentInput", "");
                            }
                          }}
                        >
                          Add
                        </SearchButton>
                      </>
                    )}
                  />
                </SearchBarContainer>
                <BadgeContainer>
                  {watch("departments")?.map((dept: string) => (
                    <Badge key={dept}>
                      {dept}
                      <BadgeCloseButton
                        type="button"
                        onClick={() =>
                          setValue(
                            "departments",
                            watch("departments").filter(
                              (d: string) => d !== dept
                            )
                          )
                        }
                      >
                        &times;
                      </BadgeCloseButton>
                    </Badge>
                  ))}
                </BadgeContainer>
              </FormGroup>

              <FormGroup>
                <Label>Address</Label>
                <FormField
                  type="text"
                  {...register("address", { required: true })}
                  placeholder="Enter address"
                />
              </FormGroup>
            </FormRow>

            <FormGroup>
              <Label>Upload Profile Photo</Label>
              <Controller
                name="profilePhoto"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <>
                    <UploadBox htmlFor="upload-photo">
                      <UploadLabel>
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
                        Upload Photo
                      </UploadLabel>
                      <input
                        id="upload-photo"
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0] || null;
                          handleProfilePhotoChange(file, onChange);
                        }}
                        style={{ display: "none" }}
                      />
                    </UploadBox>
                    {value?.base64 && (
                      <ProfileImagePreviewWrapper>
                        <PreviewImage
                          src={`data:${value.type};base64,${value.base64}`}
                          alt="Profile Preview"
                          width={230}
                          height={150}
                        />
                        <RemoveImageButton
                          type="button"
                          onClick={() => {
                            onChange(null);
                            setHasUserUploadedPhoto(false);
                          }}
                        >
                          x
                        </RemoveImageButton>
                      </ProfileImagePreviewWrapper>
                    )}
                  </>
                )}
              />
            </FormGroup>

            <FormGroup>
              <Label>What is it for?</Label>
              <TextArea
                {...register("description", { required: true })}
                placeholder="Enter here"
                rows={3}
              />
            </FormGroup>
          </FormContent>
        )}

        {currentStep === 1 && (
          <FormContent>
            <FormRowInner>
              <FormGroupInner>
                <Label>Team Member Status </Label>
                <ToggleWrapper>
                  <ToggleCheckbox
                    type="checkbox"
                    checked={activeToggle}
                    onChange={() => setActiveToggle(!activeToggle)}
                  />
                  <Slider />
                </ToggleWrapper>
              </FormGroupInner>
            </FormRowInner>
            <Label>Working Days </Label>
            {availability.map((day, idx) => (
              <DayCard key={day.day}>
                <DayHeader>
                  <ToggleWrapper>
                    <ToggleCheckbox
                      type="checkbox"
                      checked={day.enabled}
                      onChange={() => toggleDayEnabled(idx)}
                    />
                    <Slider />
                  </ToggleWrapper>

                  <DayName
                    $enabled={day.enabled}
                    onClick={() => day.enabled && toggleExpand(idx)}
                    style={{
                      flex: 1,
                      cursor: day.enabled ? "pointer" : "default",
                    }}
                  >
                    {day.day}
                  </DayName>
                </DayHeader>

                {day.enabled && day.expanded && (
                  <SlotsWrap>
                    <PeriodLabel>Morning Slot</PeriodLabel>
                    <ChipRow>
                      {day.slots.morning.map((s, si) => (
                        <SlotChip
                          key={si}
                          type="button"
                          $selected={s.selected}
                          onClick={() => toggleSlot(idx, "morning", si)}
                        >
                          {s.label}
                        </SlotChip>
                      ))}
                    </ChipRow>

                    <PeriodLabel>Afternoon Slot</PeriodLabel>
                    <ChipRow>
                      {day.slots.afternoon.map((s, si) => (
                        <SlotChip
                          key={si}
                          type="button"
                          $selected={s.selected}
                          onClick={() => toggleSlot(idx, "afternoon", si)}
                        >
                          {s.label}
                        </SlotChip>
                      ))}
                    </ChipRow>

                    <PeriodLabel>Evening Slot</PeriodLabel>
                    <ChipRow>
                      {day.slots.evening.map((s, si) => (
                        <SlotChip
                          key={si}
                          type="button"
                          $selected={s.selected}
                          onClick={() => toggleSlot(idx, "evening", si)}
                        >
                          {s.label}
                        </SlotChip>
                      ))}
                    </ChipRow>
                  </SlotsWrap>
                )}
              </DayCard>
            ))}
          </FormContent>
        )}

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
          <Button
            type="button"
            variant="primary"
            onClick={handleSubmit(() => {
              const allFormValues = watch();

              // Deep clone to avoid circular references
              const cleanedValues = cleanFormData(allFormValues);

              setAccumulatedFormData((prev: any) => {
                return { ...prev, ...cleanedValues };
              });

              if (isLastStep) {
                handleFinalSubmitAndPreview();
              } else {
                onNext(cleanedValues);
              }
            })}
          >
            {isLastStep ? "Submit" : "Next"}
          </Button>
        </ButtonGroup>
      </Form>
    </Container>
  );
};

export default AddManagementTeamForm;
