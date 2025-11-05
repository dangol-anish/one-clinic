"use client";

import React, { useEffect, useRef, useState } from "react";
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
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { patientLogin } from "@/app/store/slices/patientAuthSlice";
import { AppDispatch } from "@/app/store/store";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRegisterRequired: (data: {
    mobileNumber: string;
    accountPin: string;
  }) => void;
}

const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onRegisterRequired,
}) => {
  const [mobileNumber, setMobileNumber] = useState<string>("");
  const [pin, setPin] = useState<string[]>(["", "", "", ""]);
  const pinInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (!isOpen) {
      setMobileNumber("");
      setPin(["", "", "", ""]);
    }
  }, [isOpen]);
  const dispatch = useDispatch<AppDispatch>();

  if (!isOpen) return null;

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

  const handleSubmit = async () => {
    const fullPin = pin.join("");
    const loginData = {
      mobileNumber: mobileNumber,
      accountPin: fullPin,
    };

    console.log(
      "Attempting patient login with:",
      JSON.stringify(loginData, null, 2)
    );

    try {
      await dispatch(patientLogin(loginData)).unwrap();
      toast.success("Login successful!");
      onClose();
    } catch (err: any) {
      if (err && err.flag === "No User") {
        toast.info("User does not exist. Please add a new patient.");
        onRegisterRequired(loginData);
      } else {
        toast.error(
          err.message || "Login failed. Please check your credentials."
        );
      }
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
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="Enter your mobile number"
                value={mobileNumber}
                onChange={(e) => {
                  const value = e.target.value;
                  const numericValue = value.replace(/[^0-9]/g, ""); // Allow only numbers
                  setMobileNumber(numericValue.slice(0, 10)); // Limit to 10 digits
                }}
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
        <LoginButton onClick={handleSubmit}>Login</LoginButton>
      </ModalContent>
    </ModalOverlay>,
    document.body
  );
};

export default LoginModal;
