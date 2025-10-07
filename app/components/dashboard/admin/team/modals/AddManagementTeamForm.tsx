import React, { useState } from "react";
import { Control, Controller, useForm } from "react-hook-form";
import { AiOutlineCheck, AiOutlinePlus, AiOutlineSearch } from "react-icons/ai";
import { IoIosAdd } from "react-icons/io";
import Image from "next/image";
import { useSelector } from "react-redux";
import NepalFlag from "@/public/dashboard/admin/team/Nepal.svg";

import { RootState } from "@/app/store/store";
import {
  Container,
  StepHeader,
  StepItem,
  StepCircle,
  StepLine,
  Form,
  FormGroup,
  SearchButton,
  SearchBarContainer,
  FormRow,
  Label,
  BadgeContainerSelect,
  BadgeSelect,
  PhoneInputWrapper,
  PhoneIcon,
  FormField,
  PhoneInput,
  SelectField,
  ToggleWrapper,
  ToggleCheckbox,
  Slider,
  TextArea,
  BadgeContainer,
  Badge,
  BadgeCloseButton,
  ButtonGroup,
  Button,
  UploadBox,
  UploadLabel,
  AddContainer,
  ProfileImagePreviewWrapper,
  PreviewImage,
  RemoveImageButton,
  FormContent,
  FormRowInner,
  DayCard,
  DayHeader,
  DayName,
  SlotsWrap,
  PeriodLabel,
  ChipRow,
  SlotChip,
  SearchIconWrapper,
  SearchInputNew,
  FormGroupInner,
} from "./ManagementTeamFormStyles";

interface AddManagementTeamFormProps {
  currentStep: number;
  onNext: (data: any) => void;
  onSubmit: (data: any) => void;
  setCurrentStep: (step: number) => void;
  onShowManagementTeamPreview: (data: any) => void;
}

const steps = [{ title: "Basic Info" }, { title: "Availability" }];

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
