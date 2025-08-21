"use client";

import React from "react";
import styled from "@emotion/styled";

interface CTAButtonsProps {
  className?: string;
}

// Container that centers the button horizontally
const ButtonContainer = styled.div`
  display: none;
  flex-direction: column;
  gap: 12px;
  width: 80%;
  max-width: 150px; /* Optional: limits width on large screens */
  margin: 0 auto; /* Horizontally centers */

  @media (min-width: 640px) {
  display: flex;
    flex-direction: row;
  }
`;

// The primary button styling
const PrimaryButton = styled.button`
  width: 100%;
  font-size: var(--font-button-size);
  background: var( --btn-primary-bg);
  color: white;
  border-radius: 16px;
  padding: 10px 16px;
  font-weight: var(--font-button-weight);
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 0.5em;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px var(--btn-hovered-primary-bg);
  }
`;

// Main component
export default function FeatureButton({ className = "" }: CTAButtonsProps) {
  return (
    <ButtonContainer className={className}>
      <PrimaryButton>Explore Doctors</PrimaryButton>
    </ButtonContainer>
  );
}
