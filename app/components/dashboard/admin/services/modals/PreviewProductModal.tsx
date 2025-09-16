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

const ModalHeader = styled.div`
  color: #000;

  /* Button */
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 22.4px */
`;

const ModalHeaderLight = styled.div`
  color: #000;

  /* Button */
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 22.4px */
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

interface PreviewProcedureModalProps {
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

const LeftContainer = styled.label`
  display: flex;
  gap: 2em;
`;
const RightContainer = styled.label`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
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

interface PreviewProductModalProps {
  onDone: () => void;
  onEdit: () => void;
  onClose: () => void;
  formData?: any;
}

const PreviewProductModal: React.FC<PreviewProductModalProps> = ({
  onDone,
  onEdit,
  onClose,
  formData,
}) => {
  const imageList = [PreviewOne, PreviewTwo, PreviewThree];

  // Parse comma-separated strings into arrays
  const parseCommaSeparated = (text: any) => {
    if (!text) return [];
    if (typeof text === "string") {
      return text
        .split(",")
        .map((item) => item.trim())
        .filter((item) => item);
    } else if (Array.isArray(text)) {
      return text.map(String); // convert each item to string
    } else {
      return [String(text)];
    }
  };

  const featuresList = formData?.features || [];
  const keyIngredientsList = formData?.keyIngredients || [];
  const preProcedureList = formData?.preProcedure || [];
  const postProcedureList = formData?.postProcedure || [];

  const preProcedureArray = Array.isArray(preProcedureList)
    ? preProcedureList
    : typeof preProcedureList === "string"
    ? preProcedureList.split(",").map((item) => item.trim())
    : [];

  const postProcedureArray = Array.isArray(postProcedureList)
    ? postProcedureList
    : typeof postProcedureList === "string"
    ? postProcedureList.split(",").map((item) => item.trim())
    : [];

  return (
    <Backdrop onClick={onClose}>
      <ModalContainer onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={onClose}>
          <AiOutlineClose />
        </CloseButton>
        <ModalWrapper>
          <ModalHeader>Review product details before saving</ModalHeader>
          <ModalBody>
            <ModalBlocks>
              <ModalHeader>Basic Information</ModalHeader>
              <RowOne>
                <TreatmentLeft>
                  <TreatmentName>
                    {formData?.productName || "Sample Product"}
                  </TreatmentName>
                  {formData?.department?.length > 0 && (
                    <TreatmentBadge>{formData.department[0]}</TreatmentBadge>
                  )}
                  <TreatmentCode>00P1</TreatmentCode>
                </TreatmentLeft>
                <ToggleWrapper>
                  <ToggleCheckbox
                    type="checkbox"
                    checked={formData?.productStatus || false}
                    readOnly
                  />
                  <Slider />
                </ToggleWrapper>
              </RowOne>
              <RowTwo>
                <ModalDescription>
                  {formData?.description ||
                    "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Natus, excepturi. Culpa earum eum impedit. Officia dolorum quasi temporibus veniam. Vel est consequatur voluptatibus corrupti expedita sint, perspiciatis enim aut molestias, fugiat recusandae voluptatem obcaecati maxime facilis deserunt vitae,"}
                </ModalDescription>
                <ImageContainer>
                  {formData?.images?.length > 0
                    ? formData.images
                        .slice(0, 3)
                        .map((image: string, index: number) => (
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
              <ModalHeader>Pricing & Stock</ModalHeader>
              <PricingBlock>
                <LeftContainer>
                  <Price>
                    <PriceAmount>
                      Rs. {formData?.cost || "8000"} per {formData?.unitType || "unit"}
                    </PriceAmount>
                    <PriceTag>Product Cost</PriceTag>
                  </Price>
                  <Duration>
                    <DurationAmount>
                      {formData?.availableStock || "150"}
                    </DurationAmount>
                    <DurationTag>Available Stock</DurationTag>
                  </Duration>
                </LeftContainer>
                <RightContainer>
                  Prescription?
                  <ToggleWrapper>
                    <ToggleCheckbox 
                      type="checkbox" 
                      checked={formData?.prescription || false}
                      readOnly
                    />
                    <Slider />
                  </ToggleWrapper>
                </RightContainer>
              </PricingBlock>
              <PricingBlock>
                <LeftContainer>
                  <Price>
                    <PriceAmount>{formData?.unitType || "Tube"}</PriceAmount>
                    <PriceTag>Unit Type</PriceTag>
                  </Price>
                  <Duration>
                    <DurationAmount>
                      {formData?.vat || "5"}%
                    </DurationAmount>
                    <DurationTag>VAT</DurationTag>
                  </Duration>
                </LeftContainer>
                <RightContainer>
                  VAT Included?
                  <ToggleWrapper>
                    <ToggleCheckbox 
                      type="checkbox" 
                      checked={formData?.vatIncluded || false}
                      readOnly
                    />
                    <Slider />
                  </ToggleWrapper>
                </RightContainer>
              </PricingBlock>
              {featuresList.length > 0 && (
                <FeatureBlock>
                  <ModalHeader>What we offer</ModalHeader>
                  <FeatureContainer as="div">
                    <ul
                      style={{
                        paddingLeft: "1.2em",
                        margin: 0,
                        listStyleType: "disc",
                      }}
                    >
                      {featuresList.map((feature, idx) => (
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
              )}
            </ModalBlocks>

            <ModalBlocks>
              <ModalHeader>Product Details</ModalHeader>
              {keyIngredientsList.length > 0 && (
                <FeatureBlock>
                  <ModalHeaderLight>Key Ingredients</ModalHeaderLight>
                  <FeatureContainerRow as="div">
                    <ul
                      style={{
                        paddingLeft: "1.2em",
                        margin: 0,
                        listStyleType: "disc",
                      }}
                    >
                      {keyIngredientsList.map((ingredient, idx) => (
                        <li
                          key={idx}
                          style={{ fontSize: "14px", marginBottom: "0.5em" }}
                        >
                          {ingredient}
                        </li>
                      ))}
                    </ul>
                  </FeatureContainerRow>
                </FeatureBlock>
              )}

              {formData?.guidelines?.length > 0 && (
                <ScrollableBadgeContainer>
                  {formData.guidelines.map((guideline: string) => (
                    <SelectableBadge key={guideline} selected>
                      {guideline}
                    </SelectableBadge>
                  ))}
                </ScrollableBadgeContainer>
              )}

              {preProcedureArray.length > 0 && (
                <FeatureBlock>
                  <ModalHeaderLight>Pre-Procedure Instructions</ModalHeaderLight>
                  <FeatureContainerRow as="div">
                    <ul
                      style={{
                        paddingLeft: "1.2em",
                        margin: 0,
                        listStyleType: "disc",
                      }}
                    >
                      {preProcedureArray.map((instruction, idx) => (
                        <li
                          key={idx}
                          style={{ fontSize: "14px", marginBottom: "0.5em" }}
                        >
                          {instruction}
                        </li>
                      ))}
                    </ul>
                  </FeatureContainerRow>
                </FeatureBlock>
              )}

              {postProcedureArray.length > 0 && (
                <FeatureBlock>
                  <ModalHeaderLight>Post-Procedure Instructions</ModalHeaderLight>
                  <FeatureContainerRow as="div">
                    <ul
                      style={{
                        paddingLeft: "1.2em",
                        margin: 0,
                        listStyleType: "disc",
                      }}
                    >
                      {postProcedureArray.map((instruction, idx) => (
                        <li
                          key={idx}
                          style={{ fontSize: "14px", marginBottom: "0.5em" }}
                        >
                          {instruction}
                        </li>
                      ))}
                    </ul>
                  </FeatureContainerRow>
                </FeatureBlock>
              )}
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

export default PreviewProductModal;
