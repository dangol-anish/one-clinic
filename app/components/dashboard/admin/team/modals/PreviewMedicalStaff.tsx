import React, { useEffect, useState } from "react";
import styled from "@emotion/styled";
import { AiOutlineClose } from "react-icons/ai";
import Image from "next/image";

// Helper to create a URL from a file or base64 string
const createImageUrl = (image: any): string => {
  if (!image) return "";
  // If it's already a data URL string
  if (typeof image === "string" && image.startsWith("data:")) {
    return image;
  }
  // If it's a File object
  if (image instanceof File) {
    return URL.createObjectURL(image);
  }
  // If it's an object with a base64 property (from form data)
  if (image && typeof image === 'object' && image.base64) {
    return image.base64;
  }
  // If it's an object with fileData (from some other source)
  if (image.fileData) {
    return `data:${image.type};base64,${image.fileData}`;
  }
  return "";
};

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
  background: #fff;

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
  max-height: 90vh;
  display: flex;
  flex-direction: column;
`;

const ModalWrapper = styled.div`
  padding: 1em;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  gap: 0.5em;
  flex-grow: 1;
  overflow: hidden;
`;

const ModalBody = styled.div`
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1em;
  padding: 10px;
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
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%;
`;

const RowOne = styled.div`
  display: flex;
  justify-content: space-between;
`;
const RowTwo = styled.div`
  display: flex;
  justify-content: space-between;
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

const ModalDescription = styled.div`
  margin-top: 0.5em;
  color: var(--text-secondary);
  width: 70%;
`;

const Row = styled.div``;

const ImageContainer = styled.div`
  display: flex;
  gap: 1em;
  flex-wrap: wrap;
`;

const ProfileImage = styled.img`
    width: 100px;
    height: 100px;
    border-radius: 12px;
    object-fit: cover;
`;

