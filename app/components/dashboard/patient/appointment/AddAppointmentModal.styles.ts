import styled from "@emotion/styled";

export const DatePickerWrapper = styled.div`
  margin-top: 1em;

  .react-datepicker {
    border: none;
  }

  .react-datepicker__header {
    background-color: var(--foundation);
    border-bottom: none;
    border-radius: 10px;
  }

  .react-datepicker__day--highlighted {
    background-color: var(--foundation) !important;
    border: 1px solid var(--color-primary);
    color: var(--color-primary) !important;
    border-radius: 4px;
  }

  .react-datepicker__day--highlighted:hover {
    background-color: var(--color-primary) !important;
    color: white !important;
    opacity: 0.8;
  }

  .react-datepicker__day--selected {
    background-color: var(--color-primary) !important;
    color: white !important;
    border-radius: 4px;
  }

  .react-datepicker__day--selected:hover {
    background-color: var(--color-primary) !important;
    opacity: 0.9;
  }

  .has-availability {
    background-color: var(--color-primary) !important;
    color: white !important;
    border-radius: 4px;
  }

  .has-availability:hover {
    background-color: var(--color-primary) !important;
    color: white !important;
    opacity: 0.8;
  }
`;

export const ModalOverlay = styled.div<{ isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.2);
  display: ${({ isOpen }) => (isOpen ? "flex" : "none")};
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

export const ModalContainer = styled.div`
  border-radius: 24px;
  display: flex;
  flex-direction: column;
  width: 90%;
  max-width: 580px;
  background: linear-gradient(245deg, #fff 0%, #fff8f1 97.81%);
  position: relative;
  padding: 24px 20px 20px 20px;
`;

export const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
`;

export const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 22px;
  cursor: pointer;
  color: #666;
  &:hover {
    color: #333;
  }
`;

export const StepHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1em;
  background: white;
  padding: 0.5em;
  border-radius: 16px;
`;

export const StepLine = styled.div<{ completed: boolean }>`
  flex: 1;
  height: 2px;
  background: ${({ completed }) =>
    completed ? "var(--color-primary)" : "#c0bfc7"};
  margin: 0 8px;
`;

export const StepItem = styled.div<{ active: boolean; completed: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  color: ${({ active, completed }) =>
    active || completed ? "var(--color-primary)" : "#c0bfc7"};
  font-weight: ${({ active }) => (active ? "700" : "600")};
  font-size: 12px;
`;

export const StepCircle = styled.div<{ active: boolean; completed: boolean }>`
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

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

export const SeparatorContainer = styled.div`
  display: flex;
  gap: 1em;
`;

export const LeftContainer = styled.div`
  width: 50%;
  background: white;
  display: flex;
  flex-direction: column;
  padding: 1em;
  gap: 0.5em;
  border-radius: 16px;
`;

export const RightContainer = styled.div`
  width: 50%;
  background: white;
  display: flex;
  flex-direction: column;
  padding: 1em;
  gap: 0.5em;
  border-radius: 16px;
`;

export const DateAndTimeContainer = styled.div``;

export const DateContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: white;
  padding: 8px;
  border-radius: 12px;
`;

export const TimeContainer = styled.div`
  background: white;
  padding: 8px;
  border-radius: 12px;
`;

export const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: #333;
`;

export const LabelTime = styled.label`
  font-size: 16px;
  font-weight: 600;
  color: #333;
`;

export const SuccessDescription = styled.label``;

export const AppointmentFirstRow = styled.div`
  background: white;
  border: 1px solid var(--stroke);
  border-radius: 12px;
`;

export const TextArea = styled.textarea`
  width: 100%;
  padding: 2px 10px;
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  font-size: 14px;
  outline: none;
  resize: vertical;
  min-height: 60px;
  &:focus {
    border-color: var(--color-primary);
  }
`;

export const FormContainer = styled.div``;

export const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  height: 400px;
  overflow-y: auto;
  padding: 8px;
  -ms-overflow-style: none;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

export const SuccessContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5em;
  background: white;
  padding: 1em;
  border-radius: 12px;
`;

export const CategoryBox = styled.div<{ selected?: boolean }>`
  background: ${({ selected }) => (selected ? "var(--stroke)" : "#fff")};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  padding: 8px 4px;
  height: 120px;
  cursor: pointer;
  transition: all 0.2s;
`;

export const CategoryBoxSmall = styled.div<{ selected?: boolean }>`
  background: ${({ selected }) => (selected ? "var(--stroke)" : "#fff")};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  padding: 8px 4px;
  height: 50px;
  cursor: pointer;
  transition: all 0.2s;
`;

export const CategoryText = styled.div`
  text-align: center;
  font-size: 12px;
`;

export const DoctorName = styled.div`
  font-size: 14px;
  font-weight: 600;
`;

export const AppointmentDoctorDetails = styled.div`
  display: flex;
  font-size: 12px;
`;

export const AppointmentDoctorTime = styled.div`
  display: flex;
  font-size: 12px;
  color: var(--color-primary);
  align-items: center;
`;

export const AppointmentDoctorServed = styled.div`
  display: flex;
  align-items: center;
  padding-left: 0.5em;
  color: var(--color-primary);
`;

