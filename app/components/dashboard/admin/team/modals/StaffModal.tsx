import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";

import { AppDispatch, RootState } from "@/app/store/store";
import {
  onboardMedicalStaff,
  updateFormData,
  fetchMedicalStaffForEdit,
  updateMedicalStaff,
  setEditMode,
  resetForm,
} from "@/app/store/slices/medicalStaffSlice";
import { mapMedicalStaffFormDataToDto } from "@/app/utils/mapMedicalStaffFormDataToDto";
import TrashIcon from "@/public/dashboard/services/modal/Trash.svg";
import styled from "@emotion/styled";
import Image from "next/image";
import React from "react";
import { AiOutlineClose } from "react-icons/ai";

import AddMedicalStaffForm from "./AddMedicalStaffForm";
import AddManagementTeamForm from "./AddManagementTeamForm";

import PreviewMedicalStaff from "./PreviewMedicalStaff";
import PreviewManagementTeam from "./PreviewManagementTeam";

export type StaffModalType = "MedicalStaff" | "ManagementTeam";

interface StaffModalProps {
  isOpen: boolean;
  currentModal: StaffModalType;
  setCurrentModal: (modal: StaffModalType) => void;
  onClose: () => void;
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
  height: 700px;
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

const StaffModal: React.FC<StaffModalProps> = ({
  isOpen,
  currentModal,
  setCurrentModal,
  onClose,
}) => {
  const dispatch: AppDispatch = useDispatch();
  const {
    status,
    formData: medicalStaffReduxFormData,
    staffIdToEdit,
    isEditMode,
    editedStaffData,
  } = useSelector((state: RootState) => state.medicalStaff);
  const clinic = useSelector((state: RootState) => state.clinic.clinic);
  const clinicId = clinic?.data.id;

  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<any>({});
  const [isDirty, setIsDirty] = useState(false);
  const [pendingTab, setPendingTab] = useState<StaffModalType | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);

  // Medical Staff preview
  const [showMedicalStaffPreview, setShowMedicalStaffPreview] = useState(false);
  const [previewMedicalStaffData, setPreviewMedicalStaffData] = useState<any>(
    {}
  );

  // Management Team preview
  const [showManagementTeamPreview, setShowManagementTeamPreview] =
    useState(false);
  const [previewManagementTeamData, setPreviewManagementTeamData] =
    useState<any>({});

  useEffect(() => {
    if (isOpen && isEditMode && staffIdToEdit && clinicId) {
      dispatch(fetchMedicalStaffForEdit({ clinicId, staffId: staffIdToEdit }));
    }
  }, [isOpen, isEditMode, staffIdToEdit, clinicId, dispatch]);

  useEffect(() => {
    if (isEditMode && editedStaffData) {
      console.log("StaffModal: editedStaffData updated:", editedStaffData);
    }
  }, [isEditMode, editedStaffData]);

  // Medical Staff
  const handleShowMedicalStaffPreview = (data: any) => {
    setPreviewMedicalStaffData({ ...formData, ...data });
    setShowMedicalStaffPreview(true);
  };

  // Management Team
  const handleShowManagementTeamPreview = (data: any) => {
    setPreviewManagementTeamData({ ...formData, ...data });
    setShowManagementTeamPreview(true);
  };

