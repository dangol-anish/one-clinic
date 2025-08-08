import React from "react";
import styled from "@emotion/styled";

const HomeButton = styled.button`
  background: var(--violet-linear);
  width: 100%;
  display: flex;
  justify-content: center;
  border-radius: 18px;
  border: none;
  cursor: pointer;
`;

const OutlineButton = styled.button`
  width: 100%;
  border: 2px solid var(--primary-color);
  color: var(--primary-color);

  border-radius: 20px;
  padding: 0rem 1.5rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  min-height: 48px;
  font-size: 16px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  &:hover {
    background: #cfb4f9;
    color: white;
    transform: translateY(-1px);
  }

  /* Tablet styles */
  @media (max-width: 768px) {
    width: 100%;
    padding: 0.75rem 1.25rem;
    font-size: 15px;
    min-height: 44px;
  }

  /* Mobile styles */
  @media (max-width: 480px) {
    width: 100%;
    padding: 0.625rem 1rem;
    font-size: 14px;
    min-height: 40px;
    border-radius: 20px;
  }

  /* Extra small mobile */
  @media (max-width: 320px) {
    padding: 0.5rem 0.75rem;
    font-size: 13px;
    min-height: 36px;
    border-radius: 20px;
  }
`;

const HomeButtonText = styled.div`
  font-size: 16px;
  color: white;
  padding: 10px 0;
`;

interface HomeButtonsProps {
  text: string;
  type?: "button" | "submit" | "reset";
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  variant?: "default" | "outline"; // New optional prop
}

const HomeButtons: React.FC<HomeButtonsProps> = ({
  text,
  type = "button",
  onClick,
  variant = "default", // Default to "default"
}) => {
  const ButtonComponent = variant === "outline" ? OutlineButton : HomeButton;

  return (
    <ButtonComponent type={type} onClick={onClick}>
      {/* Outline button text shouldn't always be white */}
      <HomeButtonText
        style={{
          color: variant === "outline" ? "var(--primary-purple)" : "white",
        }}
      >
        {text}
      </HomeButtonText>
    </ButtonComponent>
  );
};

export default HomeButtons;
