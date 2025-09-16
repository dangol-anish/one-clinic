import TrashIcon from "@/public/dashboard/services/modal/Trash.svg";
import styled from "@emotion/styled";
import Image from "next/image";
import React, { useState } from "react";
import { AiOutlineClose } from "react-icons/ai";
import { useSelector } from "react-redux";
import { selectDoctors } from "@/app/store/slices/medicalStaffSlice";

import PreviewProcedureModal from "./PreviewProcedureModal";
import ProcedureForm from "./ProcedureForm";
import ProductForm from "./ProductForm";
import LabTestForm from "./LabTestForm";
import LabTestModal from "./LabTestModal";
import PreviewProductModal from "./PreviewProductModal";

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
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
  line-height: 140%;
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
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%;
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
  width: 100%;
`;

const Button = styled.button<{ variant: "primary" | "outline" }>`
  flex: 1;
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

  // New state for preview modal
  const [showPreview, setShowPreview] = useState(false);
  const [previewData, setPreviewData] = useState<any>({});

  const [showLabTestPreview, setLabTestShowPreview] = useState(false);
  const [previewLabTestData, setPreviewLabTestData] = useState<any>({});

  // DashboardModal.tsx
  const [showProductPreview, setProductShowPreview] = useState(false);
  const [previewProductData, setPreviewProductData] = useState<any>({});

  const availableDoctors = useSelector(selectDoctors);

  const handleTabSwitch = (newType: ModalType) => {
    if (newType === currentModal) return;

    if (isDirty) {
      setPendingTab(newType);
      setShowConfirm(true);
      return;
    }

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

  // New function to handle showing preview
  const handleShowPreview = (data: any) => {
    const selectedDoctorIds = data.doctors || [];
    const selectedDoctors = availableDoctors.filter((doc) =>
      selectedDoctorIds.includes(doc.id)
    );

    const newPreviewData = {
      ...formData,
      ...data,
      doctors: selectedDoctors,
    };

    setPreviewData(newPreviewData);
    setShowPreview(true);
  };

  const handleShowLabTestPreview = (data: any) => {
    setPreviewLabTestData({ ...formData, ...data });
    setLabTestShowPreview(true);
    // Don't close the main modal yet, we'll handle that in preview
  };

  // When ProductForm triggers preview
  const handleShowProductPreview = (data: any) => {
    setPreviewProductData({ ...formData, ...data });
    setProductShowPreview(true);
  };

  // Handle preview modal actions
  const handlePreviewDone = () => {
    // Submit the data and close everything
    onSubmit(previewData, currentModal);
    setShowPreview(false);
    setFormData({});
    setCurrentStep(0);
    setIsDirty(false);
    onClose();
  };

  const handlePreviewEdit = () => {
    // Close preview modal and keep the main modal open
    setShowPreview(false);
    setFormData(previewData); // Preserve the data from preview
    setCurrentStep(0); // Go back to the first step
    setIsDirty(true); // Mark as dirty to prevent accidental tab switching
  };

  const handleLabTestDone = () => {
    // Submit the data and close everything
    onSubmit(previewLabTestData, currentModal);
    setLabTestShowPreview(false);
    setFormData({});
    setCurrentStep(0);
    setIsDirty(false);
    onClose();
  };

  const handleProductDone = () => {
    // Submit product data
    onSubmit(previewProductData, "Product");

    // Close Product Preview modal
    setProductShowPreview(false);

    // Reset main form
    setFormData({});
    setCurrentStep(0);
    setIsDirty(false);

    // Close the main modal if needed
    onClose();
  };

  const handleProductEdit = () => {
    // Close preview modal and keep the main modal open
    setProductShowPreview(false);
    setFormData(previewProductData); // Preserve the data from preview
    setCurrentStep(0); // Go back to the first step
    setIsDirty(true); // Mark as dirty to prevent accidental tab switching
  };

  const handleLabTestEdit = (data: any) => {
    // Close preview modal and keep the main modal open
    setLabTestShowPreview(false);
    // Populate the form with preview data and jump to first step
    setFormData(data);
    setCurrentStep(0);
    setIsDirty(true);
  };

  const handleClosePreview = () => {
    setShowPreview(false);
  };

  const renderForm = () => {
    switch (currentModal) {
      case "Procedure":
        return (
          <ProcedureForm
            onClose={onClose}
            onShowPreview={handleShowPreview}
            initialData={formData}
          />
        );
      case "LabTest":
        return (
          <>
            <LabTestForm
              setCurrentStep={setCurrentStep}
              currentStep={currentStep}
              onNext={handleNextStep}
              onSubmit={handleSubmit}
              onShowLabTestPreview={handleShowLabTestPreview}
              initialData={formData}
              isEditing={Object.keys(formData || {}).length > 0}
            />
          </>
        );
      case "Product":
        return (
          <ProductForm
            onClose={onClose}
            onShowPreview={handleShowProductPreview}
            initialData={formData}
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
    <>
      {/* Main Modal - only show when not showing preview */}
      {isOpen && !showPreview && !showLabTestPreview && !showProductPreview && (
        <Backdrop onClick={onClose}>
          <ModalContainer onClick={(e) => e.stopPropagation()}>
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
      )}

      {/* Preview Modal */}
      {showPreview && (
        <PreviewProcedureModal
          onDone={handlePreviewDone}
          onEdit={handlePreviewEdit}
          formData={previewData}
          onClose={handleClosePreview}
        />
      )}

      {showLabTestPreview && (
        <LabTestModal
          onDone={handleLabTestDone}
          onEdit={handleLabTestEdit}
          formData={previewLabTestData}
          onClose={onClose}
        />
      )}

      {showProductPreview && (
        <PreviewProductModal
          onDone={handleProductDone}
          onEdit={handleProductEdit}
          formData={previewProductData}
          onClose={onClose}
        />
      )}
    </>
  );
};

export default DashboardModal;
