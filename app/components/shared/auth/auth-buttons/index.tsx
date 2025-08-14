import React from "react";
import styled from "@emotion/styled";

const AuthButton = styled.button`
  background: var(--violet-linear);
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 18px;
  border: none;
  cursor: pointer;
  margin-top: 1em;

  font-size: 14px;

  /* Tablet */
  @media (min-width: 768px) {
    font-size: 15px;
   
    max-width: 320px; /* optional: keep it from stretching too wide */
  }

  /* Desktop */
  @media (min-width: 1024px) {
    font-size: 16px;

    max-width: 560px;
  }
`;


const AuthButtonText = styled.div`
  font-size: 16px;
  color: white;
  padding: 10px 0;
`;

interface AuthButtonsProps {
  text: string;
  type?: "button" | "submit" | "reset";
  onClick?: React.MouseEventHandler<HTMLButtonElement>; // Added onClick prop
}

const AuthButtons: React.FC<AuthButtonsProps> = ({
  text,
  type = "button",
  onClick,
}) => {
  return (
    <AuthButton type={type} onClick={onClick}>
      <AuthButtonText>{text}</AuthButtonText>
    </AuthButton>
  );
};

export default AuthButtons;
