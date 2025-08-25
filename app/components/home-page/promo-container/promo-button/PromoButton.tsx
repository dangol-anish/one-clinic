"use client";

import React from "react";
import styled from "@emotion/styled";

const ButtonContainer = styled.div`
  display: flex;

  align-items: center;
`;

const StyledButton = styled.button`
  width: 100%;
  max-width: 250px;
  font-size: var(--font-button-size);
  background: var(--btn-primary-bg);
  color: white;
  border-radius: 16px;
  padding: 10px 16px;
  font-weight: var(--font-button-weight);
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  outline: none;

  border: 1px solid var(--color-primary);

  &:hover {
    border: 1px solid var(--color-primary);
    background: transparent;
    color: var(--color-primary);
  }

  &:focus {
    outline: none;
  }
`;

export default function PromoButton() {
  return (
    <ButtonContainer>
      <StyledButton>Schedule Your Consultation</StyledButton>
    </ButtonContainer>
  );
}
