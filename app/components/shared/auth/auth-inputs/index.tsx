"use client";
import React, {
  useState,
  ChangeEvent,
  InputHTMLAttributes,
  ReactNode,
} from "react";
import styled from "@emotion/styled";

const InputWrapper = styled.div`
  position: relative;
max-width: 560px;
`;

interface StyledInputProps {
  hasLeftIcon: boolean;
  hasRightIcon: boolean;
}


const FormWrapper = styled.div`
  width: 100%;
  max-width: 560px;  /* max width shared by both input & button */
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

const StyledInput = styled.input<StyledInputProps>`
  width: 100%;       /* make input full width of parent */
  max-width: 100%;   /* don’t exceed parent */
  padding: 12px;
  padding-left: ${({ hasLeftIcon }) => (hasLeftIcon ? "40px" : "12px")};
  padding-right: ${({ hasRightIcon }) => (hasRightIcon ? "40px" : "12px")};
  font-size: 14px;
  border: 1.25px solid var(--border-color);
  border-radius: 8px;
  outline: none;
  box-sizing: border-box;
  color: var(--text);

  &:focus {
    border-color: var(--primary-color, #6200ee);
  }
`;


interface IconWrapperProps {
  position: "left" | "right";
  asButton?: boolean;
}

const IconWrapper = styled.div<IconWrapperProps>`
  position: absolute;
  top: 50%;
  ${({ position }) => (position === "left" ? "left: 12px;" : "right: 12px;")}
  transform: translateY(-50%);
  pointer-events: none;
`;

const IconButton = styled.button<Pick<IconWrapperProps, "position">>`
  position: absolute;
  top: 50%;
  ${({ position }) => (position === "right" ? "right: 12px;" : "left: 12px;")}
  transform: translateY(-50%);
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  color: var(--text);
`;

interface PasswordIconSet {
  show: ReactNode;
  hide: ReactNode;
}

interface AuthInputProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    "type" | "onChange" | "value"
  > {
  leftIcon?: ReactNode;
  isPassword?: boolean;
  passwordIcon?: PasswordIconSet;
  value?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
}

const AuthInput: React.FC<AuthInputProps> = ({
  leftIcon = null,
  isPassword = false,
  passwordIcon = { show: null, hide: null },
  value,
  onChange,
  placeholder = "",
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => setShowPassword((prev) => !prev);

  return (

     <FormWrapper>
    <InputWrapper>
      {leftIcon && <IconWrapper position="left">{leftIcon}</IconWrapper>}

      <StyledInput
        type={isPassword && !showPassword ? "password" : "text"}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        hasLeftIcon={!!leftIcon}
        hasRightIcon={isPassword}
        {...props}
      />

      {isPassword && (
        <IconButton
          type="button"
          aria-label={showPassword ? "Hide password" : "Show password"}
          onClick={togglePassword}
          position="right"
        >
          {showPassword ? passwordIcon.hide : passwordIcon.show}
        </IconButton>
      )}
    </InputWrapper>
    </FormWrapper>
  );
};

export default AuthInput;
