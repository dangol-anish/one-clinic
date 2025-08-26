import React, { useState } from "react";
import ProcedureForm from "./ProcedureForm";
import LabTestForm from "./LabTestForm";
import ProductForm from "./ProductForm";
import styled from "@emotion/styled";
import { AiOutlineClose } from "react-icons/ai";
import TrashIcon from "@/public/dashboard/services/modal/Trash.svg";
import Image from "next/image";
export type ModalType = "Procedure" | "LabTest" | "Product";

interface DashboardModalProps {
  isOpen: boolean;
  currentModal: ModalType;
  setCurrentModal: (modal: ModalType) => void;
  onClose: () => void;
  onSubmit: (data: any, type: ModalType) => void;
}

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
  padding: 1.5em 1em;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  position: relative;
  min-height: 60vh;
`;
const ModalWrapper = styled.div`
  padding: 1em;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
`;

const ModalTitle = styled.div`
  color: #000;
  background: white;
  padding: 1em;
  /* Button */
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  border-top-left-radius: 16px; /* Top-left corner */
  border-top-right-radius: 16px; /* Top-right corner */

  line-height: 140%; /* 22.4px */
`;

const ModalTabs = styled.div`
  color: white;
  display: flex;
  gap: 8px;
  background: white;

  padding: 0 1em;
  padding-bottom: 1em;
`;

const TabButton = styled.div<{ active: boolean }>`
  padding: 4px 12px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  text-align: center;

  color: var(--White, #fff);

  /* Caption */
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 16.8px */

  background: ${(props) =>
    props.active ? "var(--color-primary)" : "var(--foundation)"};
  color: ${(props) => (props.active ? "white" : "black")};
  border: ${(props) =>
    props.active
      ? "1px solid var(--color-primary)"
      : "1px solid var(--color-stroke)"};
`;

const ModalBody = styled.div``;

const ConfirmationModal = styled.div`
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1001;
`;

const ConfirmationBox = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5em;

  text-align: center;

  button {
  }

  .cancel {
    background: #ccc;
    color: black;
  }

  .confirm {
    background: #4f6cff;
    color: white;
  }
`;

const ConfirmationHeading = styled.div`
  font-weight: 600;
`;
const ConfirmationSubText = styled.div`
  color: var(--text-secondary);
`;
const ConfirmationButtonContainer = styled.div`
  display: flex;
  gap: 8px;
  width: 100%; // Make container full width
`;

const Button = styled.button<{ variant: "primary" | "outline" }>`
  flex: 1; // This makes both buttons take equal space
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

const DashboardModal: React.FC<DashboardModalProps> = ({
  isOpen,
  currentModal,
  setCurrentModal,
  onClose,
  onSubmit,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<any>({});
  const [isDirty, setIsDirty] = useState(false);

  const [pendingTab, setPendingTab] = useState<ModalType | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleTabSwitch = (newType: ModalType) => {
    if (newType === currentModal) return;

    if (isDirty) {
      setPendingTab(newType);
      setShowConfirm(true);
      return;
    }

    // Direct switch if not dirty
    setFormData({});
    setCurrentStep(0);
    setIsDirty(false);
    setCurrentModal(newType);
  };

  const handleConfirmSwitch = () => {
    if (pendingTab) {
      setFormData({});
      setCurrentStep(0);
      setIsDirty(false);
      setCurrentModal(pendingTab);
      setPendingTab(null);
      setShowConfirm(false);
    }
  };

  const handleCancelSwitch = () => {
    setPendingTab(null);
    setShowConfirm(false);
  };

  const handleNextStep = (data: any) => {
    setFormData({ ...formData, ...data });
    setIsDirty(true);
    setCurrentStep((prev) => prev + 1);
  };

  const handleSubmit = (data: any) => {
    onSubmit({ ...formData, ...data }, currentModal);
    setFormData({});
    setCurrentStep(0);
    setIsDirty(false);
    onClose();
  };

  if (!isOpen) return null;

  const renderForm = () => {
    switch (currentModal) {
      case "Procedure":
        return (
          <ProcedureForm
            setCurrentStep={setCurrentStep}
            currentStep={currentStep}
            onNext={handleNextStep}
            onSubmit={handleSubmit}
          />
        );
      case "LabTest":
        return (
          <LabTestForm
            currentStep={currentStep}
            onNext={handleNextStep}
            onSubmit={handleSubmit}
          />
        );
      case "Product":
        return (
          <ProductForm
            currentStep={currentStep}
            onNext={handleNextStep}
            onSubmit={handleSubmit}
          />
        );
    }
  };

  const modalHeadings: Record<ModalType, string> = {
    Procedure: "Add New Procedure",
    LabTest: "Add New Lab Test",
    Product: "Add New Product",
  };
  return (
    <Backdrop onClick={onClose}>
      <ModalContainer onClick={(e) => e.stopPropagation()}>
        {/* Close Button with React Icon */}
        <CloseButton onClick={onClose}>
          <AiOutlineClose />
        </CloseButton>

        <ModalWrapper>
          <ModalTitle>{modalHeadings[currentModal]}</ModalTitle>

          <ModalTabs>
            {(["Procedure", "Product", "LabTest"] as ModalType[]).map(
              (type) => (
                <TabButton
                  key={type}
                  active={type === currentModal}
                  onClick={() => handleTabSwitch(type)}
                >
                  {type}
                </TabButton>
              )
            )}
          </ModalTabs>

          <ModalBody>{renderForm()}</ModalBody>
        </ModalWrapper>

        {showConfirm && (
          <ConfirmationModal>
            <ConfirmationBox>
              <Image src={TrashIcon} height={60} width={60} alt="Trash" />
              <ConfirmationHeading>
                Are you sure you want to switch tabs?
              </ConfirmationHeading>
              <ConfirmationSubText>
                Unsaved service info will be lost.
              </ConfirmationSubText>
              <ConfirmationButtonContainer>
                <Button variant="outline" onClick={handleCancelSwitch}>
                  Cancel
                </Button>

                <Button variant="primary" onClick={handleConfirmSwitch}>
                  Switch
                </Button>
              </ConfirmationButtonContainer>
            </ConfirmationBox>
          </ConfirmationModal>
        )}
      </ModalContainer>
    </Backdrop>
  );
};

export default DashboardModal;