  const handleTabSwitch = (newType: StaffModalType) => {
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

  // Medical Staff preview actions
  const handleMedicalStaffPreviewDone = async () => {
    if (!clinicId) {
      toast.error("Clinic ID not found. Cannot submit data.");
      return;
    }

    try {
      const medicalStaffDto = await mapMedicalStaffFormDataToDto(
        previewMedicalStaffData,
        clinicId
      );

      let resultAction;
      if (isEditMode && staffIdToEdit) {
        resultAction = await dispatch(
          updateMedicalStaff({
            clinicId,
            staffId: staffIdToEdit,
            data: medicalStaffDto,
          })
        );
      } else {
        resultAction = await dispatch(onboardMedicalStaff(medicalStaffDto));
      }

      if (
        (isEditMode && updateMedicalStaff.fulfilled.match(resultAction)) ||
        (!isEditMode && onboardMedicalStaff.fulfilled.match(resultAction))
      ) {
        toast.success(
          isEditMode
            ? "Medical staff updated successfully!"
            : "Medical staff onboarded successfully!"
        );
        setShowMedicalStaffPreview(false); // close preview
        setFormData({});
        setCurrentStep(0);
        setIsDirty(false);
        dispatch(resetForm()); // Reset Redux form state and edit mode
        onClose(); // close main modal
      } else {
        if (resultAction.payload) {
          const errorPayload = resultAction.payload as { message?: string };
          toast.error(
            `Submission failed: ${errorPayload.message || "Unknown error"}`
          );
        } else {
          toast.error("An unknown error occurred during submission.");
        }
      }
    } catch (error) {
      console.error("❌ Error processing or submitting form data:", error);
      toast.error("Failed to process or submit form data. Please try again.");
    }
  };

  const handleMedicalStaffPreviewEdit = () => {
    setShowMedicalStaffPreview(false); // Close the preview modal
    setCurrentStep(0); // Go back to the first step of the form
    // Update Redux with the current preview data so the form can access it
    dispatch(updateFormData(previewMedicalStaffData));
  };

  // Management Team preview actions
  const handleManagementTeamPreviewDone = () => {
    // onSubmit(previewManagementTeamData, currentModal); // submit data
    setShowManagementTeamPreview(false);
    setFormData({});
    setCurrentStep(0);
    setIsDirty(false);
    onClose();
  };

  const handleManagementTeamPreviewEdit = () => {
    setShowManagementTeamPreview(false);
  };

  const renderForm = () => {
    switch (currentModal) {
      case "MedicalStaff":
        return (
          <AddMedicalStaffForm
            setCurrentStep={setCurrentStep}
            currentStep={currentStep}
            onNext={handleNextStep}
            onSubmit={() => {}} // No longer used here
            onShowMedicalStaffPreview={handleShowMedicalStaffPreview}
            initialFormData={
              isEditMode ? editedStaffData?.data : medicalStaffReduxFormData
            } // Pass Redux formData
          />
        );
      case "ManagementTeam":
        return (
          <AddManagementTeamForm
            setCurrentStep={setCurrentStep}
            currentStep={currentStep}
            onNext={handleNextStep}
            onSubmit={() => {}} // No longer used here
            onShowManagementTeamPreview={handleShowManagementTeamPreview}
          />
        );
    }
  };

  const modalHeadings: Record<StaffModalType, string> = {
    MedicalStaff: isEditMode ? "Edit Medical Staff" : "Add Medical Staff",
    ManagementTeam: "Add Management Team",
  };

  const handleCloseModal = () => {
    dispatch(resetForm()); // Reset Redux form state and edit mode
    onClose();
  };

  return (
    <>
      {/* Main Modal */}
      {isOpen && !showMedicalStaffPreview && !showManagementTeamPreview && (
        <Backdrop onClick={handleCloseModal}>
          <ModalContainer onClick={(e) => e.stopPropagation()}>
            <CloseButton onClick={handleCloseModal}>
              <AiOutlineClose />
            </CloseButton>

            <ModalWrapper>
              <ModalTitle>{modalHeadings[currentModal]}</ModalTitle>

              <ModalTabs>
                {(["MedicalStaff", "ManagementTeam"] as StaffModalType[]).map(
                  (type) => (
                    <TabButton
                      key={type}
                      active={type === currentModal}
                      onClick={() => handleTabSwitch(type)}
                    >
                      {type === "MedicalStaff"
                        ? "Medical Staff"
                        : "Management Team"}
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
                    Unsaved staff info will be lost.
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

      {/* Medical Staff Preview Modal */}
      {showMedicalStaffPreview && (
        <PreviewMedicalStaff
          formData={previewMedicalStaffData}
          onDone={handleMedicalStaffPreviewDone}
          onEdit={handleMedicalStaffPreviewEdit}
          onClose={handleCloseModal} // optional
          isSubmitting={status === "loading"}
        />
      )}

      {/* Management Team Preview Modal */}
      {showManagementTeamPreview && (
        <PreviewManagementTeam
          formData={previewManagementTeamData}
          onDone={handleManagementTeamPreviewDone}
          onEdit={handleManagementTeamPreviewEdit}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
};

export default StaffModal;
