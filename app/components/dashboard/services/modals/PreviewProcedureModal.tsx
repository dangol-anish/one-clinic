import React from "react";
import styled from "@emotion/styled";

const ModalOverlay = styled.div`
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

const ModalContent = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 12px;
  text-align: center;
  min-width: 400px;
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
`;

const Button = styled.button<{ variant: "primary" | "outline" }>`
  padding: 12px 24px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  border-radius: 8px;
  border: 1px solid var(--color-primary);
  background-color: ${(props) =>
    props.variant === "primary" ? "var(--color-primary)" : "white"};
  color: ${(props) =>
    props.variant === "primary" ? "white" : "var(--color-primary)"};
  transition: all 0.2s;

  &:hover {
    opacity: 0.9;
    transform: translateY(-1px);
  }
`;

interface PreviewProcedureModalProps {
  onDone: () => void;
  onEdit: () => void;
  formData?: any;
}

const PreviewProcedureModal: React.FC<PreviewProcedureModalProps> = ({
  onDone,
  onEdit,
  formData,
}) => {
  return (
    <ModalOverlay>
      <ModalContent>
        <h2>Procedure Created Successfully!</h2>
        <p>Your procedure has been created and is ready to be used.</p>

        {/* You can add a preview of the form data here if needed */}
        {formData && (
          <div style={{ margin: "1rem 0", textAlign: "left" }}>
            <h4>Quick Preview:</h4>
            <p>
              <strong>Name:</strong> {formData.step0 || "N/A"}
            </p>
            <p>
              <strong>Description:</strong> {formData.description || "N/A"}
            </p>
            <p>
              <strong>Categories:</strong>{" "}
              {formData.categories?.join(", ") || "None"}
            </p>
            <p>
              <strong>Cost:</strong> {formData.step2 || "N/A"}
            </p>
            <p>
              <strong>Duration:</strong> {formData.duration || "N/A"} minutes
            </p>
          </div>
        )}

        <ButtonContainer>
          <Button variant="outline" onClick={onEdit}>
            Edit
          </Button>
          <Button variant="primary" onClick={onDone}>
            Done
          </Button>
        </ButtonContainer>
      </ModalContent>
    </ModalOverlay>
  );
};

export default PreviewProcedureModal;