export const ImageWrapper = styled.div`
  width: 60px;
  height: 60px;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  overflow: hidden;
`;

export const ButtonRow = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 16px;
`;

export const Button = styled.button<{ variant?: "primary" | "outline" }>`
  padding: 6px 24px;
  border-radius: 12px;
  font-size: 14px;
  cursor: pointer;
  background: ${({ variant }) =>
    variant === "outline" ? "white" : "var(--color-primary)"};
  color: ${({ variant }) =>
    variant === "outline" ? "var(--color-primary)" : "white"};
  border: 1px solid var(--color-primary);

  &:hover {
    background: ${({ variant }) =>
      variant === "outline" ? "var(--color-primary)" : "white"};
    color: ${({ variant }) =>
      variant === "outline" ? "white" : "var(--color-primary)"};
  }
`;

export const AppointmentRight = styled.div`
  display: flex;
  flex-direction: column;
`;

export const AppointmentDoctorName = styled.div`
  font-size: 14px;
`;

export const AppointmentCardDoctor = styled.div`
  display: flex;
  gap: 1em;
  border: 1px solid var(--stroke);
  padding: 0.5em;
  border-radius: 12px;
  background: var(--stroke);
`;

export const AppointmentDoctorSpecialty = styled.div`
  font-size: 12px;
  color: var(--text-secondary);
`;

export const AppointmentLeft = styled.div``;

export const InnerFirstRow = styled.div`
  display: flex;
  gap: 1em;
  padding: 0.5em;
`;

export const FirstRowText = styled.div`
  font-size: 14px;
`;

export const TreatmentName = styled.div`
  font-weight: 600;
`;

export const TreatmentTime = styled.div`
  color: var(--color-highlight);
  display: flex;
  align-items: center;
  gap: 0.5em;
`;

export const InnerSecondRow = styled.div`
  padding: 0.5em;
  padding-top: 0;
`;

export const InnerSecondRowBox = styled.div`
  background: var(--color-secondary);
  border-radius: 12px;
  padding: 0.5em;
`;

export const SecText = styled.div`
  font-size: 12px;
  color: var(--text-secondary);
`;

export const DateText = styled.div`
  font-size: 14px;
  color: var(--color-primary);
  display: flex;
  align-items: center;
  gap: 0.5em;
`;

export const TimeText = styled.div`
  font-size: 14px;
  color: var(--color-primary);
  display: flex;
  align-items: center;
  gap: 0.5em;
`;

export const PatientContainer = styled.div`
  border: 1px solid var(--stroke);
  display: flex;
  gap: 0.5em;
  padding: 0.5em;
  border-radius: 12px;
`;

export const PriceSection = styled.div`
  display: flex;
  font-size: 16px;
  font-weight: 600;
  justify-content: space-between;
  color: var(--color-primary);
`;

export const PriceLeft = styled.div``;
export const PriceRight = styled.div``;

export const ActiveTab = styled.div`
  display: flex;
  width: 100%;
  gap: 1em;
  margin-bottom: 1em;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--stroke);
  padding: 0.4em;
`;

export const ActiveTabSmall = styled.div`
  display: flex;
  gap: 0.5em;
`;

export const TabButton = styled.button<{ active?: boolean }>`
  flex: 1;
  border: 1px solid
    ${({ active }) => (active ? "var(--color-primary)" : "#fff")};
  color: ${({ active }) => (active ? "var(--color-primary)" : "#000")};
  background: ${({ active }) => (active ? "var(--foundation)" : "white")};
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s;
  position: relative;
  border-radius: 8px;
  padding: 0.5em 0;
`;

export const TabButtonSmall = styled.button<{ active?: boolean }>`
  border: 1px solid
    ${({ active }) => (active ? "var(--color-primary)" : "var(--foundation)")};
  color: ${({ active }) => (active ? "white" : "var(--color-primary)")};
  background: ${({ active }) => (active ? "var(--color-primary)" : "white")};
  cursor: pointer;
  font-weight: 400;
  transition: all 0.2s;
  position: relative;
  border-radius: 8px;
  padding: 0.1em 0.5em;
  font-size: 14px;
`;

export const Divider = styled.div`
  width: 100%;
  height: 1px;
  background-color: var(--stroke);
  margin: 16px 0;
`;

export const PatientPhoto = styled.div``;
export const PatientDetails = styled.div``;

export const PatientDetailsInner = styled.div`
  display: flex;
  justify-content: flex-start;
  gap: 1em;
  font-size: 12px;
`;

export const PatientName = styled.div``;

export const PatientEmail = styled.div`
  font-size: 12px;
  color: var(--text-secondary);
`;

export const PatientAge = styled.div`
  font-size: 12px;
`;

export const PatientGender = styled.div`
  font-size: 12px;
`;

export const PatientBloodGroup = styled.div`
  font-size: 12px;
`;

export const TimeSlotGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-top: 8px;
`;

export const TimeSlotSubHeading = styled.h4`
  color: var(--Highlight, #f59080);
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%;
  grid-column: 1 / -1;
  text-align: left;
`;
