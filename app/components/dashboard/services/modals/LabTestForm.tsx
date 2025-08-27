import ProcedureFive from "@/public/dashboard/services/form/ProcedureFive.svg";
import ProcedureFour from "@/public/dashboard/services/form/ProcedureFour.svg";
import ProcedureOne from "@/public/dashboard/services/form/ProcedureOne.svg";
import ProcedureThree from "@/public/dashboard/services/form/ProcedureThree.svg";
import ProcedureTwo from "@/public/dashboard/services/form/ProcedureTwo.svg";
import styled from "@emotion/styled";
import Image from "next/image";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { AiOutlineCheck, AiOutlinePlus, AiOutlineSearch } from "react-icons/ai";
import { IoIosAdd } from "react-icons/io";
import HealthOne from "@/public/dashboard/patient/patient-details/HealthOne.svg";
import HealthTwo from "@/public/dashboard/patient/patient-details/HealthTwo.svg";
import HealthThree from "@/public/dashboard/patient/patient-details/HealthThree.svg";
import HealthFour from "@/public/dashboard/patient/patient-details/HealthFour.svg";
import ProfileIcon from "@/public/dashboard/patient/patient-details/ProfileIcon.svg";

interface LabTestFormProps {
  currentStep: number;
  onNext: (data: any) => void;
  onSubmit: (data: any) => void;
  setCurrentStep: (step: number) => void;
  onShowLabTestPreview: (data: any) => void; // New prop to handle showing preview
}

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
  bak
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
}) => {
  const { register, handleSubmit, getValues } = useForm();
  const [categories, setCategories] = useState<string[]>([
    "Cardiology",
    "Neurology",
  ]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [serviceToggle, setServiceToggle] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [selectedHealthProblems, setSelectedHealthProblems] = useState<
    string[]
  >([]);
  const [activeToggle, setActiveToggle] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<"Home" | "Clinic">(
    "Home"
  );

  // State to store all form data
  const [formData, setFormData] = useState<any>({});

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
    setSearch("");
  };

  const healthProblems = [
    { id: "fever", label: "Fever", icon: HealthOne },
    { id: "digestion", label: "Digestion", icon: HealthTwo },
    { id: "skin", label: "Skin", icon: HealthThree },
    { id: "jointPain", label: "Joint Pain", icon: HealthFour },
  ];

  const [guidelines, setGuidelines] = useState([
    "Sterilization",
    "Patient Prep",
    "Post-care",
    "Anesthesia",
    "Equipment Check",
    "Follow-up",
    "Hygiene",
    "Documentation",
    "Safety",
    "Consent Form",
  ]);
  const [selectedGuidelines, setSelectedGuidelines] = useState<string[]>([]);

  const filteredCategories = categories.filter((c) =>
    c.toLowerCase().includes(search.toLowerCase())
  );

  const locationOptions: ("Home" | "Clinic")[] = ["Home", "Clinic"];

  const toggleGuideline = (guideline: string) => {
    if (selectedGuidelines.includes(guideline)) {
      setSelectedGuidelines(selectedGuidelines.filter((g) => g !== guideline));
    } else {
      setSelectedGuidelines([...selectedGuidelines, guideline]);
    }
  };

  const handleNextStep = (data: any) => {
    const stepData = {
      ...data,
      categories: selectedCategories,
      serviceToggle,
      guidelines: selectedGuidelines,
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
    console.log("handleFinalSubmit called!", data); // Debug log

    const finalData = {
      ...formData,
      ...data,
      categories: selectedCategories,
      serviceToggle,
      guidelines: selectedGuidelines,
    };

    console.log("Final data:", finalData); // Debug log

    // Store the final form data
    setFormData(finalData);

    // Call the parent to show preview (this will close the main modal)
    onShowLabTestPreview(finalData);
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
                {...register(`step${currentStep}`, { required: true })}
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
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    list="categories"
                  />
                  <PlusIcon size={18} onClick={() => setShowModal(true)} />
                  <datalist id="categories">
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

              {search && filteredCategories.includes(search) && (
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => handleSelectCategory(search)}
                >
                  Add
                </Button>
              )}

              <BadgeContainer>
                {selectedCategories.map((cat) => (
                  <Badge key={cat}>{cat}</Badge>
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
                    placeholder="Search or select category"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    list="categories"
                  />
                  <PlusIcon size={18} onClick={() => setShowModal(true)} />
                  <datalist id="categories">
                    {filteredCategories.map((cat) => (
                      <option key={cat} value={cat} />
                    ))}
                  </datalist>
                </SearchInputWrapperFull>
              </SearchRow>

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

              {search && filteredCategories.includes(search) && (
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => handleSelectCategory(search)}
                >
                  Add
                </Button>
              )}

              <BadgeContainer>
                {selectedCategories.map((cat) => (
                  <Badge key={cat}>{cat}</Badge>
                ))}
              </BadgeContainer>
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
                  style={{ display: "none" }}
                />
              </UploadBox>
            </FormGroup>
            <FormGroup>
              <Label htmlFor="description">What is it for?</Label>
              <TextArea
                id="description"
                {...register("description", { required: true })}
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
                    {...register(`supplies`, { required: true })}
                    placeholder={`Enter info for supplies`}
                  />
                </SearchInputWrapper>
                <MiddleWrapper>
                  <FormField
                    type="number"
                    placeholder="4 Hr"
                    {...register("stock", { required: true })}
                  />
                </MiddleWrapper>
                <ToggleSpaceWrapper>
                  <ToggleWrapper>
                    <ToggleCheckbox
                      type="checkbox"
                      checked={activeToggle}
                      onChange={() => setActiveToggle(!activeToggle)}
                    />
                    <Slider />
                  </ToggleWrapper>
                </ToggleSpaceWrapper>
              </SearchRow>
              <BadgeContainer>
                {selectedCategories.map((cat) => (
                  <Badge key={cat}>{cat}</Badge>
                ))}
              </BadgeContainer>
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
                    type="number"
                    placeholder="12%"
                    {...register("stock", { required: true })}
                  />
                </MiddleWrapper>
                <ToggleSpaceWrapper>
                  <ToggleWrapper>
                    <ToggleCheckbox
                      type="checkbox"
                      checked={activeToggle}
                      onChange={() => setActiveToggle(!activeToggle)}
                    />
                    <Slider />
                  </ToggleWrapper>
                </ToggleSpaceWrapper>
              </SearchRow>
              <BadgeContainer>
                {selectedCategories.map((cat) => (
                  <Badge key={cat}>{cat}</Badge>
                ))}
              </BadgeContainer>
            </FormGroup>

            <FormGroup>
              <Label htmlFor="afterCare">What we offer?</Label>
              <TextArea
                id="afterCare"
                {...register("afterCare", { required: true })}
                placeholder="Describe post-procedure care instructions"
              />
            </FormGroup>
          </FormContent>
        )}

        {currentStep === 2 && (
          <FormContent>
            <FormRow>
              <FormGroup>
                <Label htmlFor={`step${currentStep}`}>
                  Parameters Measured
                </Label>
                <FormField
                  id={`step${currentStep}`}
                  {...register(`step${currentStep}`, { required: true })}
                  placeholder={`Enter info for ${steps[currentStep].title}`}
                />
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
              <Label htmlFor="description">Pre Procedure</Label>
              <TextArea
                id="description"
                {...register("description", { required: true })}
                placeholder="Describe the purpose of the procedure"
              />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="description">Post Procedure</Label>
              <TextArea
                id="description"
                {...register("description", { required: true })}
                placeholder="Describe the purpose of the procedure"
              />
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
        <Button
          type="button"
          variant="primary"
          onClick={() => {
            console.log("Submit button clicked, isLastStep:", isLastStep); // Debug log
            handleSubmit(
              isLastStep ? handleFinalSubmit : handleNextStep,
              (errors) => {
                console.log("Form validation errors:", errors); // Debug log for validation errors
              }
            )();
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
    </Container>
  );
};

export default LabTestForm;
