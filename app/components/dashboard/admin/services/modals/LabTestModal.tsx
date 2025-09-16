import React, { useState } from "react";
import styled from "@emotion/styled";
import { AiOutlineClose } from "react-icons/ai";
import PreviewOne from "@/public/dashboard/services/preview/PreviewOne.svg";
import PreviewTwo from "@/public/dashboard/services/preview/PreviewTwo.svg";
import PreviewThree from "@/public/dashboard/services/preview/PreviewThree.svg";
import Image from "next/image";

import ProcedureTwo from "@/public/dashboard/services/form/ProcedureTwo.svg";
import ProcedureThree from "@/public/dashboard/services/form/ProcedureThree.svg";
import ProcedureFour from "@/public/dashboard/services/form/ProcedureFour.svg";
import ProcedureFive from "@/public/dashboard/services/form/ProcedureFive.svg";

import HealthOne from "@/public/dashboard/patient/patient-details/HealthOne.svg";
import HealthTwo from "@/public/dashboard/patient/patient-details/HealthTwo.svg";
import HealthThree from "@/public/dashboard/patient/patient-details/HealthThree.svg";
import HealthFour from "@/public/dashboard/patient/patient-details/HealthFour.svg";

import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store/store";
import { addLabTest } from "@/app/store/slices/serviceSlice";

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 5px;
  right: 5px;
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 20px;
    height: 20px;
  }
