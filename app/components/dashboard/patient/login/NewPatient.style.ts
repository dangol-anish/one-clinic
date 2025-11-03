import styled from "@emotion/styled";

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
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: white;
  width: 560px;
  border-radius: 12px;
`;

export const InputWithFlagWrapper = styled.div`
  position: relative;
  width: 100%;
`;

export const FlagIcon = styled.div`
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  z-index: 2;
  pointer-events: none;
`;

export const ModalHeader = styled.div`
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
  padding: 12px 0;
`;

export const ModalTitle = styled.h2`
  color: #000;

  /* Button */
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 20px;
  right: 20px;
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #666;
  padding: 4px;

  &:hover {
    color: #333;
  }
`;

export const ModalBody = styled.div`
  border-radius: 16px;
  padding-bottom: 24px;
  padding: 12px;
  width: 100%;

  padding-bottom: 0;
  overflow-y: auto;
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */

  &::-webkit-scrollbar {
    display: none; /* Chrome, Safari, Opera*/
  }
`;

export const CustomModalBody = styled.div`
  border-radius: 16px;
  padding-bottom: 24px;
  padding: 12px 12px;
  margin-top: 12px;
  width: 100%;
  min-height: 300px;

  max-height: 300px;
  background: white;
`;

export const ModalBodySuccess = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1em;
  justify-content: center;
  align-items: center;
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4em;
`;
export const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const PinLabel = styled.label`
  font-weight: 600;
  font-size: 14px;
`;

export const FormRowOne = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;

  gap: 1em;
`;

export const FormRowTwo = styled.div`
  display: flex;
  gap: 1em;
