// components/OtpInput.tsx
import React, { useState, useRef, useEffect } from "react";
import styled from "@emotion/styled";

type OtpInputProps = {
  length?: number;
  onChangeOtp?: (otp: string) => void;
};

const Input = styled.input`
  width: 40px;
  height: 40px;
  margin: 0 5px;
  font-size: 24px;
  text-align: center;
  border: 1px solid #a78bfa;
  border-radius: 5px;
  margin-top: 20px;

  color: black;

  &:focus {
    border-color: #a78bfa;
    outline: none;
    box-shadow: 0 0 5px #a78bfa;
  }
`;

const OtpInput: React.FC<OtpInputProps> = ({ length = 6, onChangeOtp }) => {
  const [otpValues, setOtpValues] = useState<string[]>(Array(length).fill(""));
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    idx: number
  ) => {
    const val = e.target.value;
    if (!/^\d?$/.test(val)) return;

    const newOtpValues = [...otpValues];
    newOtpValues[idx] = val;
    setOtpValues(newOtpValues);

    if (val && idx < length - 1) {
      inputsRef.current[idx + 1]?.focus();
    }

    if (onChangeOtp) {
      onChangeOtp(newOtpValues.join(""));
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    idx: number
  ) => {
    if (e.key === "Backspace" && !otpValues[idx] && idx > 0) {
      inputsRef.current[idx - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasteData = e.clipboardData.getData("Text").replace(/\D/g, "");
    if (pasteData.length !== length) return;

    const newOtpValues = pasteData.split("").slice(0, length);
    setOtpValues(newOtpValues);

    newOtpValues.forEach((val, idx) => {
      if (inputsRef.current[idx]) {
        inputsRef.current[idx]!.value = val;
      }
    });

    inputsRef.current[length - 1]?.focus();

    if (onChangeOtp) {
      onChangeOtp(newOtpValues.join(""));
    }
  };

  return (
    <div>
      {Array.from({ length }, (_, idx) => (
        <Input
          key={idx}
          type="text"
          maxLength={1}
          value={otpValues[idx]}
          onChange={(e) => handleChange(e, idx)}
          onKeyDown={(e) => handleKeyDown(e, idx)}
          onPaste={handlePaste}
          ref={(el) => {
            inputsRef.current[idx] = el;
          }}
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete="one-time-code"
        />
      ))}
    </div>
  );
};

export default OtpInput;
