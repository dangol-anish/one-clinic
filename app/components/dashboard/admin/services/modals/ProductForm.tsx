import React, { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import styled from "@emotion/styled";
import { AiOutlineCheck, AiOutlinePlus, AiOutlineSearch } from "react-icons/ai";
import { IoIosAdd } from "react-icons/io";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store/store";
import { addProduct, editProduct, fetchMarketplaceItems } from "@/app/store/slices/serviceSlice";
import { base64ToDataUrl } from "@/app/utils/base64ToUrl";
import ProcedureFive from "@/public/dashboard/services/form/ProcedureFive.svg";
import ProcedureFour from "@/public/dashboard/services/form/ProcedureFour.svg";
import ProcedureOne from "@/public/dashboard/services/form/ProcedureOne.svg";
import ProcedureThree from "@/public/dashboard/services/form/ProcedureThree.svg";
import ProcedureTwo from "@/public/dashboard/services/form/ProcedureTwo.svg";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { getAvatarSrc } from "@/app/utils/imageUtils";

// Helper to convert file to base64
const toBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });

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
  gap: 1em;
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

const MiddleWrapper = styled.label`
  width: 45%;
`;

const ToggleContainer = styled.label`
  display: flex;
  gap: 1em;
  align-items: center;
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

const PricingRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem; /* adjust spacing as needed */
  justify-content: space-between; /* spreads them out horizontally */
`;

interface ProductFormProps {
  onClose: () => void;
  onShowPreview: (data: ProductFormData) => void;
  initialData?: ProductFormData;
  isEditing?: boolean;
  productId?: string;
}

type ProductFormData = {
  productName: string;
  description: string;
  department: string[];
  productStatus: boolean;
  cost: number;
  availableStock: number;
  prescription: boolean;
  unitType: string;
  vat: number;
  vatIncluded: boolean;
  images: string[];
  features: string[];
  keyIngredients: string[];
  guidelines: string[];
  preProcedure: string[];
  postProcedure: string[];
  clinicId: string;
};

const steps = [
  { title: "Basic Info" },
  { title: "Pricing & Stock" },
  { title: "Product Details" },
];

// Example supplier list (like availableDoctors)
const suppliers = [
  { name: "Supplier A", img: "/images/supplier1.png" },
  { name: "Supplier B", img: "/images/supplier2.png" },
  { name: "Supplier C", img: "/images/supplier3.png" },
];