const DocumentImage = styled.img`
    width: 120px;
    height: 80px;
    border-radius: 8px;
    object-fit: cover;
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

const ModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1em;
  padding-top: 1em;
  border-top: 1px solid #eee;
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
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const Label = styled.label`
  color: var(--Primary-Text, #342945);
  font-family: Urbanist;
  font-size: 16px;
  font-weight: 400;
  line-height: 140%;
`;

const PricingBlock = styled.div`
  display: flex;
  gap: 1em;
  justify-content: space-between;
`;

const Badge = styled.span`
  background: var(--color-primary);
  color: white;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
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

const SlotChip = styled.button`
  border-radius: 12px;
  padding: 6px 10px;
  font-size: 12px;
  line-height: 1;
  cursor: pointer;
  border: 1.5px solid #E5E7EB;
  background: #F5F5F5;
  color: #6B7280;
  user-select: none;
`;

interface PreviewMedicalStaffProps {
  onDone: () => void;
  onEdit: () => void;
  onClose: () => void;
  formData?: any;
  isSubmitting?: boolean;
}

const PreviewMedicalStaff: React.FC<PreviewMedicalStaffProps> = ({
  onDone,
  onEdit,
  onClose,
  formData,
  isSubmitting,
}) => {
  const { basicInfo, qualifications, availability } = formData || {};
  const [profilePhotoUrl, setProfilePhotoUrl] = useState("");
  const [documentUrls, setDocumentUrls] = useState<string[]>([]);

  useEffect(() => {
    if (basicInfo?.profilePhoto) {
      const url = createImageUrl(basicInfo.profilePhoto);
      setProfilePhotoUrl(url);
      return () => URL.revokeObjectURL(url); // Clean up
    }
  }, [basicInfo?.profilePhoto]);

  useEffect(() => {
    if (qualifications?.documents && qualifications.documents.length > 0) {
      const urls = qualifications.documents.map(createImageUrl);
      setDocumentUrls(urls);
      return () => urls.forEach(url => URL.revokeObjectURL(url)); // Clean up
    }
  }, [qualifications?.documents]);

  if (!formData) return null;

  return (
    <Backdrop onClick={onClose}>
      <ModalContainer onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={onClose}>
          <AiOutlineClose />
        </CloseButton>

        <ModalWrapper>
          <ModalHeader>Review Doctor details before saving</ModalHeader>
          <ModalBody>
            {basicInfo && (
              <ModalBlocks>
                <ModalHeader>Basic Information</ModalHeader>
                <RowOne>
                  <TreatmentLeft>
                    <TreatmentName>{`${basicInfo.firstName} ${basicInfo.lastName}`}</TreatmentName>
                    <TreatmentBadge>{basicInfo.role}</TreatmentBadge>
                  </TreatmentLeft>
                  <ToggleWrapper>
                    <ToggleCheckbox type="checkbox" checked={availability?.isActive} readOnly />
                    <Slider />
                  </ToggleWrapper>
                </RowOne>
                <RowTwo>
                  <ModalDescription>
                    <Row>{`${basicInfo.age}, ${basicInfo.gender}`}</Row>
                    <Row>{basicInfo.phone}</Row>
                    <Row>{basicInfo.address}</Row>
                  </ModalDescription>
                  {profilePhotoUrl && 
                    <ImageContainer>
                        <ProfileImage src={profilePhotoUrl} alt="Profile Photo" />
                    </ImageContainer>
                  }
                </RowTwo>
              </ModalBlocks>
            )}

            {qualifications && (
              <ModalBlocks>
                <ModalHeader>Qualifications & Documents</ModalHeader>
                <Label>Degrees</Label>
                <div>
                  {qualifications.degrees?.map((d: string, i: number) => <Badge key={i}>{d}</Badge>)}
                </div>
                <Label>Specializations</Label>
                <div>
                  {qualifications.specializations?.map((s: string, i: number) => <Badge key={i}>{s}</Badge>)}
                </div>

                <PricingBlock>
                  <Price>
                    <PriceAmount>{qualifications.nmc}</PriceAmount>
                    <PriceTag>NMC Number</PriceTag>
                  </Price>
                  <Duration>
                    <DurationAmount>{`${qualifications.experience} Years`}</DurationAmount>
                    <DurationTag>Experience</DurationTag>
                  </Duration>
                  <Duration>
                    <DurationAmount>{qualifications.patientsServed}</DurationAmount>
                    <DurationTag>Patients Served</DurationTag>
                  </Duration>
                </PricingBlock>
                <Label>Documents/Certificates</Label>
                <ImageContainer>
                  {documentUrls.map((url, index) => (
                    <DocumentImage key={index} src={url} alt={`Document ${index + 1}`} />
                  ))}
                </ImageContainer>
              </ModalBlocks>
            )}

            {availability && (
              <ModalBlocks>
                <ModalHeader>Availability & Charges</ModalHeader>
                <PricingBlock>
                  <Price>
                    <PriceAmount>In-clinic</PriceAmount>
                    <PriceTag>Appointment Type</PriceTag>
                  </Price>
                  <Duration>
                    <DurationAmount>{`Rs. ${availability.consultationFee}`}</DurationAmount>
                    <DurationTag>Consultation Fee</DurationTag>
                  </Duration>
                  <Duration>
                    <DurationAmount>{`Rs. ${availability.followUpFee}`}</DurationAmount>
                    <DurationTag>Follow up Fee</DurationTag>
                  </Duration>
                </PricingBlock>
                {availability.availability?.map((day: any, idx: number) => (
                  <DayCard key={day.day}>
                    <DayHeader>
                      <ToggleWrapper>
                        <ToggleCheckbox type="checkbox" checked={day.enabled} readOnly />
                        <Slider />
                      </ToggleWrapper>
                      <DayName $enabled={day.enabled} style={{ flex: 1 }}>
                        {day.day}
                      </DayName>
                    </DayHeader>

                    {day.enabled && (
                      <SlotsWrap>
                        {day.slots.morning?.length > 0 && <PeriodLabel>Morning Slot</PeriodLabel>}
                        <ChipRow>
                          {day.slots.morning?.map((s: any, si: number) => <SlotChip key={si}>{s.time}</SlotChip>)}
                        </ChipRow>

                        {day.slots.afternoon?.length > 0 && <PeriodLabel>Afternoon Slot</PeriodLabel>}
                        <ChipRow>
                          {day.slots.afternoon?.map((s: any, si: number) => <SlotChip key={si}>{s.time}</SlotChip>)}
                        </ChipRow>

                        {day.slots.evening?.length > 0 && <PeriodLabel>Evening Slot</PeriodLabel>}
                        <ChipRow>
                          {day.slots.evening?.map((s: any, si: number) => <SlotChip key={si}>{s.time}</SlotChip>)}
                        </ChipRow>
                      </SlotsWrap>
                    )}
                  </DayCard>
                ))}
              </ModalBlocks>
            )}
          </ModalBody>
          <ModalFooter>
            <Button variant="secondary" onClick={onEdit} disabled={isSubmitting}>
              Edit
            </Button>
            <Button variant="primary" onClick={onDone} disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Confirm & Submit"}
            </Button>
          </ModalFooter>
        </ModalWrapper>
      </ModalContainer>
    </Backdrop>
  );
};

export default PreviewMedicalStaff;
