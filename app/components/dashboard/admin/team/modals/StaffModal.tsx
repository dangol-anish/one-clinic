import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";

import { AppDispatch, RootState } from "@/app/store/store";
import {
  updateFormData,
  fetchMedicalStaffForEdit,
  setEditMode,
  resetForm,
} from "@/app/store/slices/medicalStaffSlice";
import {
  onboardMedicalStaff,
  updateMedicalStaff,
} from "@/app/services/medicalStaffService";
import { mapMedicalStaffFormDataToDto } from "@/app/utils/mapMedicalStaffFormDataToDto";
import { MedicalStaffFormData } from "@/app/form/medicalStaffValidators";
import TrashIcon from "@/public/dashboard/services/modal/Trash.svg";
import styled from "@emotion/styled";
import Image from "next/image";
import React from "react";
import { AiOutlineCheck, AiOutlineClose } from "react-icons/ai";

import AddMedicalStaffForm from "./AddMedicalStaffForm";
import EditMedicalStaffForm from "./EditMedicalStaffForm";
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
  background: #fff;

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
    currentMedicalStaffId,
    editMode,
    editedStaffData,
  } = useSelector((state: RootState) => state.medicalStaff);

  console.log("🔍 StaffModal Render - editMode from Redux:", editMode);

  const clinic = useSelector((state: RootState) => state.clinic.clinic);
  const clinicId = clinic?.data.id;

  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<any>({});
  const [isDirty, setIsDirty] = useState(false);
  const [pendingTab, setPendingTab] = useState<StaffModalType | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);

  // Medical Staff preview
  const [showMedicalStaffPreview, setShowMedicalStaffPreview] = useState(false);
  const [previewMedicalStaffData, setPreviewMedicalStaffData] =
    useState<MedicalStaffFormData | null>(null);

  // Management Team preview
  const [showManagementTeamPreview, setShowManagementTeamPreview] =
    useState(false);
  const [previewManagementTeamData, setPreviewManagementTeamData] =
    useState<any>({});

  // State for edit mode in the form component
  const [formEditData, setFormEditData] = useState<MedicalStaffFormData | null>(
    null
  );
  const [isFormEditing, setIsFormEditing] = useState(false);

  useEffect(() => {
    if (isOpen && editMode && currentMedicalStaffId && clinicId) {
      console.log(
        "StaffModal useEffect: isOpen, editMode, currentMedicalStaffId, clinicId are true."
      );
      console.log(
        "StaffModal useEffect: Dispatching fetchMedicalStaffForEdit with clinicId:",
        clinicId,
        "staffId:",
        currentMedicalStaffId
      );
      dispatch(fetchMedicalStaffForEdit({ clinicId, staffId: currentMedicalStaffId }));
    }
  }, [isOpen, editMode, currentMedicalStaffId, clinicId, dispatch]);

  useEffect(() => {
    if (editMode) {
      console.log(
        "StaffModal useEffect: editMode is true. medicalStaffReduxFormData:",
        medicalStaffReduxFormData
      );
    }
  }, [editMode, medicalStaffReduxFormData]);

  // Medical Staff
  const handleShowMedicalStaffPreview = (data: MedicalStaffFormData) => {
    const mergedData = { ...formData, ...data };
    setPreviewMedicalStaffData(mergedData);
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
    // Reset edit states when switching tabs
    setFormEditData(null);
    setIsFormEditing(false);
  };

  const handleConfirmSwitch = () => {
    if (pendingTab) {
      setFormData({});
      setCurrentStep(0);
      setIsDirty(false);
      setCurrentModal(pendingTab);
      setPendingTab(null);
      setShowConfirm(false);
      // Reset edit states when switching tabs
      setFormEditData(null);
      setIsFormEditing(false);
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
    // Clear form edit mode after user starts navigating
    if (isFormEditing) {
      setIsFormEditing(false);
      setFormEditData(null);
    }
  };

  // Updated setCurrentStep handler to clear edit mode
  const handleSetCurrentStep = (step: number) => {
    setCurrentStep(step);
    // Clear form edit mode after user starts navigating
    if (isFormEditing && step > 0) {
      setIsFormEditing(false);
      setFormEditData(null);
    }
  };

  // Medical Staff preview actions
  const handleMedicalStaffPreviewDone = async (formDataToSubmit?: MedicalStaffFormData) => {
    const dataToSubmit = formDataToSubmit || previewMedicalStaffData;

    if (!clinicId) {
      toast.error("Clinic ID not found. Cannot submit data.");
      return;
    }

    if (!dataToSubmit) {
      toast.error("No data to submit.");
      return;
    }

    console.log("🔍 handleMedicalStaffPreviewDone: Checking editMode and staffIdToEdit before API call.");
    console.log("🔍 handleMedicalStaffPreviewDone: editMode =", editMode);
    console.log("🔍 handleMedicalStaffPreviewDone: currentMedicalStaffId =", currentMedicalStaffId);

    try {
      const medicalStaffDto = await mapMedicalStaffFormDataToDto(
        dataToSubmit,
        clinicId
      );

      let result;
      if (editMode && currentMedicalStaffId) {
        result = await updateMedicalStaff(
          clinicId.toString(),
          currentMedicalStaffId,
          medicalStaffDto
        );
      } else {
        result = await onboardMedicalStaff(medicalStaffDto);
      }

      if (result) {
        toast.success(
          editMode
            ? "Medical staff updated successfully!"
            : "Medical staff onboarded successfully!"
        );
        setShowMedicalStaffPreview(false);
        setFormData({});
        setCurrentStep(0);
        setIsDirty(false);
        setFormEditData(null);
        setIsFormEditing(false);
        setPreviewMedicalStaffData(null);
        dispatch(resetForm());
        onClose();
      } else {
        toast.error("An unknown error occurred during submission.");
      }
    } catch (error) {
      console.error("❌ Error processing or submitting form data:", error);
      toast.error("Failed to process or submit form data. Please try again.");
    }
  };

  // Handle edit from preview modal
  const handleMedicalStaffPreviewEdit = () => {
    if (previewMedicalStaffData) {
      // Set the preview data as edit data for the form
      setFormEditData(previewMedicalStaffData);
      setIsFormEditing(true);
      setShowMedicalStaffPreview(false);
      // Form will automatically go to step 0 and populate data
    }
  };

  // Management Team preview actions
  const handleManagementTeamPreviewDone = () => {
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
    console.log("🔍 StaffModal renderForm - editMode:", editMode);
    console.log("🔍 StaffModal renderForm - isFormEditing:", isFormEditing);
    console.log(
      "🔍 StaffModal renderForm - medicalStaffReduxFormData:",
      medicalStaffReduxFormData
    );
    console.log("🔍 StaffModal renderForm - currentMedicalStaffId:", currentMedicalStaffId);

    switch (currentModal) {
      case "MedicalStaff":
        // Simplified check - just look for data with an ID
        const hasEditData =
          medicalStaffReduxFormData &&
          typeof medicalStaffReduxFormData === "object" &&
          Object.keys(medicalStaffReduxFormData).length > 0 &&
          medicalStaffReduxFormData.id;

        console.log("🔍 StaffModal: hasEditData:", hasEditData);
        console.log(
          "🔍 StaffModal: Passing initialFormData to AddMedicalStaffForm:",
          hasEditData ? medicalStaffReduxFormData : undefined
        );

        return editMode ? (
          <EditMedicalStaffForm
            setCurrentStep={handleSetCurrentStep}
            currentStep={currentStep}
            onNext={handleNextStep}
            onSubmit={() => {}}
            onShowMedicalStaffPreview={handleShowMedicalStaffPreview}
            onEditSubmit={handleMedicalStaffPreviewDone}
            initialFormData={medicalStaffReduxFormData}
            editData={formEditData}
            isEditing={isFormEditing}
          />
        ) : (
          <AddMedicalStaffForm
            setCurrentStep={handleSetCurrentStep}
            currentStep={currentStep}
            onNext={handleNextStep}
            onSubmit={() => {}}
            onShowMedicalStaffPreview={handleShowMedicalStaffPreview}
            initialFormData={
              hasEditData && !isFormEditing
                ? medicalStaffReduxFormData
                : undefined
            }
            editData={formEditData}
            isEditing={isFormEditing}
          />
        );
      case "ManagementTeam":
        console.log("🔍 StaffModal renderForm: Rendering ManagementTeam form");
        return (
          <AddManagementTeamForm
            setCurrentStep={handleSetCurrentStep}
            currentStep={currentStep}
            onNext={handleNextStep}
            onSubmit={() => {}}
            onShowManagementTeamPreview={handleShowManagementTeamPreview}
          />
        );
    }
  };
  const modalHeadings: Record<StaffModalType, string> = {
    MedicalStaff: editMode ? "Edit Medical Staff" : "Add Medical Staff",
    ManagementTeam: "Add Management Team",
  };

  const handleCloseModal = () => {
    setFormEditData(null);
    setIsFormEditing(false);
    setPreviewMedicalStaffData(null);
    onClose();
  };

  // Add this in StaffModal component
  console.log(
    "🔍 StaffModal - medicalStaffReduxFormData:",
    medicalStaffReduxFormData
  );
  console.log("🔍 StaffModal - editedStaffData:", editedStaffData);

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
      {showMedicalStaffPreview && previewMedicalStaffData && (
        <PreviewMedicalStaff
          formData={previewMedicalStaffData}
          onDone={() => handleMedicalStaffPreviewDone(previewMedicalStaffData)}
          onEdit={handleMedicalStaffPreviewEdit}
          onClose={handleCloseModal}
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
