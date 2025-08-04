"use client";

import React from "react";
import styled from "@emotion/styled";

interface CTAButtonsProps {
  className?: string;
}

const ButtonContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 80%;

  @media (min-width: 640px) {
    flex-direction: row;
  }
`;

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

const OutlineButton = styled.button`
  width: 120%;
  border: 2px solid var(--primary-purple);
  color: var(--primary-purple);
  background: white;
  border-radius: 20px;
  padding: 0rem 1.5rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: var(--primary-purple);
    color: white;
    transform: translateY(-2px);
  }
`;

export default function CTAButtons({ className = "" }: CTAButtonsProps) {
  return (
    <ButtonContainer className={className}>
      <PrimaryButton>Contact Us</PrimaryButton>
      <OutlineButton>Book Consultation Now</OutlineButton>
    </ButtonContainer>
  );
}
