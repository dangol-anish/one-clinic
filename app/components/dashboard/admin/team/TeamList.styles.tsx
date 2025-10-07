// TeamList.styles.tsx
import styled from "@emotion/styled";

export const SearchBarContainer = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  width: 100%;
  max-width: 400px;
`;

export const ActionButton = styled.button<{ color: string }>`
  background: transparent;
  border: none;
  cursor: pointer;
  margin: 0 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${(props) => props.color};
  font-size: 18px;

  &:hover {
    opacity: 0.8;
  }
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

export const Wrapper = styled.div`
  @media (min-width: 768px) {
    padding: 16px;
    border: 1px solid var(--stroke);
    border-radius: 16px;
    height: 800px;
    display: flex;
    flex-direction: column;
    gap: 1em;
    margin-bottom: 1em;
  }
`;

export const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const HeadingText = styled.div`
  font-size: 20px;
`;

export const LinkButton = styled.div`
  color: #7e7e7e;
  font-size: 14px;
  font-weight: 400;
  cursor: pointer;
`;

export const FilterRow = styled.div`
  display: flex;
  justify-content: space-between;
`;

export const FiltersContainer = styled.div`
  display: flex;
  gap: 0.5em;
`;

export const Filter = styled.div<{ active: boolean }>`
  border: ${(props) =>
    props.active
      ? "1px solid var(--primary-color)"
      : "1px solid var(--stroke)"};
  background: ${(props) =>
    props.active ? "var(--foundation)" : "transparent"};
  padding: 4px 12px;
  color: var(--primary-color);
  border-radius: 12px;
  cursor: pointer;
  font-weight: 500;
  transition: 0.2s all ease-in-out;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const PatientTable = styled.div`
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;

  /* Hide scrollbar for Webkit browsers */
  &::-webkit-scrollbar {
    display: none;
  }

  /* Hide scrollbar for Firefox */
  scrollbar-width: none;

  /* Hide scrollbar for IE and Edge */
  -ms-overflow-style: none;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

export const TableHeader = styled.th`
  text-align: left;
  font-size: 14px;
  font-weight: 500;
  color: #7e7e7e;
  padding: 12px 0;
  background-color: var(--color-secondary);
  border-bottom: 1px solid #f0f0f0;
  padding-left: 1em;
`;

export const TableRow = styled.tr`
  border-bottom: 1px solid #f8f8f8;

  &:hover {
    background-color: #fafafa;
  }
`;

export const TableData = styled.td`
  padding: 16px 0;
  vertical-align: middle;
  padding-left: 1em;
`;

export const Centered = styled.div`
  display: flex;
  justify-content: center;
  padding-top: 10em;
`;

export const PatientInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const Avatar = styled.div<{ bgColor: string }>`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${(props) => props.bgColor};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 500;
  font-size: 14px;
`;

export const PatientDetails = styled.div``;

export const PatientName = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #333;
`;

export const PatientPhone = styled.div`
  font-size: 12px;
  color: #7e7e7e;
`;

export const AgeContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const Age = styled.span`
  font-size: 14px;
  color: #333;
`;

export const GenderIcon = styled.span`
  color: #7e7e7e;
  font-size: 16px;
`;

export const DOB = styled.div`
  font-size: 12px;
  color: #7e7e7e;
`;

export const DoctorAvatar = styled.div<{ bgColor: string }>`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${(props) => props.bgColor};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 500;
  font-size: 12px;
`;

export const DoctorName = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #333;
`;

export const DoctorDesignation = styled.div`
  font-size: 12px;
  color: #7e7e7e;
`;

export const StatusBadge = styled.span<{ status: string }>`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
  background: ${(props) => {
    switch (props.status) {
      case "Active":
        return "#e8f5e8";
      case "Inactive":
        return "#ffeaea";
      case "Recovered":
        return "#e8f2ff";
      case "Under Treatment":
        return "#f3e8ff";
      default:
        return "#f0f0f0";
    }
  }};
  color: ${(props) => {
    switch (props.status) {
      case "Active":
        return "#2d5a2d";
      case "Inactive":
        return "#d32f2f";
      case "Recovered":
        return "#1976d2";
      case "Under Treatment":
        return "#7b1fa2";
      default:
        return "#666";
    }
  }};
`;

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

export const ModalContainer = styled.div`
  background: white;
  border-radius: 16px;
  border: 1px solid var(--stroke);
  min-width: 600px;
  max-width: 800px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
`;

export const ModalHeader = styled.div`
  padding: 20px 24px 0 24px;
`;

export const ModalTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
`;

export const ModalContent = styled.div`
  padding: 24px;
  text-align: center;
`;

export const DeleteIcon = styled.div`
  margin-bottom: 16px;
  display: flex;
  justify-content: center;
`;

export const DeleteMessage = styled.p`
  font-size: 16px;
  color: #333;
  margin: 0 0 12px 0;
  line-height: 1.5;
`;

export const DeleteWarning = styled.p`
  font-size: 14px;
  color: #7e7e7e;
  margin: 0;
  line-height: 1.4;
`;

export const ModalActions = styled.div`
  display: flex;
  gap: 12px;
  padding: 0 24px 24px 24px;
  justify-content: flex-end;
`;

export const CancelButton = styled.button`
  background: transparent;
  border: 1px solid var(--stroke);
  color: #7e7e7e;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    background: #f8f8f8;
    border-color: #ccc;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const DeleteButton = styled.button`
  background: #ef4444;
  border: 1px solid #ef4444;
  color: white;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    background: #dc2626;
    border-color: #dc2626;
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;
