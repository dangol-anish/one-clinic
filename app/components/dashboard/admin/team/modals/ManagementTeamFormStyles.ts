import styled from "@emotion/styled";
import Image from "next/image";

// Styled components
export const Container = styled.div`
  width: 100%;
`;

export const StepHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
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

export const StepLine = styled.div<{ completed: boolean }>`
  width: 100px;
  height: 2px;
  background: ${({ completed }) =>
    completed ? "var(--color-primary)" : "#c0bfc7"};
  margin: 0 8px;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 0.5em;
  background: white;
  padding: 1rem;
  border-bottom-left-radius: 16px;
  border-bottom-right-radius: 16px;
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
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

export const SearchBarContainer = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  width: 100%;
  max-width: 400px;
`;

export const FormRow = styled.div`
  display: flex;
  flex: 1;
  gap: 1em;
`;

export const Label = styled.label`
  color: var(--Primary-Text, #342945);
  font-family: Urbanist;
  font-size: 14px;
  font-weight: 400;
  line-height: 140%;
`;

export const BadgeContainerSelect = styled.div`
  display: flex;
  gap: 1em;
  justify-content: center;
`;

export const BadgeSelect = styled.div<{ selected: boolean }>`
  padding: 4px 12px;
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
    border-color: #8b5cf6;
    background-color: #f9fafb;
  }
`;

export const PhoneInputWrapper = styled.div`
  position: relative;
  width: 100%;
`;

export const PhoneIcon = styled.div`
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  pointer-events: none;
`;

export const FormField = styled.input`
  padding: 0.5rem;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  font-size: 14px;
  width: 100%;
  &:focus {
    outline: none;
    border-color: var(--color-primary);
  }
`;

export const PhoneInput = styled(FormField)`
  padding-left: 40px;
`;

export const SelectField = styled.select`
  padding: 0.5rem;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  font-size: 14px;
  width: 100%;
  &:focus {
    outline: none;
    border-color: var(--color-primary);
  }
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

export const TextArea = styled.textarea`
  padding: 0.5rem;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  font-size: 14px;
  resize: vertical;
  min-height: 120px;
  &:focus {
    outline: none;
    border-color: var(--color-primary);
  }
`;

export const BadgeContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

export const Badge = styled.span`
  background: var(--color-primary);
  color: white;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
`;

export const BadgeCloseButton = styled.button`
  background: none;
  border: none;
  color: white;
  margin-left: 4px;
  cursor: pointer;
  font-size: 12px;
  padding: 0;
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
`;

export const UploadBox = styled.label`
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

export const UploadLabel = styled.div`
  font-size: 14px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const AddContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding-bottom: 1em;
`;

export const ProfileImagePreviewWrapper = styled.div`
  position: relative;
  width: 230px;
  height: 150px;
  border-radius: 7.796px;
  overflow: hidden;
  margin-top: 0.5em;
  border: 1px solid var(--stroke);
`;

export const PreviewImage = styled(Image)`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const RemoveImageButton = styled.button`
  position: absolute;
  top: 5px;
  right: 5px;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  border: none;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 14px;
  font-weight: bold;
  z-index: 10;

  &:hover {
    background: rgba(0, 0, 0, 0.7);
  }
`;

export const FormContent = styled.div`
  max-height: 400px;
  overflow-y: auto;
  padding-right: 8px;
  display: flex;
  flex-direction: column;
  gap: 1em;
`;

export const FormRowInner = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  gap: 1em;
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

export const SearchIconWrapper = styled.div`
  display: flex;
  align-items: center;
  padding: 0 8px;
  color: #7e7e7e;
`;

export const SearchInputNew = styled.input`
  flex: 1;
  border: none;
  outline: none;
  font-size: 14px;
  border-radius: 12px 0 0 12px;
  background: transparent;
`;

export const FormGroupInner = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;
