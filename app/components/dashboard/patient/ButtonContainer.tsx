"use client";

import React from "react";
import styled from "@emotion/styled";
import { motion } from "framer-motion";

interface ButtonsProps {
  className?: string;
  isEditing?: boolean;
  onEdit?: () => void;
  onSave?: () => void;
  onDelete?: () => void;
}

const ButtonContainer = styled(motion.div)`
  display: flex;
  gap: 1em;
  justify-content: flex-end;
`;

const PrimaryButton = styled(motion.button)`
  width: 200px;
  font-size: var(--font-button-size);
  background: var(--btn-primary-bg);
  color: white;
  border-radius: 16px;
  padding: 8px 12px;

  font-weight: var(--font-button-weight);
  border: 1px solid var(--btn-primary-bg);
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: transparent;
    color: var(--btn-primary-bg);
    transform: translateY(-1px);
    box-shadow: 0 10px 25px var(--nav-bg);
  }
`;

const OutlineButton = styled(motion.button)`
  width: 200px;
  border: 1px solid var(--primary-color);
  color: var(--primary-color);
  padding: 8px 12px;

  border-radius: 16px;

  font-weight: var(--font-button-weight);
  cursor: pointer;
  transition: all 0.3s ease;

  font-size: var(--font-button-size);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  &:hover {
    background: var(--primary-color);
    color: white;
    transform: translateY(-1px);
  }

  /* Tablet styles */
  @media (max-width: 768px) {
    width: 100%;
    padding: 0.75rem 1.25rem;
    font-size: var(--font-button-size);
    min-height: 44px;
  }

  /* Mobile styles */
  @media (max-width: 480px) {
    width: 100%;
    padding: 0.625rem 1rem;
    font-size: var(--font-button-size);
    min-height: 40px;
    border-radius: 16px;
  }

  /* Extra small mobile */
  @media (max-width: 320px) {
    padding: 0.5rem 0.75rem;
    font-size: var(--font-button-size);
    min-height: 36px;
    border-radius: 16px;
  }
`;

// Simplified animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.4,
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

export default function Buttons({
  className = "",
  isEditing = false,
  onEdit,
  onSave,
  onDelete,
}: ButtonsProps) {
  const handleEditClick = () => {
    if (isEditing) {
      onSave?.();
    } else {
      onEdit?.();
    }
  };

  return (
    <ButtonContainer
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <OutlineButton onClick={onDelete}>Delete</OutlineButton>
      <PrimaryButton onClick={handleEditClick}>
        {isEditing ? "Save" : "Edit"}
      </PrimaryButton>
    </ButtonContainer>
  );
}
