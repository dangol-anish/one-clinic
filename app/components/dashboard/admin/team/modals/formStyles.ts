import styled from "@emotion/styled";
import { AiOutlinePlus, AiOutlineSearch } from "react-icons/ai";

// Styled components
export const Container = styled.div`
  width: 100%;
`;

export const StepHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: white;
  padding: 1em;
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
  z-index: 1;
`;

export const StepCircle = styled.div<{ active: boolean; completed: boolean }>`
  width: 20px;
  height: 20px;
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

export const StepLine = styled.div<{ completed: boolean }>`
  flex: 1;
  height: 2px;
  background: ${({ completed }) =>
    completed ? "var(--color-primary)" : "#c0bfc7"};
  margin: 0 -16px; /* Overlap to connect circles */
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 0.5em;
  background: white;
  padding: 1rem;
  border-bottom-left-radius: 16px;
  border-bottom-right-radius: 16px;

  max-height: 480px;
  overflow-y: auto;
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
`;

export const FormRow = styled.div`
  display: flex;
  align-items: flex-start;
  width: 100%;
  gap: 1em;
`;

export const Label = styled.label`
  color: var(--Primary-Text, #342945);
  font-family: Urbanist;
  font-size: 14px;
  font-weight: 400;
  line-height: 140%;
  margin-bottom: 4px;
`;

export const ErrorMessage = styled.p`
  color: var(--color-error);
  font-size: 12px;
  margin-top: 4px;
`;

export const FormField = styled.input`
  padding: 0.75rem;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  font-size: 14px;
  width: 100%;
  &::placeholder {
    color: #9ca3af;
  }
  &:focus {
    outline: none;
    box-shadow: none;
    border-color: var(--stroke);
  }
  &:focus-visible {
    outline: none;
  }
`;

export const SelectField = styled.select`
  padding: 0.75rem;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  font-size: 14px;
  width: 100%;
  background-color: white;
  &:focus {
    outline: none;
    box-shadow: none;
    border-color: var(--stroke);
  }
  &:focus-visible {
    outline: none;
  }
`;

export const TextArea = styled.textarea`
  padding: 0.75rem;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  font-size: 14px;
  resize: vertical;
  min-height: 100px;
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

export const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  justify-content: flex-end;
`;

export const Button = styled.button<{ variant: "primary" | "outline" }>`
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
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const FormContent = styled.div`
  max-height: 450px;
  overflow-y: auto;

  display: flex;
  flex-direction: column;
  gap: 1.25em;

  /* Hide scrollbar for Chrome, Safari and Opera */
  &::-webkit-scrollbar {
    width: 0px;
    background: transparent;
  }

  /* Hide scrollbar for IE, Edge and Firefox */
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
`;

export const BadgeContainerSelect = styled.div`
  display: flex;
  gap: 1em;
  justify-content: flex-start;
`;

export const BadgeSelect = styled.div<{ selected: boolean }>`
  padding: 6px 16px;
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
    border-color: var(--color-primary);
  }
`;

export const PhoneInputWrapper = styled.div`
  position: relative;
  width: 100%;
`;

export const PhoneIcon = styled.div`
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  pointer-events: none;
`;

export const PhoneInput = styled(FormField)`
  padding-left: 45px;
`;

export const UploadBox = styled.label`
  border-radius: 8px;
  border: 1px dashed var(--Highlight, #f59080);
  background: #fff8f2;
  color: var(--Dark-Secondary-Text, #7e7e7e);
  text-align: center;
  font-family: Urbanist;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 250px;
  height: 150px;
  cursor: pointer;
  flex-direction: column;
  gap: 8px;
`;

export const SearchBarContainer = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  width: 100%;
  padding-left: 12px;
`;

export const SearchInput = styled.input`
  flex: 1;
  border: none;
  outline: none;
  font-size: 14px;
  background: transparent;
  height: 45px;
  box-shadow: none;
`;

export const SearchButton = styled.button`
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

export const BadgeContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
`;

export const Badge = styled.span`
  background: var(--foundation);
  color: var(--color-primary);
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 6px;
`;

export const BadgeCloseButton = styled.button`
  background: none;
  border: none;
  color: var(--color-primary);
  cursor: pointer;
  padding: 0;
  margin-left: 4px;
`;

export const DayCard = styled.div`
  border: 1px solid var(--stroke);
  border-radius: 16px;
  background: #fff;
  padding: 12px;
`;

export const DayHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: default;
`;

export const DayName = styled.span<{ $enabled: boolean }>`
  font-weight: 600;
  color: ${({ $enabled }) => ($enabled ? "#2F2F2F" : "#9CA3AF")};
  flex: 1;
`;

export const ToggleWrapper = styled.label`
  position: relative;
  display: inline-block;
  width: 50px;
  height: 26px;
`;

export const ToggleCheckbox = styled.input`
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

export const Slider = styled.span`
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

export const SlotsWrap = styled.div`
  margin-top: 10px;
  border-radius: 12px;
  background: #ffffff;
  padding: 8px 4px 4px;
`;

export const PeriodLabel = styled.div`
  font-size: 12px;
  font-weight: 600;
  color: #f59080;
  margin: 8px 8px 6px;
`;

export const ChipRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 0 8px 8px 8px;
`;

export const SlotChip = styled.button<{ $selected: boolean }>`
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

export const ProfileImagePreviewWrapper = styled.div`
  margin-top: 1em;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5em;
  position: relative; /* Make this a positioning context for the button */
  width: 100px; /* Match image width */
  height: 100px; /* Match image height */
`;

export const PreviewImage = styled.img`
  width: 100%;
  height: 100%;
  border-radius: 8px; /* Rectangular with rounded corners */
  object-fit: cover;
  border: 2px solid var(--stroke); /* Add a border */
`;

export const RemoveImageButton = styled.button`
  position: absolute;
  top: -10px; /* Adjust as needed */
  right: -10px; /* Adjust as needed */
  background: #ef4444;
  color: white;
  border: none;
  border-radius: 50%; /* Keep button circular */
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: background-color 0.2s;

  &:hover {
    background-color: #dc2626;
  }
`;
