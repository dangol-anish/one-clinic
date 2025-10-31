"use client";

import React from "react";
import {
  DropdownContainer,
  DropdownItem,
} from "./PatientAccountDropdown.styles";

interface PatientAccountDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
}

const PatientAccountDropdown: React.FC<PatientAccountDropdownProps> = ({
  isOpen,
  onClose,
  onLogout,
}) => {
  if (!isOpen) return null;

  return <DropdownContainer>hello</DropdownContainer>;
};

export default PatientAccountDropdown;
