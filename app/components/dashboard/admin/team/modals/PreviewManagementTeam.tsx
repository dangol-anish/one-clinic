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

const ModalHeader = styled.div`
  color: #000;

  /* Button */
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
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
  width: 70%;
`;

const Row = styled.div``;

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

const FeatureContainerRow = styled.label`
  color: var(--text-secondary);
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

interface PreviewManagementTeamProps {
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

const PreviewManagementTeam: React.FC<PreviewManagementTeamProps> = ({
  onDone,
  onEdit,
  onClose,
  formData,
}) => {
  return (
    <Backdrop onClick={onClose}>
      <ModalContainer onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={onClose}>
          <AiOutlineClose />
        </CloseButton>

        <ModalWrapper>
          <ModalHeader>Review Management details before saving</ModalHeader>
          <ModalBody>
            <ModalBlocks>
              <ModalHeader>Basic Information</ModalHeader>
              <RowOne>
                <TreatmentLeft>
                  <TreatmentName>{formData?.fullName}</TreatmentName>
                  <TreatmentBadge>{formData?.role}</TreatmentBadge>
                </TreatmentLeft>
                <ToggleWrapper>
                  <ToggleCheckbox
                    type="checkbox"
                    checked={formData?.status === "active"}
                    readOnly
                  />
                  <Slider />
                </ToggleWrapper>
              </RowOne>
              <RowTwo>
                <ModalDescription>
                  <Row>
                    {formData?.age}, {formData?.gender}
                  </Row>
                  <Row>{formData?.phoneNumber}</Row>
                  <Row>{formData?.address}</Row>
                </ModalDescription>
                <ImageContainer>
                  {formData?.images && formData.images.length > 0 ? (
                    <Image
                      src={`data:image/jpeg;base64,${formData.images[0]}`}
                      width={170}
                      height={100}
                      alt={`Preview of ${formData.fullName}`}
                      style={{ objectFit: "cover", borderRadius: "8px" }}
                    />
                  ) : (
                    <Image
                      src={PreviewOne} // Fallback image
                      width={170}
                      height={100}
                      alt="Default Preview"
                    />
                  )}
                </ImageContainer>
              </RowTwo>
            </ModalBlocks>

            <ModalBlocks>
              <ModalHeader>Availability & Charges</ModalHeader>
              <Label>Working Days</Label>
              {formData?.workingDays && formData.workingDays.length > 0 ? (
                formData.workingDays.map((day, idx) => (
                  <DayCard key={idx}>
                    <DayHeader>
                      <DayName
                        $enabled={day.isActive}
                        style={{ textTransform: "capitalize" }}
                      >
                        {day.dayOfWeek}
                      </DayName>
                    </DayHeader>
                    {day.timeSlots && day.timeSlots.length > 0 ? (
                      <SlotsWrap>
                        <ChipRow>
                          {day.timeSlots.map((slot, slotIdx) => (
                            <SlotChip key={slotIdx} $selected={true}>
                              {slot.startTime} - {slot.endTime}
                            </SlotChip>
                          ))}
                        </ChipRow>
                      </SlotsWrap>
                    ) : (
                      <SlotsWrap>
                        <p style={{ padding: "0 8px", fontSize: '12px', color: '#6B7280' }}>No time slots for this day.</p>
                      </SlotsWrap>
                    )}
                  </DayCard>
                ))
              ) : (
                <p style={{ padding: "8px", fontSize: '14px', color: '#6B7280' }}>
                  No availability has been set for this team member.
                </p>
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

export default PreviewManagementTeam;
