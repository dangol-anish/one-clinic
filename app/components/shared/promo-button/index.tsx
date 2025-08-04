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
  font-size: 16px;
  background: linear-gradient(90deg, #7c61a5 0%, #cfb4f9 100%);
  color: white;
  border-radius: 100px !important;
  padding: 10px 16px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  outline: none;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(107, 70, 193, 0.3);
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
