"use client";

import React, { useRef, useState } from "react";
import ReactDOM from "react-dom";
import {
  ModalOverlay,
  ModalContent,
  CloseButton,
  ModalInnerContent,
  CompanyLogo,
  CompanySubText,
  LoginForm,
  Label,
  PhoneInputContainer,
  CountryCodeContainer,
  FlagPlaceholder,
  PhoneNumberInput,
  LoginButton,
  PinInputContainer,
  PinInputField,
} from "./LoginModal.styles";
import { IoIosArrowDown } from "react-icons/io";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [pin, setPin] = useState<string[]>(["", "", "", ""]);
  const pinInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handlePinChange = (index: number, value: string) => {
    const newPin = [...pin];
    newPin[index] = value.slice(-1); // Only allow one character per input
    setPin(newPin);

    // Auto-focus next input
    if (value && index < 3) {
      pinInputRefs.current[index + 1]?.focus();
    }
  };

  const handlePinKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !pin[index] && index > 0) {
      pinInputRefs.current[index - 1]?.focus();
    }
  };

  return ReactDOM.createPortal(
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={onClose}>&times;</CloseButton>
        <ModalInnerContent>
          <CompanyLogo>One Clinic.</CompanyLogo>
          <CompanySubText>Please login to continue</CompanySubText>
          <LoginForm>
            <Label htmlFor="mobileNumber">Mobile Number</Label>
            <PhoneInputContainer>
              <CountryCodeContainer>
                <FlagPlaceholder>🇳🇵</FlagPlaceholder>{" "}
                <IoIosArrowDown style={{ alignSelf: "center" }} />
              </CountryCodeContainer>
              <PhoneNumberInput
                id="mobileNumber"
                type="tel"
                placeholder="Enter your mobile number"
              />
            </PhoneInputContainer>

            <Label htmlFor="accountPin">Account Pin</Label>
            <PinInputContainer>
              {pin.map((digit, index) => (
                <PinInputField
                  key={index}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handlePinChange(index, e.target.value)}
                  onKeyDown={(e) => handlePinKeyDown(index, e)}
                  ref={(el) => {
                    pinInputRefs.current[index] = el;
                  }}
                />
              ))}
            </PinInputContainer>
          </LoginForm>
        </ModalInnerContent>
        <LoginButton>Login</LoginButton>
      </ModalContent>
    </ModalOverlay>,
    document.body
  );
};

export default LoginModal;
