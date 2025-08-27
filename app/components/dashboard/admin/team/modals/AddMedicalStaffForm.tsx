import React, { useState } from "react";
import { useForm } from "react-hook-form";
import styled from "@emotion/styled";
import { AiOutlineCheck, AiOutlinePlus, AiOutlineSearch } from "react-icons/ai";
import { IoIosAdd } from "react-icons/io";
import Image from "next/image";
import ProcedureFive from "@/public/dashboard/services/form/ProcedureFive.svg";
import ProcedureFour from "@/public/dashboard/services/form/ProcedureFour.svg";
import ProcedureOne from "@/public/dashboard/services/form/ProcedureOne.svg";
import ProcedureThree from "@/public/dashboard/services/form/ProcedureThree.svg";
import ProcedureTwo from "@/public/dashboard/services/form/ProcedureTwo.svg";
import NepalFlag from "@/public/dashboard/admin/team/Nepal.svg";

interface AddMedicalStaffFormProps {
  currentStep: number;
  onNext: (data: any) => void;
  onSubmit: (data: any) => void;
  setCurrentStep: (step: number) => void;
  onShowMedicalStaffPreview: (data: any) => void;
}

type Period = "morning" | "afternoon" | "evening";

interface Slot {
  label: string; // e.g., "06:00–06:30"
  selected: boolean;
}

interface DayAvailability {
  day: string; // "Sunday"...
  enabled: boolean; // toggle ON/OFF
  expanded: boolean; // card open/closed
  slots: Record<Period, Slot[]>;
}

const steps = [
  { title: "Basic Info" },
  { title: "Qualifications and Documents" },
  { title: "Availability and Charges" },
];

// Styled components (reusing from your existing forms)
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

const FormGroupInner = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const FormRow = styled.div`
  display: flex;
  justify-content: space-between; /* pushes children to edges */
  align-items: center;
  width: 100%;
  gap: 1em;
`;

const FormRowInner = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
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
`;

const SelectField = styled.select`
  padding: 0.5rem;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  font-size: 14px;
  width: 100%;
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
  background: var(--color-primary);
  color: white;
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
  flex-direction: column;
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
  padding-right: 8px;
  display: flex;
  flex-direction: column;
  gap: 1em;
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
  z-index: 1000;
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

// Styled components for dropdowns
const SelectFieldKey = styled.select`
  padding: 12px 16px;
  border: 2px solid #e5e7eb;
  border-radius: 24px;
  background-color: white;
  color: #6b7280;
  font-size: 16px;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e");
  background-position: right 12px center;
  background-repeat: no-repeat;
  background-size: 16px;

  &:focus {
    outline: none;
    border-color: #8b5cf6;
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
  pointer-events: none; /* So clicks go to the input */
`;

const PhoneInput = styled(FormField)`
  padding-left: 40px; /* Add padding so text doesn't overlap flag */
`;

const SearchInputNew = styled.input`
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

const SearchBarContainer = styled.div`
  display: flex;
  align-items: center;

  border: 1px solid var(--stroke);
  border-radius: 12px;

  width: 100%;
  max-width: 400px;
`;

const SearchIconWrapper = styled.div`
  display: flex;
  align-items: center;
  padding: 0 8px;
  color: #7e7e7e;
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
  color: #f59080; /* matches the orange label */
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