`;

const ModalContainer = styled.div`
  width: 600px;
  max-width: 90%;
  background: var(
    --Yellow-Linear,
    linear-gradient(245deg, #fff 0%, #fff8f1 97.81%)
  );
  border-radius: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  position: relative;
  min-height: 60vh;
`;

const ModalWrapper = styled.div`
  padding: 1em;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  gap: 0.5em;
`;

const ModalBody = styled.div`
  max-height: 500px; /* optional, can be removed if using fixed height */
  height: 900px; /* fixed height */
  overflow-y: auto; /* makes content scrollable if it exceeds height */
  display: flex;
  flex-direction: column;
  gap: 1em;
`;

const ModalBlocks = styled.div`
  padding: 1em;
  background: white;
  border-radius: 16px;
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

const ModalHeader = styled.div`
  color: #000;

  /* Button */
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 22.4px */
`;

const LeftContainer = styled.label`
  display: flex;
  gap: 2em;
`;
const RightContainer = styled.label`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
`;

const DoctorsList = styled.div`
  display: flex;
  flex-wrap: wrap;
  padding-top: 1em;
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

const ModalDescription = styled.div`
  margin-top: 0.5em;
  color: var(--text-secondary);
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

const RowOne = styled.div`
  display: flex;
  justify-content: space-between;
`;
const RowTwo = styled.div`
  display: flex;
  flex-direction: column;
`;
const TreatmentLeft = styled.div`
  display: flex;
  gap: 0.5em;
  align-items: center;
`;
const TreatmentName = styled.div``;
const TreatmentBadge = styled.div`
  font-size: 12px;
  color: #c20ebf;
  background: #fcddfc;
  padding: 0.2em 1em;
  border-radius: 1em;
`;
const TreatmentCode = styled.div``;
const ImageContainer = styled.div`
  display: flex;
  flex: 1;
  gap: 1em;
  justify-content: flex-start;
`;

const ToggleContainer = styled.label`
  display: flex;
  gap: 1em;
  align-items: center;
  padding-top: 1em;
`;

const ModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1em;
  padding-top: 1em;
`;

const Button = styled.button<{ variant?: "primary" | "secondary" }>`
  padding: 0.5em 1.2em;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: 0.2s;

  background-color: ${({ variant }) =>
    variant === "primary" ? "var(--color-primary)" : "white"};
  color: ${({ variant }) =>
    variant === "primary" ? "white" : "var(--color-primary)"};
  border: ${({ variant }) =>
    variant === "primary" ? "none" : "1px solid var(--color-primary)"};

  &:hover {
    opacity: 0.9;
  }
`;

interface LabTestModalProps {
  onDone: () => void;
  onEdit: (data: any) => void;
  onClose: () => void; // <--- added
  formData?: any;
}

const availableDoctors = [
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

const Label = styled.label`
  color: var(--Primary-Text, #342945);
  font-family: Urbanist;
  font-size: 16px;
  font-weight: 400;
  line-height: 140%;
`;

const PricingBlock = styled.label`
  display: flex;
  gap: 1em;
  justify-content: space-between;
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
const Price = styled.label`
  display: flex;
  flex-direction: column;
  font-size: 14px;
`;
const PriceAmount = styled.label`
  font-weight: 600;
`;
const PriceTag = styled.label`
  color: var(--text-secondary);
`;
const Duration = styled.label`
  display: flex;
  flex-direction: column;
  font-size: 14px;
`;
const DurationAmount = styled.label`
  font-weight: 600;
`;
const DurationTag = styled.label`
  color: var(--text-secondary);
`;

const FeatureBlock = styled.label``;
const FeatureContainer = styled.label`
  color: var(--text-secondary);
`;

const FeatureContainerRow = styled.label`
  color: var(--text-secondary);
`;

const LabTestModal: React.FC<LabTestModalProps> = ({
  onDone,
  onEdit,
  onClose,
  formData,
}) => {
  const imageList = [PreviewOne, PreviewTwo, PreviewThree];

  const dispatch: AppDispatch = useDispatch();
  const clinicId = useSelector((state: RootState) => state.clinic.clinic?.data.id);

  const featureList = [
    "Avoid alcohol for 24 hours before the procedure.",
    "Inform the doctor about any medications or supplements you're taking",
    "Wash your face thoroughly before the appointment.",
    "Come without makeup if possible.",
    "Eat a light meal before the procedure",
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
  const ingredientsList = [
    "Ingredients",
    "Ingredients",
    "Ingredients",
    "Ingredients",
  ];

  
  const [selectedGuidelines, setSelectedGuidelines] = useState<string[]>([]);
  const toggleGuideline = (guideline: string) => {
    if (selectedGuidelines.includes(guideline)) {
      setSelectedGuidelines(selectedGuidelines.filter((g) => g !== guideline));
    } else {
      setSelectedGuidelines([...selectedGuidelines, guideline]);
    }
  };
  const [selectedHealthProblems, setSelectedHealthProblems] = useState<string[]>([]);

  const healthProblems = [
    { id: "fever", label: "Fever", icon: HealthOne },
    { id: "digestion", label: "Digestion", icon: HealthTwo },
    { id: "skin", label: "Skin", icon: HealthThree },
    { id: "jointPain", label: "Joint Pain", icon: HealthFour },
  ];
  React.useEffect(() => {
    if (Array.isArray(formData?.healthProblems)) {
      setSelectedHealthProblems(formData.healthProblems);
    }
  }, [formData?.healthProblems]);
  const handleDone = async () => {
    try {
      if (!clinicId) {
        alert("Clinic ID is not available. Cannot submit.");
        return;
      }

      const normalizeGuidelines = (gl: any[]) =>
        (gl || []).map((g: any) =>
          typeof g === "string" ? { category: g } : { category: g?.category }
        );

      const healthProblemIdToLabel: Record<string, string> = {
        fever: "Fever",
        digestion: "Digestion",
        skin: "Skin",
        jointPain: "Joint Pain",
      };

      const toHealthProblemLabels = (ids: any[]) =>
        (ids || [])
          .map((id) => healthProblemIdToLabel[String(id)])
          .filter(Boolean);

      const payload = {
        testName: formData?.testName || "",
        description: formData?.description || "",
        department: Array.isArray(formData?.department) ? formData.department : [],
        testStatus: Boolean(formData?.testStatus),
        sampleType: Array.isArray(formData?.sampleType) ? formData.sampleType : [],
        healthProblems: toHealthProblemLabels(
          Array.isArray(formData?.healthProblems)
            ? formData.healthProblems
            : selectedHealthProblems
        ),
        testCost: Number(formData?.testCost) || 0,
        resultEstimate: Number(formData?.resultEstimate) || 0,
        prescription: Boolean(formData?.prescription),
        availability: formData?.availability === "Clinic" ? "Clinic" : "Home",
        vat: Number(formData?.vat) || 0,
        vatIncluded: Boolean(formData?.vatIncluded),
        clinicId: Number(clinicId),
        images: Array.isArray(formData?.images) ? formData.images : [],
        features: Array.isArray(formData?.features) ? formData.features : [],
        parameters: Array.isArray(formData?.parameters) ? formData.parameters : [],
        preProcedure: Array.isArray(formData?.preProcedure)
          ? formData.preProcedure
          : [],
        postProcedure: Array.isArray(formData?.postProcedure)
          ? formData.postProcedure
          : [],
        guidelines: normalizeGuidelines(formData?.guidelines || []),
      } as const;

      await dispatch(addLabTest(payload) as any);
      onDone();
    } catch (e) {
      console.error(e);
      alert("Failed to submit lab test. Please try again.");
    }
  };
  return (
    <Backdrop onClick={onClose}>
      <ModalContainer onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={onClose}>
          <AiOutlineClose />
        </CloseButton>

        <ModalWrapper>
          <ModalHeader>Review Lab Test details before saving</ModalHeader>
          <ModalBody>
            <ModalBlocks>
              <ModalHeader>Basic Information</ModalHeader>
              <RowOne>
                <TreatmentLeft>
                  <TreatmentName>{formData?.testName || "Lab Test"}</TreatmentName>
                  {Array.isArray(formData?.department) && formData.department.length > 0 && (
                    <TreatmentBadge>{formData.department[0]}</TreatmentBadge>
                  )}
                  <TreatmentCode>00P1</TreatmentCode>
                </TreatmentLeft>
                <ToggleWrapper>
                  <ToggleCheckbox type="checkbox" checked={!!formData?.testStatus} readOnly />
                  <Slider />
                </ToggleWrapper>
              </RowOne>
              <RowTwo>
                <ModalDescription>
                  {formData?.description || ""}
                </ModalDescription>
                <ImageContainer>
                  {formData?.images?.length > 0
                    ? formData.images.slice(0, 3).map((image: string, index: number) => (
                        <Image
                          key={index}
                          src={image}
                          width={170}
                          height={100}
                          alt={`Preview ${index + 1}`}
                          style={{ objectFit: "cover", borderRadius: "8px" }}
                        />
                      ))
                    : imageList.map((image, index) => (
                        <Image
                          key={index}
                          src={image}
                          width={170}
                          height={100}
                          alt={`Preview ${index + 1}`}
                        />
                      ))}
                </ImageContainer>
              </RowTwo>
            </ModalBlocks>
            <ModalBlocks>
              <HealthProblemRow>
                <Label>Suggested For</Label>
                <HealthProblemRowInner>
                  {healthProblems
                    .filter((p) => selectedHealthProblems.includes(p.id))
                    .map((problem) => (
                      <HealthIconContainer
                        key={problem.id}
                        isSelected
                        isEditable={false}
                      >
                        <Image
                          src={problem.icon}
                          alt={problem.label}
                          width={40}
                          height={40}
                        />
                        <HealthIconLabel isSelected>
                          {problem.label}
                        </HealthIconLabel>
                      </HealthIconContainer>
                    ))}
                </HealthProblemRowInner>
              </HealthProblemRow>
            </ModalBlocks>
            <ModalBlocks>
              <ModalHeader>Pricing & Duration</ModalHeader>
              <PricingBlock>
                <LeftContainer>
                  <Price>
                    <PriceAmount>Rs. {formData?.testCost || "0"}</PriceAmount>
                    <PriceTag>Price</PriceTag>
                  </Price>
                  <Duration>
                    <DurationAmount>{formData?.resultEstimate || ""}</DurationAmount>
                    <DurationTag>Result Estimate</DurationTag>
                  </Duration>
                </LeftContainer>
                <RightContainer>
                  Prescription?
                  <ToggleWrapper>
                    <ToggleCheckbox type="checkbox" checked={!!formData?.prescription} readOnly />
                    <Slider />
                  </ToggleWrapper>
                </RightContainer>
              </PricingBlock>
              <PricingBlock>
                <LeftContainer>
                  <Price>
                    <PriceAmount>{formData?.availability === "Clinic" ? "Clinic" : "Home"}</PriceAmount>
                    <PriceTag>Availability</PriceTag>
                  </Price>
                  <Duration>
                    <DurationAmount>{formData?.vat || 0}%</DurationAmount>
                    <DurationTag> VAT</DurationTag>
                  </Duration>
                </LeftContainer>
                <RightContainer>
                  VAT Included?
                  <ToggleWrapper>
                    <ToggleCheckbox type="checkbox" checked={!!formData?.vatIncluded} readOnly />
                    <Slider />
                  </ToggleWrapper>
                </RightContainer>
              </PricingBlock>
              <FeatureBlock>
                <ModalHeader>What we offer</ModalHeader>
                <FeatureContainer as="div">
                  <ul
                    style={{
                      paddingLeft: "1.2em",
                      margin: 0,
                      listStyleType: "disc", // ensures bullets show
                    }}
                  >
                    {(formData?.features || featureList).map((feature: string, idx: number) => (
                      <li
                        key={idx}
                        style={{ fontSize: "14px", marginBottom: "0.5em" }}
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                </FeatureContainer>
              </FeatureBlock>
            </ModalBlocks>

            <ModalBlocks>
              <ModalHeader>Preparation Info</ModalHeader>
              <PricingBlock>
                {typeof formData?.downtime !== "undefined" && (
                  <Price>
                    <PriceAmount>{String(formData.downtime)}</PriceAmount>
                    <PriceTag>Downtime</PriceTag>
                  </Price>
                )}
                {formData?.painLevel && (
                  <Duration>
                    <DurationAmount>{formData.painLevel}</DurationAmount>
                    <DurationTag>Pain Level</DurationTag>
                  </Duration>
                )}
                {Array.isArray(formData?.suppliesUsed) && formData.suppliesUsed.length > 0 && (
                  <Duration>
                    <DurationAmount>{formData.suppliesUsed.join(", ")}</DurationAmount>
                    <DurationTag>Supplies Used</DurationTag>
                  </Duration>
                )}
                {formData?.estimatedDuration && (
                  <Duration>
                    <DurationAmount>{formData.estimatedDuration}</DurationAmount>
                    <DurationTag>Estimated Duration</DurationTag>
                  </Duration>
                )}
              </PricingBlock>
              {Array.isArray(formData?.parameters) && formData.parameters.length > 0 && (
                <FeatureContainer as="div">
                  <ul
                    style={{
                      paddingLeft: "1.2em",
                      margin: 0,
                      listStyleType: "disc",
                    }}
                  >
                    {formData.parameters.map((p: string, idx: number) => (
                      <li
                        key={idx}
                        style={{ fontSize: "14px", marginBottom: "0.5em" }}
                      >
                        {p}
                      </li>
                    ))}
                  </ul>
                </FeatureContainer>
              )}
              <ScrollableBadgeContainer>
                {(formData?.guidelines || guidelines).map((guideline: any) => {
                  const text = typeof guideline === "string" ? guideline : guideline?.category;
                  return (
                    <SelectableBadge key={text} selected>
                      {text}
                    </SelectableBadge>
                  );
                })}
              </ScrollableBadgeContainer>
            </ModalBlocks>
            <ModalBlocks>
              <ModalHeader>Product Description</ModalHeader>
              {Array.isArray(formData?.keyIngredients) && formData.keyIngredients.length > 0 && (
                <>
                  <Label>Key Ingredients</Label>
                  <FeatureContainerRow as="div">
                    <ul
                      style={{
                        paddingLeft: "1.2em",
                        margin: 0,
                        listStyleType: "disc",
                        display: "flex",
                        gap: "1.5em",
                      }}
                    >
                      {formData.keyIngredients.map((feature: string, idx: number) => (
                        <li
                          key={idx}
                          style={{ fontSize: "14px", marginBottom: "0.5em" }}
                        >
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </FeatureContainerRow>
                </>
              )}
              {Array.isArray(formData?.preProcedure) && formData.preProcedure.length > 0 && (
                <FeatureContainerRow as="div">
                  <Label>Pre Procedure</Label>
                  <ul
                    style={{
                      paddingLeft: "1.2em",
                      margin: 0,
                      listStyleType: "disc",
                    }}
                  >
                    {formData.preProcedure.map((feature: string, idx: number) => (
                      <li
                        key={idx}
                        style={{ fontSize: "14px", marginBottom: "0.5em" }}
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                </FeatureContainerRow>
              )}
              {Array.isArray(formData?.postProcedure) && formData.postProcedure.length > 0 && (
                <FeatureContainerRow as="div">
                  <Label>Post Procedure</Label>
                  <ul
                    style={{
                      paddingLeft: "1.2em",
                      margin: 0,
                      listStyleType: "disc",
                    }}
                  >
                    {formData.postProcedure.map((feature: string, idx: number) => (
                      <li
                        key={idx}
                        style={{ fontSize: "14px", marginBottom: "0.5em" }}
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                </FeatureContainerRow>
              )}
            </ModalBlocks>
          </ModalBody>
          <ModalFooter>
            <Button variant="secondary" onClick={() => onEdit(formData)}>
              Edit
            </Button>
            <Button variant="primary" onClick={handleDone}>
              Done
            </Button>
          </ModalFooter>
        </ModalWrapper>
      </ModalContainer>
    </Backdrop>
  );
};

export default LabTestModal;
