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

// Reuse all styled components from ProcedureForm (copy them as-is)
// (DoctorsList, DoctorCard, StepHeader, Form, etc. — keep identical)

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

  min-width: 200px;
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

const MiddleWrapper = styled.label`
  width: 45%;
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

const PricingRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem; /* adjust spacing as needed */
  justify-content: space-between; /* spreads them out horizontally */
`;

interface ProductFormProps {
  currentStep: number;
  onNext: (data: any) => void;
  onSubmit: (data: any) => void;
  setCurrentStep: (step: number) => void;
  onShowProductPreview: (data: any) => void; // New prop to handle showing preview
}

const steps = [
  { title: "Basic Info" },
  { title: "Pricing and Duration" },
  { title: "Product Description" },
];

// Example supplier list (like availableDoctors)
const suppliers = [
  { name: "Supplier A", img: "/images/supplier1.png" },
  { name: "Supplier B", img: "/images/supplier2.png" },
  { name: "Supplier C", img: "/images/supplier3.png" },
];

const ProductForm: React.FC<ProductFormProps> = ({
  currentStep,
  onNext,
  onSubmit,
  setCurrentStep,
  onShowProductPreview,
}) => {
  const { register, handleSubmit } = useForm();
  const [categories, setCategories] = useState<string[]>([
    "Electronics",
    "Clothing",
  ]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [activeToggle, setActiveToggle] = useState(false);
  const [formData, setFormData] = useState<any>({});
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

  const toggleGuideline = (guideline: string) => {
    if (selectedGuidelines.includes(guideline)) {
      setSelectedGuidelines(selectedGuidelines.filter((g) => g !== guideline));
    } else {
      setSelectedGuidelines([...selectedGuidelines, guideline]);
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
    setSearch("");
  };

  const handleNextStep = (data: any) => {
    const stepData = {
      ...data,
      categories: selectedCategories,
      active: activeToggle,
    };
    setFormData((prev: any) => ({ ...prev, ...stepData }));
    onNext(stepData); // just go to next step
  };

  const handleFinalSubmit = (data: any) => {
    const finalData = {
      ...formData,
      ...data,
      categories: selectedCategories,
      active: activeToggle,
    };
    setFormData(finalData);
    // <-- this is correct
  };

  const isLastStep = currentStep === steps.length - 1;

  const handleFinalSubmitAndPreview = (data: any) => {
    const finalData = {
      ...formData,
      ...data,
      categories: selectedCategories,
      active: activeToggle,
      features: selectedGuidelines, // same as lab test features
    };

    setFormData(finalData);
    onShowProductPreview(finalData); // trigger DashboardModal preview
  };

  return (
    <Container>
      {/* Step header same as ProcedureForm */}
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
            <FormGroup>
              <Label>Product Name</Label>
              <FormField
                {...register("productName", { required: true })}
                placeholder="Enter product name"
              />
            </FormGroup>

            <FormGroup>
              <TopRow>
                <Label>Category</Label>
                <Label>Status</Label>
              </TopRow>
              <SearchRow>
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
                    {categories
                      .filter((c) =>
                        c.toLowerCase().includes(search.toLowerCase())
                      )
                      .map((cat) => (
                        <option key={cat} value={cat} />
                      ))}
                  </datalist>
                </SearchInputWrapper>
                <ToggleWrapper>
                  <ToggleCheckbox
                    type="checkbox"
                    checked={activeToggle}
                    onChange={() => setActiveToggle(!activeToggle)}
                  />
                  <Slider />
                </ToggleWrapper>
              </SearchRow>
              <BadgeContainer>
                {selectedCategories.map((cat) => (
                  <Badge key={cat}>{cat}</Badge>
                ))}
              </BadgeContainer>
            </FormGroup>

            <FormGroup>
              <Label>Upload Images</Label>
              <UploadBox htmlFor="upload-photo">
                <UploadLabel>
                  <IoIosAdd size={24} />
                  Upload Image
                </UploadLabel>
                <input
                  id="upload-photo"
                  type="file"
                  style={{ display: "none" }}
                />
              </UploadBox>
            </FormGroup>

            <FormGroup>
              <Label>What is it for?</Label>
              <TextArea
                {...register("description", { required: true })}
                placeholder="Describe the product"
              />
            </FormGroup>
          </FormContent>
        )}

        {currentStep === 1 && (
          <FormContent>
            <FormGroup>
              <TopRow>
                <Label>Product Cost</Label>
                <Label>Available Stock</Label>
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
                    placeholder="Stock"
                    {...register("stock", { required: true })}
                  />
                </MiddleWrapper>

                <ToggleWrapper>
                  <ToggleCheckbox
                    type="checkbox"
                    checked={activeToggle}
                    onChange={() => setActiveToggle(!activeToggle)}
                  />
                  <Slider />
                </ToggleWrapper>
              </SearchRow>
              <BadgeContainer>
                {selectedCategories.map((cat) => (
                  <Badge key={cat}>{cat}</Badge>
                ))}
              </BadgeContainer>
            </FormGroup>
            <FormGroup>
              <TopRow>
                <Label>Unit Type</Label>
                <Label>VAT Amt</Label>
                <Label>VAT Included?</Label>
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
                    placeholder="Stock"
                    {...register("stock", { required: true })}
                  />
                </MiddleWrapper>

                <ToggleWrapper>
                  <ToggleCheckbox
                    type="checkbox"
                    checked={activeToggle}
                    onChange={() => setActiveToggle(!activeToggle)}
                  />
                  <Slider />
                </ToggleWrapper>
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
            <FormGroup>
              <Label htmlFor={`step${currentStep}`}>Supplies Used</Label>
              <FormField
                id={`step${currentStep}`}
                {...register(`supplies`, { required: true })}
                placeholder={`Enter info for supplies`}
              />
            </FormGroup>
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
            <FormGroup>
              <Label htmlFor="beforeCare">Before Care Instructions</Label>
              <TextArea
                id="beforeCare"
                {...register("beforeCare", { required: true })}
                placeholder="Describe pre-procedure care instructions"
              />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="afterCare">After Care Instructions</Label>
              <TextArea
                id="afterCare"
                {...register("afterCare", { required: true })}
                placeholder="Describe post-procedure care instructions"
              />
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

export default ProductForm;
