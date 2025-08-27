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
  justify-content: space-between;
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
  onEdit: () => void;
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

  const [tags, setTags] = useState(["New", "Best Seller", "Discount"]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const toggleTag = (tag: string) => {
    setSelectedTags(
      selectedTags.includes(tag)
        ? selectedTags.filter((t) => t !== tag)
        : [...selectedTags, tag]
    );
  };
  const [selectedGuidelines, setSelectedGuidelines] = useState<string[]>([]);
  const toggleGuideline = (guideline: string) => {
    if (selectedGuidelines.includes(guideline)) {
      setSelectedGuidelines(selectedGuidelines.filter((g) => g !== guideline));
    } else {
      setSelectedGuidelines([...selectedGuidelines, guideline]);
    }
  };
  const [selectedHealthProblems, setSelectedHealthProblems] = useState<
    string[]
  >([]);

  const handleHealthProblemClick = (id: string) => {
    if (selectedHealthProblems.includes(id)) {
      setSelectedHealthProblems(selectedHealthProblems.filter((p) => p !== id));
    } else {
      setSelectedHealthProblems([...selectedHealthProblems, id]);
    }
  };

  const healthProblems = [
    { id: "fever", label: "Fever", icon: HealthOne },
    { id: "digestion", label: "Digestion", icon: HealthTwo },
    { id: "skin", label: "Skin", icon: HealthThree },
    { id: "jointPain", label: "Joint Pain", icon: HealthFour },
  ];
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
                  <TreatmentName>Hair Transplant</TreatmentName>
                  <TreatmentBadge>Dermatology</TreatmentBadge>
                  <TreatmentCode>00P1</TreatmentCode>
                </TreatmentLeft>
                <ToggleWrapper>
                  <ToggleCheckbox type="checkbox" />
                  <Slider />
                </ToggleWrapper>
              </RowOne>
              <RowTwo>
                <ModalDescription>
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                  Natus, excepturi. Culpa earum eum impedit. Officia dolorum
                  quasi temporibus veniam. Vel est consequatur voluptatibus
                  corrupti expedita sint, perspiciatis enim aut molestias,
                  fugiat recusandae voluptatem obcaecati maxime facilis deserunt
                  vitae,
                </ModalDescription>
                <ImageContainer>
                  {imageList.map((image, index) => (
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
                        style={{ display: "none" }}
                      />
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
                    <PriceAmount>Rs. 8000</PriceAmount>
                    <PriceTag>Price</PriceTag>
                  </Price>
                  <Duration>
                    <DurationAmount>6</DurationAmount>
                    <DurationTag>Stock Available</DurationTag>
                  </Duration>
                </LeftContainer>
                <RightContainer>
                  Prescription?
                  <ToggleWrapper>
                    <ToggleCheckbox type="checkbox" />
                    <Slider />
                  </ToggleWrapper>
                </RightContainer>
              </PricingBlock>
              <PricingBlock>
                <LeftContainer>
                  <Price>
                    <PriceAmount>Bottle</PriceAmount>
                    <PriceTag>Unit Type</PriceTag>
                  </Price>
                  <Duration>
                    <DurationAmount>12%</DurationAmount>
                    <DurationTag> VAT</DurationTag>
                  </Duration>
                </LeftContainer>
                <RightContainer>
                  Prescription?
                  <ToggleWrapper>
                    <ToggleCheckbox type="checkbox" />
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
                    {featureList.map((feature, idx) => (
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
                <Price>
                  <PriceAmount>After 12 months</PriceAmount>
                  <PriceTag>Downtime</PriceTag>
                </Price>
                <Duration>
                  <DurationAmount>4Hrs - 8Hrs</DurationAmount>
                  <DurationTag>Pain Level</DurationTag>
                </Duration>
                <Duration>
                  <DurationAmount>Syringes</DurationAmount>
                  <DurationTag>Supplies Used</DurationTag>
                </Duration>
                <Duration>
                  <DurationAmount>Injection</DurationAmount>
                  <DurationTag>Estimated Duration</DurationTag>
                </Duration>
              </PricingBlock>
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
              <FeatureBlock>
                <FeatureContainer as="div">
                  <ul
                    style={{
                      paddingLeft: "1.2em",
                      margin: 0,
                      listStyleType: "disc", // ensures bullets show
                    }}
                  >
                    {featureList.map((feature, idx) => (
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
              <ModalHeader>Product Description</ModalHeader>
              <Label>Key Ingredients</Label>
              <FeatureContainerRow as="div">
                <ul
                  style={{
                    paddingLeft: "1.2em",
                    margin: 0,
                    listStyleType: "disc", // ensures bullets show
                    display: "flex",
                    gap: "1.5em",
                  }}
                >
                  {ingredientsList.map((feature, idx) => (
                    <li
                      key={idx}
                      style={{ fontSize: "14px", marginBottom: "0.5em" }}
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
              </FeatureContainerRow>
              <ScrollableBadgeContainer>
                {tags.map((tag: string) => (
                  <SelectableBadge
                    key={tag}
                    selected={selectedTags.includes(tag)}
                    onClick={() => toggleTag(tag)}
                  >
                    {tag}
                  </SelectableBadge>
                ))}
              </ScrollableBadgeContainer>

              <FeatureContainerRow as="div">
                <ul
                  style={{
                    paddingLeft: "1.2em",
                    margin: 0,
                    listStyleType: "disc", // ensures bullets show
                  }}
                >
                  {featureList.map((feature, idx) => (
                    <li
                      key={idx}
                      style={{ fontSize: "14px", marginBottom: "0.5em" }}
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
              </FeatureContainerRow>
            </ModalBlocks>
          </ModalBody>
          <ModalFooter>
            <Button variant="secondary" onClick={onEdit}>
              Edit
            </Button>
            <Button variant="primary" onClick={onDone}>
              Done
            </Button>
          </ModalFooter>
        </ModalWrapper>
      </ModalContainer>
    </Backdrop>
  );
};

export default LabTestModal;
