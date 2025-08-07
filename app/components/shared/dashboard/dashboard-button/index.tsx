import React from "react";
import styled from "@emotion/styled";

const DashboardButton = styled.button`
  background: var(--violet-linear);
  width: 50%;
  display: flex;
  justify-content: center;
  border-radius: 18px;
  border: none;
  cursor: pointer;
`;

const DashboardButtonText = styled.div`
  font-size: 16px;
  color: white;
  padding: 10px 0;
`;

interface DashboardButtonsProps {
  text: string;
  type?: "button" | "submit" | "reset";
  onClick?: React.MouseEventHandler<HTMLButtonElement>; // Added onClick prop
}

const DashboardButtons: React.FC<DashboardButtonsProps> = ({
  text,
  type = "button",
  onClick,
}) => {
  return (
    <DashboardButton type={type} onClick={onClick}>
      <DashboardButtonText>{text}</DashboardButtonText>
    </DashboardButton>
  );
};

export default DashboardButtons;
