"use client";

import React from "react";
import styled from "@emotion/styled";

interface SpecialistButtonsProps {
  className?: string;
}

// Container that centers the button horizontally
const ButtonContainer = styled.div`
  display: none;

  @media (min-width: 640px) {
    display: flex;
    flex-direction: row;

    gap: 12px;
    width: 80%;
    max-width: 150px; /* Optional: limits width on large screens */
    margin: 0 auto; /* Horizontally centers */
    margin-top: 1em;
  }
`;

// The primary button styling
const PrimaryButton = styled.button`
  width: 100%;
  font-size: 16px;
  background: var(--btn-primary-bg);
  color: white;
  border-radius: 20px;
  padding: 10px 16px;
  font-weight: 500;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 0.5em;
  border: 1px solid var(--color-primary);

  &:hover {
    border: 1px solid var(--color-primary);
    background: transparent;
    color: var(--color-primary);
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
