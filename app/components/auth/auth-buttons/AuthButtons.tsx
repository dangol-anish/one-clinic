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

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";

interface AuthButtonProps {
  variant: ButtonVariant;
}

const getButtonStyles = (variant: ButtonVariant) => {
  const styles = {
    primary: `
      background: var(--color-primary);
      color: white;
      border: 1px solid var(--color-primary);
      &:hover {
      background: white;
      color: var(--color-primary);
      }
      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        transform: none;
      }
    `,
    secondary: `
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      &:hover {
        opacity: 0.9;
        transform: translateY(-1px);
      }
      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        transform: none;
      }
    `,
    outline: `
      background: transparent;
      color: #667eea;
      border: 2px solid #667eea;
      &:hover {
        background: #667eea;
        color: white;
        transform: translateY(-1px);
      }
      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        transform: none;
      }
    `,
    ghost: `
      background: transparent;
      color: var(--color-primary );
      border: 1px solid var(--color-primary );
      &:hover {
        background: var(--color-primary );
        color: white;
        transform: translateY(-1px);
      }
      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        transform: none;
      }
    `,
    danger: `
      background: linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%);
      color: white;
      border: none;
      &:hover {
        opacity: 0.9;
        transform: translateY(-1px);
      }
      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        transform: none;
      }
    `,
  };

  return styles[variant];
};

const AuthButton = styled.button<AuthButtonProps>`
  width: 100%; /* make button full width of parent */
  max-width: 100%; /* don't exceed parent */
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 18px;
  cursor: pointer;
  margin-top: 1em;
  font-size: 14px;
  transition: all 0.2s ease;

  ${(props) => getButtonStyles(props.variant)}
`;

const AuthButtonText = styled.div<{ variant: ButtonVariant }>`
  font-size: 16px;
  padding: 10px 0;
  font-weight: 500;

  /* Adjust text color for outline variant when not hovered */
  ${(props) => (props.variant === "outline" ? "color: inherit;" : "")}
`;

interface AuthButtonsProps {
  text: string;
  variant?: ButtonVariant;
  type?: "button" | "submit" | "reset";
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
}

const AuthButtons: React.FC<AuthButtonsProps> = ({
  text,
  variant = "primary",
  type = "button",
  onClick,
  disabled = false,
}) => {
  return (
    <FormWrapper>
      <AuthButton
        variant={variant}
        type={type}
        onClick={onClick}
        disabled={disabled}
      >
        <AuthButtonText variant={variant}>{text}</AuthButtonText>
      </AuthButton>
    </FormWrapper>
  );
};

export default AuthButtons;

// Usage examples:
// <AuthButtons text="Sign In" variant="primary" />
// <AuthButtons text="Cancel" variant="secondary" />
// <AuthButtons text="Learn More" variant="outline" />
// <AuthButtons text="Skip" variant="ghost" />
// <AuthButtons text="Delete Account" variant="danger" />
