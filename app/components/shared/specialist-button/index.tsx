"use client";

import React from "react";
import styled from "@emotion/styled";

interface SpecialistButtonsProps {
  className?: string;
}

// Container that centers the button horizontally
const ButtonContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 80%;
  max-width: 150px; /* Optional: limits width on large screens */
  margin: 0 auto; /* Horizontally centers */

  @media (min-width: 640px) {
    flex-direction: row;
  }
`;

// The primary button styling
const PrimaryButton = styled.button`
  width: 100%;
  font-size: 16px;
  background: linear-gradient(90deg, #7c61a5 0%, #cfb4f9 100%);
  color: white;
  border-radius: 20px;
  padding: 10px 16px;
  font-weight: 500;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(107, 70, 193, 0.3);
  }
`;

// Main component
export default function SpecialistButton({
  className = "",
}: SpecialistButtonsProps) {
  return (
    <ButtonContainer className={className}>
      <PrimaryButton>Explore Doctors</PrimaryButton>
    </ButtonContainer>
  );
}
