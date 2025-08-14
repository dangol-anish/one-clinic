import React from "react";
import styled from "@emotion/styled";

const commonButtonStyles = `
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 18px;
  cursor: pointer;
  padding: 10px 0;
  font-size: 16px;
  line-height: 1.2;
  box-sizing: border-box;
  transition: all 0.3s ease-in-out;

  /* Tablet styles */
  @media (max-width: 768px) {
    font-size: 15px;
    min-height: 44px;
  }

  /* Mobile styles */
  @media (max-width: 480px) {
    font-size: 14px;
    min-height: 40px;
  }

  /* Extra small mobile */
  @media (max-width: 320px) {
    font-size: 13px;
    min-height: 36px;
  }
`;

const HomeButton = styled.button`
  ${commonButtonStyles}
  background: var(--primary-color);
  color: white;
  border: 2px solid var(--primary-color);

  &:hover {
    background: white;
    color: var(--primary-color);
  }
`;

const OutlineButton = styled.button`
  ${commonButtonStyles}
  background: white;
  color: var(--primary-color);
  border: 2px solid var(--primary-color);

  &:hover {
    background: var(--primary-color);
    color: white;
    transform: translateY(-1px);
  }
`;


interface HomeButtonsProps {
  text: string;
  type?: "button" | "submit" | "reset";
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  variant?: "default" | "outline";
}

const HomeButtons: React.FC<HomeButtonsProps> = ({
  text,
  type = "button",
  onClick,
  variant = "default",
}) => {
  const ButtonComponent = variant === "outline" ? OutlineButton : HomeButton;

  return (
    <ButtonComponent type={type} onClick={onClick}>
        {text}
    </ButtonComponent>
  );
};

export default HomeButtons;