`;

export const FormRowThree = styled.div``;
export const FormRowFour = styled.div``;
export const FormRowFive = styled.div``;
export const FormRowSix = styled.div``;
export const SymptomsContainer = styled.div``;

export const Label = styled.label`
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #333;
`;

export const StyledInput = styled.input`
  width: 100%;
  padding: 6px 8px;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;

  &:focus {
    border-color: var(--color-primary, #7c3aed);
  }

  &::placeholder {
    color: #999;
  }
`;

export const Select = styled.select`
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  font-size: 14px;
  outline: none;
  background: white;
  transition: border-color 0.2s;

  &:focus {
    border-color: var(--color-primary, #7c3aed);
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  padding: 6px 8px;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  font-size: 14px;
  outline: none;
  min-height: 80px;
  resize: vertical;
  transition: border-color 0.2s;

  &:focus {
    border-color: var(--color-primary, #7c3aed);
  }

  &::placeholder {
    color: #999;
  }
`;

export const Row = styled.div`
  display: flex;
  gap: 12px;
`;

export const Column = styled.div`
  flex: 1;
`;

export const BloodGroupContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  margin-top: 8px;
  overflow-x: auto;
  white-space: nowrap;
  padding-bottom: 4px;

  /* Hide scrollbar for Webkit browsers */
  &::-webkit-scrollbar {
    display: none;
  }
`;
export const BloodGroupOption = styled.button<{ selected: boolean }>`
  padding: 8px 16px;
  border: 1px solid
    ${({ selected }) =>
      selected ? "var(--color-primary, #7c3aed)" : "#e0e0e0"};
  border-radius: 12px;
  background: ${({ selected }) =>
    selected ? "var(--color-primary, #7c3aed)" : "white"};
  color: ${({ selected }) => (selected ? "white" : "#666")};
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: var(--color-primary, #7c3aed);
  }
`;

export const HealthProblemsContainer = styled.div`
  display: flex;
  justify-content: space-around;

  gap: 16px;
`;

export const HealthProblemItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
`;

export const HealthProblemIcon = styled.div<{
  selected: boolean;
  color: string;
}>`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: ${({ color, selected }) => (selected ? color : "#f0f0f0")};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  transition: all 0.2s;
  border: 2px solid
    ${({ selected, color }) => (selected ? color : "transparent")};
`;

export const HealthProblemLabel = styled.span<{ selected: boolean }>`
  font-size: 10px;
  color: ${({ selected }) => (selected ? "#333" : "#666")};
  font-weight: ${({ selected }) => (selected ? "600" : "400")};
`;

export const PinInputContainer = styled.div`
  display: flex;
  gap: 12px;
  justify-content: left;
  margin-bottom: 1em;
`;

export const PinInput = styled.input`
  width: 32px;
  height: 32px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  text-align: center;
  font-size: 18px;
  font-weight: 600;
  outline: none;
  transition: border-color 0.2s;

  &:focus {
    border-color: var(--color-primary, #7c3aed);
  }

  /* Hide number input spinner arrows */
  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  /* Firefox */
  &[type="number"] {
    -moz-appearance: textfield;
  }
`;

export const GeneratePinButton = styled.button`
  background: none;
  border: none;
  color: var(--color-primary, #7c3aed);
  font-size: 14px;
  cursor: pointer;
  text-decoration: underline;
  font-weight: 600;

  &:hover {
    opacity: 0.8;
  }
`;

export const ButtonContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1em;
  margin-top: 12px;
  margin: 1em;
`;

export const BackButton = styled.button`
  background: white;
  color: var(--color-primary);
  width: 100px;
  padding: 4px 8px;
  border-radius: 16px;
  font-size: 14px;
  font-weight: 600;
`;

export const NextButton = styled.button<{ variant?: "primary" | "outline" }>`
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

export const AddFamilyButton = styled.button`
  display: flex;
  gap: 0.5em;
  align-items: center;
  border: 1px solid var(--color-primary);
  color: var(--color-primary);
  border-radius: 16px;
  padding: 0 4px;
  font-size: 12px;
  cursor: pointer;
  margin-top: 8px;
`;

export const SearchBarContainer = styled.div`
  display: flex;
  align-items: center;

  border: 1px solid var(--stroke);
  border-radius: 12px;

  width: 100%;
  background: white;
`;

export const SearchInput = styled.input`
  flex: 1;
  border: none;
  outline: none;

  font-size: 14px;
  border-radius: 12px 0 0 12px;
  background: transparent;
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

export const SearchIconWrapper = styled.div`
  display: flex;
  align-items: center;
  padding: 0 8px;
  color: #7e7e7e;
`;

export const FamilyMemberCard = styled.div`
  border: 1px solid var(--stroke);
  border-radius: 8px;
  display: flex;
  gap: 0.5em;
  padding: 2px 8px;
  min-width: 100px;
`;

export const FamilyMemberTitle = styled.h4`
  font-size: 14px;
  font-weight: 600;
`;

export const Divider = styled.div``;

export const FamilyMemberRelation = styled.h4`
  font-size: 12px;
  font-weight: 400;
`;

export const InputWithFlag = styled(StyledInput)`
  padding-left: 44px;
`;
export const FamilyCardContainer = styled.div`
  display: flex;
  gap: 0.5em;
  max-width: 100%;
  overflow-x: auto;
`;

export const CustomHealthProblemModalBody = styled.div`
  border-radius: 16px;
  min-height: 180px;
  min-width: 540px;
  width: 100%; // <-- Add this line to ensure full width
  display: flex;
  flex-direction: column;
`;

export const DiseasesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  grid-auto-rows: minmax(60px, auto);
  gap: 12px;
  width: 100%;
  max-height: 240px;
  overflow-y: auto;
  padding: 8px 0;
`;

export const TickIconWrapper = styled.div`
  position: absolute;
  top: -6px;
  right: -6px;
  background: var(--color-highlight);
  border-radius: 50%;

  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  z-index: 2;
`;

export const NoResultsContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 160px;
  padding: 24px 0;
  width: 100%;
  text-align: center;
  gap: 12px;
`;

export const NoResultsIcon = styled.div`
  margin-bottom: 8px;
`;

export const AddSymptomButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  background: white;
  border: 1px solid var(--color-primary);
  color: var(--color-primary);

  border-radius: 12px;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: var(--color-primary);
    color: white;
  }
`;

export const ModalDescription = styled.p`
  font-size: 14px;
`;
export const ButtonGroup = styled.div`
  display: flex;
  gap: 12px;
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
