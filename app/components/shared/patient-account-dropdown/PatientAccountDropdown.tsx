"use client";

import React from "react";
import { DropdownContainer, DropdownItem } from "./PatientAccountDropdown.styles";

interface PatientAccountDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
}

const PatientAccountDropdown: React.FC<PatientAccountDropdownProps> = ({ isOpen, onClose, onLogout }) => {
  if (!isOpen) return null;

  return (
    <DropdownContainer>
      <DropdownItem onClick={onLogout}>Logout</DropdownItem>
      {/* Add other account info links here later if needed */}
    </DropdownContainer>
  );
};

export default PatientAccountDropdown;