const AddMedicalStaffForm: React.FC<AddMedicalStaffFormProps> = ({
  currentStep,
  onNext,
  onSubmit,
  setCurrentStep,
  onShowMedicalStaffPreview,
}) => {
  const { register, handleSubmit } = useForm();
  const [departments, setDepartments] = useState<string[]>([
    "Cardiology",
    "Neurology",
    "Emergency",
    "Surgery",
  ]);
  const [selectedDepartments, setSelectedDepartments] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [newDepartment, setNewDepartment] = useState("");
  const [activeToggle, setActiveToggle] = useState(false);
  const [formData, setFormData] = useState<any>({});
  const initialSlots = {
    morning: [
      { label: "06:00–06:30", selected: false },
      { label: "06:30–07:30", selected: false },
      { label: "08:30–09:00", selected: false },
      { label: "09:00–09:30", selected: false },
      { label: "09:30–10:00", selected: false },
      { label: "10:00–11:30", selected: true },
      { label: "11:30–12:00", selected: true },
    ],
    afternoon: [
      { label: "06:00–06:30", selected: false },
      { label: "06:30–07:30", selected: false },
      { label: "08:30–09:00", selected: false },
      { label: "09:00–09:30", selected: false },
      { label: "09:30–10:00", selected: false },
      { label: "10:00–11:30", selected: false },
      { label: "11:30–12:00", selected: true },
    ],
    evening: [
      { label: "06:00–06:30", selected: false },
      { label: "06:30–07:30", selected: false },
      { label: "08:30–09:00", selected: false },
      { label: "09:00–09:30", selected: false },
      { label: "09:30–10:00", selected: false },
      { label: "10:00–11:30", selected: true },
      { label: "11:30–12:00", selected: true },
    ],
  } as const;

  const [availability, setAvailability] = useState<DayAvailability[]>([
    {
      day: "Sunday",
      enabled: true,
      expanded: true,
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
      enabled: true,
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
      enabled: true,
      expanded: false,
      slots: JSON.parse(JSON.stringify(initialSlots)),
    },
    {
      day: "Saturday",
      enabled: true,
      expanded: false,
      slots: JSON.parse(JSON.stringify(initialSlots)),
    },
  ]);

  // Permissions/specializations
  const [permissions, setPermissions] = useState([
    "Patient Management",
    "Prescription Access",
    "Lab Results",
    "Surgery Authorization",
    "Emergency Care",
    "Consultation",
    "Records Access",
    "Billing Access",
  ]);
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);

  const togglePermission = (permission: string) => {
    if (selectedPermissions.includes(permission)) {
      setSelectedPermissions(
        selectedPermissions.filter((p) => p !== permission)
      );
    } else {
      setSelectedPermissions([...selectedPermissions, permission]);
    }
  };

  const handleAddDepartment = () => {
    if (newDepartment && !departments.includes(newDepartment)) {
      setDepartments([...departments, newDepartment]);
    }
    setShowModal(false);
    setNewDepartment("");
  };

  const handleSelectDepartment = (value: string) => {
    if (!selectedDepartments.includes(value)) {
      setSelectedDepartments([...selectedDepartments, value]);
    }
    setSearch("");
  };

  const handleNextStep = (data: any) => {
    const stepData = {
      ...data,
      departments: selectedDepartments,
      active: activeToggle,
      availability, // <- include full day/slot state
    };
    setFormData((prev: any) => ({ ...prev, ...stepData }));
    onNext(stepData);
  };

  const handleFinalSubmitAndPreview = (data: any) => {
    const finalData = {
      ...formData,
      ...data,
      departments: selectedDepartments,
      active: activeToggle,
      permissions: selectedPermissions,
      availability,
    };
    setFormData(finalData);
    onShowMedicalStaffPreview(finalData);
  };

  const isLastStep = currentStep === steps.length - 1;
  const [selectedRole, setSelectedRole] = useState<string>("");
  const [gender, setGender] = useState<string>("");
  const [age, setAge] = useState<string>("");

  const roles = [
    { value: "doctor", label: "Doctor" },
    { value: "nurse", label: "Nurse" },
  ];

  const genders = [
    { value: "female", label: "Female" },
    { value: "male", label: "Male" },
    { value: "other", label: "Other" },
  ];

  // Generate age options (18-80)
  const ages = Array.from({ length: 63 }, (_, i) => ({
    value: (i + 18).toString(),
    label: (i + 18).toString(),
  }));

  const handleRoleSelect = (role: string) => {
    setSelectedRole(role);
  };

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
                      onClick={() => handleRoleSelect(role.value)}
                      selected={selectedRole === role.value}
                    >
                      {role.label}
                    </BadgeSelect>
                  ))}
                </BadgeContainerSelect>
              </FormGroup>

              <FormGroup>
                <Label>Gender</Label>
                <SelectField
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                >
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
                <SelectField
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                >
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
                  <SearchInputNew
                    placeholder="Search for anything"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  <SearchButton
                    type="button"
                    onClick={() => console.log("Searching:", search)}
                  >
                    Search
                  </SearchButton>
                </SearchBarContainer>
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
                  style={{ display: "none" }}
                />
              </UploadBox>
            </FormGroup>

            <FormGroup>
              <Label>What is it for?</Label>
              <TextArea
                {...register("address", { required: true })}
                placeholder="Enter here"
                rows={3}
              />
            </FormGroup>
          </FormContent>
        )}

        {currentStep === 1 && (
          <FormContent>
            <FormGroup>
              <TopRow>
                <Label>Degrees/Qualification</Label>
              </TopRow>
              <SearchRow>
                <SearchInputWrapper>
                  <SearchIcon size={16} />
                  <SearchInput
                    placeholder="Search or select department"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    list="departments"
                  />
                  <PlusIcon size={18} onClick={() => setShowModal(true)} />
                  <datalist id="departments">
                    {departments
                      .filter((d) =>
                        d.toLowerCase().includes(search.toLowerCase())
                      )
                      .map((dept) => (
                        <option key={dept} value={dept} />
                      ))}
                  </datalist>
                </SearchInputWrapper>
              </SearchRow>
              {search && departments.includes(search) && (
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => handleSelectDepartment(search)}
                >
                  Add
                </Button>
              )}
              <BadgeContainer>
                {selectedDepartments.map((dept) => (
                  <Badge key={dept}>{dept}</Badge>
                ))}
              </BadgeContainer>
            </FormGroup>

            <FormGroup>
              <TopRow>
                <Label>Specialization</Label>
              </TopRow>
              <SearchRow>
                <SearchInputWrapper>
                  <SearchIcon size={16} />
                  <SearchInput
                    placeholder="Search or select department"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    list="departments"
                  />
                  <PlusIcon size={18} onClick={() => setShowModal(true)} />
                  <datalist id="departments">
                    {departments
                      .filter((d) =>
                        d.toLowerCase().includes(search.toLowerCase())
                      )
                      .map((dept) => (
                        <option key={dept} value={dept} />
                      ))}
                  </datalist>
                </SearchInputWrapper>
              </SearchRow>
              {search && departments.includes(search) && (
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => handleSelectDepartment(search)}
                >
                  Add
                </Button>
              )}
              <BadgeContainer>
                {selectedDepartments.map((dept) => (
                  <Badge key={dept}>{dept}</Badge>
                ))}
              </BadgeContainer>
            </FormGroup>

            <FormRow>
              <FormGroup>
                <Label>NMC</Label>
                <FormField
                  {...register("licenseNumber", { required: true })}
                  placeholder="1234"
                />
              </FormGroup>
              <FormGroup>
                <Label>Experience (Years)</Label>
                <FormField
                  {...register("licenseNumber", { required: true })}
                  placeholder="7"
                />
              </FormGroup>
              <FormGroup>
                <Label>Patients Served</Label>
                <FormField
                  type="number"
                  {...register("experience", { required: true })}
                  placeholder="600"
                />
              </FormGroup>
            </FormRow>

            <FormGroup>
              <Label>Department</Label>
              <SearchBarContainer>
                <SearchIconWrapper>
                  <AiOutlineSearch size={18} />
                </SearchIconWrapper>
                <SearchInputNew
                  placeholder="Search for anything"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <SearchButton
                  type="button"
                  onClick={() => console.log("Searching:", search)}
                >
                  Search
                </SearchButton>
              </SearchBarContainer>
            </FormGroup>

            <FormGroup>
              <Label>Upload Profile Photo</Label>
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
                  style={{ display: "none" }}
                />
              </UploadBox>
            </FormGroup>
          </FormContent>
        )}

        {currentStep === 2 && (
          <FormContent>
            <FormRowInner>
              <FormGroupInner>
                <Label>Doctor Status</Label>
                <ToggleWrapper>
                  <ToggleCheckbox type="checkbox" />
                  <Slider />
                </ToggleWrapper>
              </FormGroupInner>

              <FormGroupInner>
                <Label>Choose</Label>
                <BadgeContainerSelect>
                  {roles.map((role) => (
                    <BadgeSelect
                      key={role.value}
                      onClick={() => handleRoleSelect(role.value)}
                      selected={selectedRole === role.value}
                    >
                      {role.label}
                    </BadgeSelect>
                  ))}
                </BadgeContainerSelect>
              </FormGroupInner>
            </FormRowInner>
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
                    style={{ flex: 1 }}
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
            <FormRow>
              <FormGroup>
                <Label>Consultation Fee</Label>
                <FormField
                  type="email"
                  {...register("email", { required: true })}
                  placeholder="Rs. 500"
                />
              </FormGroup>
              <FormGroup>
                <Label>Follow up Fee</Label>
                <FormField
                  type="email"
                  {...register("email", { required: true })}
                  placeholder="Rs.500"
                />
              </FormGroup>
            </FormRow>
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
        <Button
          type="button"
          variant="primary"
          onClick={() =>
            handleSubmit(
              isLastStep ? handleFinalSubmitAndPreview : handleNextStep
            )()
          }
        >
          {isLastStep ? "Submit" : "Next"}
        </Button>
      </ButtonGroup>

      {showModal && (
        <ModalOverlay>
          <ModalContent>
            <Label>Add Custom Department</Label>
            <FormField
              placeholder="Enter department name"
              value={newDepartment}
              onChange={(e) => setNewDepartment(e.target.value)}
            />
            <Button
              variant="primary"
              type="button"
              onClick={handleAddDepartment}
            >
              Add
            </Button>
          </ModalContent>
        </ModalOverlay>
      )}
    </Container>
  );
};

export default AddMedicalStaffForm;
