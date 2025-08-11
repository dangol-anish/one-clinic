import React from "react";
import styled from "@emotion/styled";

const HomeButton = styled.button`
  background: var(--violet-linear);
  width: 100%;
  display: flex;
  justify-content: center;
  border-radius: 18px;

  cursor: pointer;
  min-height: 48px;
  padding: 10px 0;
`;

const OutlineButton = styled.button`
  width: 100%;
  border: 2px solid var(--primary-color);
  color: var(--primary-color);
  border-radius: 20px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  min-height: 48px;
  font-size: 16px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 10px 0;

  &:hover {
    background: #cfb4f9;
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
    border-radius: 20px;
  }

  /* Extra small mobile */
  @media (max-width: 320px) {
    font-size: 13px;
    min-height: 36px;
    border-radius: 20px;
  }
`;

const HomeButtonText = styled.div`
  font-size: 16px;
  color: white;
  padding: 0; /* removed padding to avoid double padding */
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
