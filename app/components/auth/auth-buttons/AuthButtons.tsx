import React from "react";
import styled from "@emotion/styled";

const FormWrapper = styled.div`
  width: 100%;
  max-width: 560px; /* max width shared by both input & button */
  display: flex;
  flex-direction: column;
  gap: 1em; /* spacing between input and button */

  /* Tablet */
  @media (min-width: 768px) {
    max-width: 320px;
  }

  /* Desktop */
  @media (min-width: 1024px) {
    max-width: 560px;
  }
`;

const AuthButton = styled.button`
  width: 100%; /* make button full width of parent */
  max-width: 100%; /* don’t exceed parent */
  background: var(--violet-linear);
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 18px;
  border: none;
  cursor: pointer;
  margin-top: 1em;
  font-size: 14px;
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
  disabled?: boolean;
}

const AuthButtons: React.FC<AuthButtonsProps> = ({
  text,
  type = "button",
  onClick,
}) => {
  return (
    <FormWrapper>
      <AuthButton type={type} onClick={onClick}>
        <AuthButtonText>{text}</AuthButtonText>
      </AuthButton>
    </FormWrapper>
  );
};

export default AuthButtons;
