"use client";

import React, { useState } from "react";
import styled from "@emotion/styled";
import Image from "next/image";
import AuthButtons from "@/app/components/auth/auth-buttons/AuthButtons";
import MultiStepFormSteps from "../multi-step-form-fill"; // import your multi-step form component

const MultistepForm = styled.div`
  background: white;
  display: flex;
  flex-direction: column;
  color: var(--text);
  padding: 24px 16px;
  border-radius: 20px;

  min-height: 90vh;
  max-height: 100vh;

  @media (min-width: 640px) {
    /* Desktop/tablet styles remain as before */
    min-height: 90vh;
    max-width: 60vw;
    min-width: 60vw;
    position: static;
    transform: none;
  }

  /* Mobile bottom sheet styles */
  @media (max-width: 639px) {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    border-radius: 20px 20px 0 0;
    height: auto;
    min-height: 90vh; /* Adjust as needed */
    max-height: 90vh;
    box-shadow: 0 -2px 12px rgba(0, 0, 0, 0.15);
    animation: slideUp 0.3s ease-out;
  }

  @keyframes slideUp {
    from {
      transform: translateY(100%);
    }
    to {
      transform: translateY(0);
    }
  }
`;

const HeadingText = styled.div`
  display: flex;
  flex-direction: column;
  font-weight: 600;
  flex-shrink: 0;
`;

const TitleText = styled.div`
  font-size: 36px;
  font-weight: 600;
`;

const TitleTextHighlight = styled.div`
  display: inline;
  color: var(--highlight);
`;

const WelcomeText = styled.div`
  font-size: 20px;
`;

const CongratulatoryMessage = styled.div`
  font-size: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex-grow: 1;
  gap: 32px;
`;

const CongratulatoryHeadingText = styled.div`
  font-size: 20px;
  font-weight: 600;
`;

const CongratulatoryHeadingMessage = styled.div`
  font-size: 14px; /* mobile default */
  text-align: center;
  line-height: 1.5;
  color: var(--text-secondary);

  /* Tablet */
  @media (min-width: 768px) {
    font-size: 16px;
  }

  /* Desktop */
  @media (min-width: 1024px) {
    font-size: 18px;
  }
`;

const CongratulatoryMessageTextContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  text-align: center;
`;

const CongratulatoryMessageInnerContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  width: 90%;

  @media (min-width: 640px) {
    gap: 24px;
    width: 70%;
  }

  @media (min-width: 768px) {
    gap: 32px;
    width: 70%;
  }
`;

const MultiStepForm: React.FC = () => {
  // State to track whether to show congrats or form
  const [showForm, setShowForm] = useState(false);

  return (
    <MultistepForm>
      {!showForm ? (
        <>
          <HeadingText>
            <TitleText>
              <TitleTextHighlight>One</TitleTextHighlight> Clinic!
            </TitleText>
            <WelcomeText>Welcome Inflancer!</WelcomeText>
          </HeadingText>

          <CongratulatoryMessage>
            <CongratulatoryMessageInnerContainer>
              <CongratulatoryMessageTextContainer>
                <Image
                  src="/auth/onboard/congratulations.svg"
                  alt="Congratulations"
                  width={100}
                  height={100}
                />
                <CongratulatoryHeadingText>
                  Congratulations
                </CongratulatoryHeadingText>
                <CongratulatoryHeadingMessage>
                  Your account has been successfully created
                </CongratulatoryHeadingMessage>
              </CongratulatoryMessageTextContainer>

              <AuthButtons
                text="Set up Clinic"
                onClick={() => setShowForm(true)}
              />
            </CongratulatoryMessageInnerContainer>
          </CongratulatoryMessage>
        </>
      ) : (
        <MultiStepFormSteps />
      )}
    </MultistepForm>
  );
};

export default MultiStepForm;
