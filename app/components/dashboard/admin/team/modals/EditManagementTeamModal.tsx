import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/app/store/store";
import {
  ModalOverlay,
  ModalContainer,
  ModalHeader,
  ModalTitle,
} from "../TeamList.styles"; // Assuming these styles are shared

import EditManagementTeamForm from "./EditManagementTeamForm"; // Import the new form component
import {
  clearManagementTeamEditState,
  updateManagementTeamThunk,
} from "@/app/store/slices/managementTeamSlice";
import { toast } from "react-toastify";

interface EditManagementTeamModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EditManagementTeamModal: React.FC<EditManagementTeamModalProps> = ({
  isOpen,
  onClose,
}) => {
  const dispatch = useDispatch();
  const managementTeamMemberToEdit = useSelector(
    (state: RootState) => state.managementTeam.managementTeamMemberToEdit
  );
  const clinic = useSelector((state: RootState) => state.clinic.clinic);
  const clinicId = clinic?.data.id;

  if (!isOpen) return null;

  console.log(
    "managementTeamMemberToEdit (original state):\n",
    managementTeamMemberToEdit
  );

  const handleFormSubmit = async (payload: any) => {
    if (!clinicId) {
      toast.error("Clinic ID not available. Cannot update member.");
      return;
    }
    if (!managementTeamMemberToEdit?.id) {
      toast.error("Member ID not available. Cannot update member.");
      return;
    }

    try {
      await dispatch(
        updateManagementTeamThunk({
          clinicId: clinicId.toString(),
          memberId: managementTeamMemberToEdit.data.data.id.toString(), // This was the original line
          payload,
        })
      ).unwrap();
      toast.success("Management team member updated successfully!");
      handleClose();
    } catch (error: any) {
      console.error("Failed to update management team member:", error);
      toast.error(error.message || "Failed to update member.");
    }
  };

  const handleClose = () => {
    dispatch(clearManagementTeamEditState()); // Clear edit state when modal closes
    onClose();
  };

  return (
    <ModalOverlay>
      <ModalContainer>
        <div style={{ position: "relative" }}>
          <ModalHeader>
            <ModalTitle>Edit Management Team Member</ModalTitle>
            <button
              onClick={handleClose}
              style={{
                background: "none",
                border: "none",
                fontSize: "1.5rem",
                cursor: "pointer",
                position: "absolute",
                right: "1rem",
                top: "1rem",
              }}
            >
              &times;
            </button>
          </ModalHeader>
        </div>
        {managementTeamMemberToEdit?.data?.data ? (
          <EditManagementTeamForm
            initialData={managementTeamMemberToEdit.data.data}
            onSubmit={handleFormSubmit}
            onCancel={handleClose}
          />
        ) : (
          <></>
        )}
      </ModalContainer>
    </ModalOverlay>
  );
};

export default EditManagementTeamModal;
