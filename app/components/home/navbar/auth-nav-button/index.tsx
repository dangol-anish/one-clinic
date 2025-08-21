/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import React, { ReactNode } from "react";

interface HomeNavButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

const buttonStyle = css`
  padding: 0.5rem 1rem;

  background: var(--primary-color);

  color: white;

  cursor: pointer;
  transition: background-color 0.2s;
  border-radius: 18px;
  border: 2px solid var(--primary-color);
  &:hover {
    border: 2px solid var(--primary-color);
    background: white;
    color: var(--primary-color);
  }

  &:disabled {
    background-color: #9ca3af; /* gray-400 */
    cursor: not-allowed;
  }
`;

const HomeNavButton: React.FC<HomeNavButtonProps> = ({
  children,
  onClick,
  className = "",
  type = "button",
  disabled = false,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={className}
      css={buttonStyle}
    >
      {children}
    </button>
  );
};

export default HomeNavButton;
