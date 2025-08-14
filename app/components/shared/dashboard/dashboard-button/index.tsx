import React from "react";
import styled from "@emotion/styled";

// Styled button matching AuthButton
const DashboardButton = styled.button`
  background: var(--violet-linear);
  width: 100%;        /* full width */
  max-width: 100%;    /* don’t exceed parent */
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 18px;
  border: none;
  cursor: pointer;
  margin-top: 1em;    /* spacing from element above */
  font-size: 14px;

  /* Tablet */
  @media (min-width: 768px) {
    font-size: 15px;
    max-width: 320px;
  }

  /* Desktop */
  @media (min-width: 1024px) {
    font-size: 16px;
    max-width: 560px;
  }
`;

const DashboardButtonText = styled.div`
  font-size: 16px;
  color: white;
  padding: 10px 0;
`;

const FormWrapper = styled.div`
  width: 100%;
  max-width: 560px;  /* max width shared by input & button */
  display: flex;
  flex-direction: column;
  gap: 1em;           /* spacing between input and button */

  /* Tablet */
  @media (min-width: 768px) {
    max-width: 320px;
  }

  /* Desktop */
  @media (min-width: 1024px) {
    max-width: 560px;
  }
`;


interface DashboardButtonsProps {
  text: string;
  type?: "button" | "submit" | "reset";
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

const DashboardButtons: React.FC<DashboardButtonsProps> = ({
  text,
  type = "button",
  onClick,
}) => {
  return (

    <FormWrapper>
    <DashboardButton type={type} onClick={onClick}>
      <DashboardButtonText>{text}</DashboardButtonText>
    </DashboardButton>
    </FormWrapper>
  );
};

export default DashboardButtons;