const ProductForm: React.FC<ProductFormProps> = ({
  onClose,
  onShowPreview,
  initialData,
  isEditing,
  productId,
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
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<ProductFormData>({
    defaultValues: initialData || {
      productName: "",
      description: "",
      department: [],
      productStatus: true,
      cost: 0,
      availableStock: 0,
      prescription: false,
      unitType: "",
      vat: 0,
      vatIncluded: false,
      images: [],
      features: [],
      keyIngredients: [],
      guidelines: [],
      preProcedure: [],
      postProcedure: [],
    },
  });

  const dispatch: AppDispatch = useDispatch();
  const clinicId = useSelector(
    (state: RootState) => state.clinic.clinic?.data.id
  );
  const { status, error } = useSelector((state: RootState) => state.service);

  const [currentStep, setCurrentStep] = useState(0);
  const [categoryInput, setCategoryInput] = useState("");
  const [whatWeOfferInput, setWhatWeOfferInput] = useState("");
  const [suppliesUsedInput, setSuppliesUsedInput] = useState("");
  const [beforeCareInput, setBeforeCareInput] = useState("");
  const [afterCareInput, setAfterCareInput] = useState("");

  useEffect(() => {
    if (initialData) {
      reset({
        ...initialData,
        productStatus: initialData.productStatus ?? true,
        prescription: initialData.prescription ?? false,
        vatIncluded: initialData.vatIncluded ?? false,
      });
    }
  }, [initialData, reset]);

  const selectedCategories = watch("department") || [];
  const selectedGuidelines = watch("guidelines") || [];
  const uploadedImages = watch("images") || [];
  const selectedFeatures = watch("features") || [];
  const selectedKeyIngredients = watch("keyIngredients") || [];
  const selectedPreProcedure = watch("preProcedure") || [];
  const selectedPostProcedure = watch("postProcedure") || [];

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const base64Promises = files.map((file) => toBase64(file));
      const newBase64Images = await Promise.all(base64Promises);
      const currentImages = watch("images") || [];
      setValue("images", [...currentImages, ...newBase64Images]);
    }
  };

  const handleRemoveImage = (index: number) => {
    const currentImages = watch("images") || [];
    const newImages = currentImages.filter((_, i) => i !== index);
    setValue("images", newImages);
  };

  const toggleSelection = (field: "guidelines", value: string) => {
    const currentValues = (watch(field) as string[]) || [];
    const newValues = currentValues.includes(value)
      ? currentValues.filter((v) => v !== value)
      : [...currentValues, value];
    setValue(field, newValues as any);
  };

  const handleCategoryAdd = () => {
    if (
      categoryInput.trim() &&
      !selectedCategories.includes(categoryInput.trim())
    ) {
      setValue("department", [...selectedCategories, categoryInput.trim()]);
      setCategoryInput("");
    }
  };

  const handleCategoryKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleCategoryAdd();
    }
  };

  const removeCategory = (categoryToRemove: string) => {
    setValue(
      "department",
      selectedCategories.filter((cat) => cat !== categoryToRemove)
    );
  };

  const handleFeaturesAdd = () => {
    if (
      whatWeOfferInput.trim() &&
      !selectedFeatures.includes(whatWeOfferInput.trim())
    ) {
      setValue("features", [...selectedFeatures, whatWeOfferInput.trim()]);
      setWhatWeOfferInput("");
    }
  };

  const handleFeaturesKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleFeaturesAdd();
    }
  };

  const removeFeature = (itemToRemove: string) => {
    setValue(
      "features",
      selectedFeatures.filter((item) => item !== itemToRemove)
    );
  };

  const handleKeyIngredientsAdd = () => {
    if (
      suppliesUsedInput.trim() &&
      !selectedKeyIngredients.includes(suppliesUsedInput.trim())
    ) {
      setValue("keyIngredients", [
        ...selectedKeyIngredients,
        suppliesUsedInput.trim(),
      ]);
      setSuppliesUsedInput("");
    }
  };

  const handleKeyIngredientsKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleKeyIngredientsAdd();
    }
  };

  const removeKeyIngredient = (itemToRemove: string) => {
    setValue(
      "keyIngredients",
      selectedKeyIngredients.filter((item) => item !== itemToRemove)
    );
  };

  const handlePreProcedureAdd = () => {
    if (
      beforeCareInput.trim() &&
      !selectedPreProcedure.includes(beforeCareInput.trim())
    ) {
      setValue("preProcedure", [
        ...selectedPreProcedure,
        beforeCareInput.trim(),
      ]);
      setBeforeCareInput("");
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
      afterCareInput.trim() &&
      !selectedPostProcedure.includes(afterCareInput.trim())
    ) {
      setValue("postProcedure", [
        ...selectedPostProcedure,
        afterCareInput.trim(),
      ]);
      setAfterCareInput("");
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

  const onError = (errors: any) => {
    for (const key in errors) {
      if (errors[key]?.message) {
        toast.error(errors[key].message);
      }
    }
  };

  const handleFinalSubmit = async (data: ProductFormData) => {
    console.log(
      "Clinic ID from Redux store:",
      clinicId,
      "Type:",
      typeof clinicId
    );
    if (!clinicId) {
      alert("Clinic ID is not available. Cannot submit.");
      return;
    }

    const payload = {
      productName: data.productName,
      description: data.description || "",
      department: data.department || [],
      productStatus: data.productStatus,
      cost: Number(data.cost) || 0,
      availableStock: Number(data.availableStock) || 0,
      prescription: data.prescription,
      unitType: data.unitType,
      vat: Number(data.vat) || 0,
      vatIncluded: data.vatIncluded,
      images: data.images || [],
      features: data.features || [],
      keyIngredients: data.keyIngredients || [],
      guidelines: (data.guidelines || []).map((g: string) => ({ category: g })),
      preProcedure: data.preProcedure || [],
      postProcedure: data.postProcedure || [],
      clinicId: clinicId,
    };
    console.log("Payload to send:", payload);
    console.log("Payload JSON stringified:", JSON.stringify(payload, null, 2));

    try {
      if (isEditing && productId) {
        console.log(
          "[ProductForm] Editing Product ID:",
          productId,
          "Clinic ID:",
          clinicId
        );
        await dispatch(editProduct({ clinicId, id: productId, data: payload })).unwrap();
        toast.success("Product updated successfully!");
      } else {
        await dispatch(addProduct(payload)).unwrap();
        toast.success("Product added successfully!");
      }
      if (clinicId) {
        dispatch(fetchMarketplaceItems(String(clinicId)));
      }
      setTimeout(() => {
        onClose();
      }, 500); // Add a small delay before closing the modal
    } catch (err: any) {
      toast.error(err.message || "An error occurred during submission.");
    }
  };

  const handlePreviewClick = () => {
    const currentFormData = getValues();
    onShowPreview(currentFormData);
  };

  const isLastStep = currentStep === steps.length - 1;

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

      <Form onSubmit={handleSubmit(handleFinalSubmit, onError)}>
        {currentStep === 0 && (
          <FormContent>
            <FormGroup>
              <Label>Product Name</Label>
              <FormField
                {...register("productName", { required: "Product Name is required" })}
                placeholder="Enter product name"
              />
            </FormGroup>
            <FormGroup>
              <Label>Category</Label>
              <TopRow>
                <SearchInputWrapper style={{ width: "100%" }}>
                  <SearchIcon />
                  <SearchInput
                    placeholder="Enter category and press Enter"
                    value={categoryInput}
                    onChange={(e) => setCategoryInput(e.target.value)}
                    onKeyDown={handleCategoryKeyDown}
                  />
                  <PlusIcon onClick={handleCategoryAdd} />
                </SearchInputWrapper>
                <Controller
                  name="productStatus"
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
                {selectedCategories.map((cat: string) => (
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
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "10px",
                  marginTop: "10px",
                }}
              >
                {uploadedImages.map((image, index) => (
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
                      onClick={() => handleRemoveImage(index)}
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
              <Label>What is it for?</Label>
              <TextArea
                {...register("description", { required: "Description is required" })}
                placeholder="Describe the purpose of the product"
              />
            </FormGroup>
          </FormContent>
        )}

        {currentStep === 1 && (
          <FormContent>
            <FormRow>
              <FormGroup>
                <Label>Product Cost</Label>
                <FormField
                  type="text"
                  {...register("cost", {
                    required: "Product Cost is required",
                    valueAsNumber: true, // Keep valueAsNumber to convert to number for validation
                  })}
                  placeholder="Enter cost"
                  onChange={(e) => {
                    const value = e.target.value;
                    const filteredValue = value.replace(/[^0-9.]/g, ''); // Allow digits and a single decimal point
                    const finalValue = filteredValue.split('.').slice(0, 2).join('.'); // Ensure only one decimal point
                    setValue("cost", finalValue);
                  }}
                />
              </FormGroup>
              <FormGroup>
                <Label>Available Stock</Label>
                <FormField
                  type="text"
                  {...register("availableStock", {
                    required: "Available Stock is required",
                    valueAsNumber: true,
                  })}
                  placeholder="Enter stock quantity"
                  onChange={(e) => {
                    const value = e.target.value;
                    const filteredValue = value.replace(/[^0-9]/g, ''); // Only allow digits for stock
                    setValue("availableStock", filteredValue);
                  }}
                />
              </FormGroup>
            </FormRow>
            <FormRow>
              <FormGroup>
                <Label>Unit Type</Label>
                <FormField
                  {...register("unitType", { required: "Unit Type is required" })}
                  placeholder="e.g., pieces, bottles, boxes"
                />
              </FormGroup>
              <FormGroup>
                <Label>VAT Amount</Label>
                <FormField
                  type="text"
                  {...register("vat", {
                    required: "VAT Amount is required",
                    valueAsNumber: true,
                    max: {
                      value: 100,
                      message: "VAT amount cannot exceed 100%",
                    },
                  })}
                  placeholder="Enter VAT amount"
                  onChange={(e) => {
                    const value = e.target.value;
                    const filteredValue = value.replace(/[^0-9.]/g, ''); // Allow digits and a single decimal point
                    const finalValue = filteredValue.split('.').slice(0, 2).join('.'); // Ensure only one decimal point
                    setValue("vat", finalValue);
                  }}
                />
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
                    onKeyDown={handleFeaturesKeyDown}
                  />
                  <PlusIcon onClick={handleFeaturesAdd} />
              </SearchInputWrapper>
              <BadgeContainer>
                {selectedFeatures.map((item: string) => (
                  <Badge key={item}>
                    {item}
                    <button
                      type="button"
                      onClick={() => removeFeature(item)}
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
              <Controller
                name="prescription"
                control={control}
                render={({ field }) => (
                  <ToggleContainer>
                    <Label>Requires prescription?</Label>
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
            <FormGroup>
              <Controller
                name="vatIncluded"
                control={control}
                render={({ field }) => (
                  <ToggleContainer>
                    <Label>VAT included in price?</Label>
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
            <FormGroup>
              <Label>Key Ingredients</Label>
              <SearchInputWrapper style={{ width: "100%" }}>
                  <SearchIcon />
                  <SearchInput
                    placeholder="Enter ingredient and press Enter"
                    value={suppliesUsedInput}
                    onChange={(e) => setSuppliesUsedInput(e.target.value)}
                    onKeyDown={handleKeyIngredientsKeyDown}
                  />
                  <PlusIcon onClick={handleKeyIngredientsAdd} />
              </SearchInputWrapper>
              <BadgeContainer>
                {selectedKeyIngredients.map((item: string) => (
                  <Badge key={item}>
                    {item}
                    <button
                      type="button"
                      onClick={() => removeKeyIngredient(item)}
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
              <Label>Guidelines</Label>
              <ScrollableBadgeContainer>
                {[
                  "Pre and Post Care",
                  "Post Procedure",
                  "How to Use",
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
              <Label>Pre-Procedure Instructions</Label>
              <SearchInputWrapper style={{ width: "100%" }}>
                  <SearchIcon />
                  <SearchInput
                    placeholder="Enter instruction and press Enter"
                    value={beforeCareInput}
                    onChange={(e) => setBeforeCareInput(e.target.value)}
                    onKeyDown={handlePreProcedureKeyDown}
                  />
                  <PlusIcon onClick={handlePreProcedureAdd} />
              </SearchInputWrapper>
              <BadgeContainer>
                {selectedPreProcedure.map((item: string) => (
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
              <Label>Post-Procedure Instructions</Label>
              <SearchInputWrapper style={{ width: "100%" }}>
                  <SearchIcon />
                  <SearchInput
                    placeholder="Enter instruction and press Enter"
                    value={afterCareInput}
                    onChange={(e) => setAfterCareInput(e.target.value)}
                    onKeyDown={handlePostProcedureKeyDown}
                  />
                  <PlusIcon onClick={handlePostProcedureAdd} />
              </SearchInputWrapper>
              <BadgeContainer>
                {selectedPostProcedure.map((item: string) => (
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
          onClick={async () => {
            let isValid = false;
            let fieldsToValidate: (keyof ProductFormData)[] = [];
            let hasArrayErrors = false; // Flag to track if any array errors were set

            if (currentStep === 0) {
              fieldsToValidate = ["productName", "description", "productStatus"];
              if (selectedCategories.length === 0) {
                setError("department", { type: "required", message: "At least one category is required" });
                hasArrayErrors = true;
              } else {
                // Clear error if it was previously set and now valid
                if (errors.department) clearErrors("department");
              }
              if (uploadedImages.length === 0) {
                setError("images", { type: "required", message: "At least one image is required" });
                hasArrayErrors = true;
              } else {
                if (errors.images) clearErrors("images");
              }
            } else if (currentStep === 1) {
              fieldsToValidate = ["cost", "availableStock", "unitType", "vat", "prescription", "vatIncluded"];
              if (selectedFeatures.length === 0) {
                setError("features", { type: "required", message: "At least one feature is required" });
                hasArrayErrors = true;
              } else {
                if (errors.features) clearErrors("features");
              }
            } else if (currentStep === 2) {
              fieldsToValidate = []; // No direct input fields to trigger for step 2, handled by array checks
              if (selectedKeyIngredients.length === 0) {
                setError("keyIngredients", { type: "required", message: "At least one key ingredient is required" });
                hasArrayErrors = true;
              } else {
                if (errors.keyIngredients) clearErrors("keyIngredients");
              }
              if (selectedGuidelines.length === 0) {
                setError("guidelines", { type: "required", message: "At least one guideline is required" });
                hasArrayErrors = true;
              } else {
                if (errors.guidelines) clearErrors("guidelines");
              }
              if (selectedPreProcedure.length === 0) {
                setError("preProcedure", { type: "required", message: "At least one pre-procedure instruction is required" });
                hasArrayErrors = true;
              } else {
                if (errors.preProcedure) clearErrors("preProcedure");
              }
              if (selectedPostProcedure.length === 0) {
                setError("postProcedure", { type: "required", message: "At least one post-procedure instruction is required" });
                hasArrayErrors = true;
              } else {
                if (errors.postProcedure) clearErrors("postProcedure");
              }
            }

            isValid = await trigger(fieldsToValidate);

            // Combine validation results: if trigger() found errors OR if we manually set array errors
            if (!isValid || hasArrayErrors) {
              isValid = false; // Ensure isValid is false if any errors exist
              console.log("Validation errors:", errors);
              for (const key in errors) {
                if (errors[key]?.message) {
                  toast.error(errors[key].message);
                }
              }
            }

            if (isValid) {
              isLastStep
                ? handleSubmit(handleFinalSubmit, onError)()
                : setCurrentStep(currentStep + 1);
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
      <ToastContainer />
    </Container>
  );
};

export default ProductForm;
