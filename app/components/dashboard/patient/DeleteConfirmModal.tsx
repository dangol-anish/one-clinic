import styled from "@emotion/styled";
const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 16px;
  padding: 2em;
  max-width: 400px;
  width: 90%;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
`;

const ModalHeader = styled.h3`
  margin: 0 0 1em 0;
  font-size: 1.2em;
  color: #d32f2f;
`;

const ModalText = styled.p`
  margin: 0 0 2em 0;
  color: var(--text-secondary);
  line-height: 1.5;
`;

const ModalActions = styled.div`
  display: flex;
  gap: 1em;
  justify-content: flex-end;
`;

const CancelButton = styled.button`
  background: transparent;
  color: var(--text-secondary);
  border: 1px solid var(--stroke);
  border-radius: 12px;
  padding: 8px 16px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s ease;

  &:hover {
    background: var(--stroke);
  }
`;

const DeleteButton = styled.button`
  background: #d32f2f;
  color: white;
  border: 1px solid #d32f2f;
  border-radius: 12px;
  padding: 8px 16px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s ease;

  &:hover {
    background: #b71c1c;
    border-color: #b71c1c;
  }
`;

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  patientName: string;
}

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  patientName,
}) => {
  if (!isOpen) return null;

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalHeader>Delete Patient</ModalHeader>
        <ModalText>
          Are you sure you want to delete <strong>{patientName}</strong>? This
          action cannot be undone and will permanently remove all patient data
          including appointments and medical history.
        </ModalText>
        <ModalActions>
          <CancelButton onClick={onClose}>Cancel</CancelButton>
          <DeleteButton onClick={onConfirm}>Delete Patient</DeleteButton>
        </ModalActions>
      </ModalContent>
    </ModalOverlay>
  );
};
