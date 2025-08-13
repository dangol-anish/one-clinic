import React from "react";
import styled from "@emotion/styled";

const HomeButton = styled.button`
  background: var(--color-primary);
  width: 100%;
  display: flex;
  justify-content: center;
  border-radius: 18px;
  cursor: pointer;
  padding: 10px 0;
   border: 2px solid var(--primary-color);
   transition: all 0.3s ease-in-out;
   &:hover{
  background: white;
  color: var(--primary-color);

   }

`;

const OutlineButton = styled.button`
  width: 100%;
  background: white;
  border: 2px solid var(--primary-color);
   transition: all 0.3s ease-in-out;
  border-radius: 18px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 16px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 10px 0;
  color: var(--primary-color);
  &:hover {
    background: var(--primary-color);
    color: white;
    transform: translateY(-1px);
  }

  /* Tablet styles */
  @media (max-width: 768px) {
    font-size: 15px;
    min-height: 44px;
  }

  /* Mobile styles */
  @media (max-width: 480px) {
    font-size: 14px;
    min-height: 40px;
     border-radius: 18px;
  }

  /* Extra small mobile */
  @media (max-width: 320px) {
    font-size: 13px;
    min-height: 36px;
      border-radius: 18px;
  }
`;

const HomeButtonText = styled.div`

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
