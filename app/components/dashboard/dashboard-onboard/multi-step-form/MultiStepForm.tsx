"use client";

import React, { useState } from "react";
import styled from "@emotion/styled";
import Image from "next/image";
import AuthButtons from "@/app/components/auth/auth-buttons/AuthButtons";
import MultiStepFormSteps from "../multi-step-form-fill";

// Full-screen semi-transparent black overlay
const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5); /* semi-transparent black */
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999; /* above everything */
`;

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
    min-height: 90vh;
    max-width: 60vw;
    min-width: 60vw;
    position: static;
    transform: none;
  }

  @media (max-width: 639px) {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    border-radius: 20px 20px 0 0;
    height: auto;
    min-height: 90vh;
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
  font-size: 14px;
  text-align: center;
  line-height: 1.5;
  color: var(--text-secondary);

  @media (min-width: 768px) {
    font-size: 16px;
  }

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

interface MultiStepFormProps {
  onClose?: () => void; // Add optional onClose prop
}

const MultiStepForm: React.FC<MultiStepFormProps> = ({ onClose }) => {
  const [showForm, setShowForm] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const closeModal = () => {
    if (onClose) {
      onClose(); // Call parent's close function if provided
    } else {
      // Fallback behavior - you might want to hide the component differently
      setShowForm(false);
      setIsCompleted(false);
    }
  };

  const handleFormComplete = () => {
    setIsCompleted(true);
    setShowForm(false); // This will show the final congratulatory message
  };

  return (
    <Overlay>
      <MultistepForm>
        {!showForm && !isCompleted ? (
          // Initial welcome screen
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
        ) : !showForm && isCompleted ? (
          // Final completion screen (step 7 from the original form)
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
                    All Set Up
                  </CongratulatoryHeadingText>
                  <CongratulatoryHeadingMessage>
                    Your profile is successfully set up — start managing your
                    clinic with ease and confidence.
                  </CongratulatoryHeadingMessage>
                </CongratulatoryMessageTextContainer>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    width: "100%",
                    gap: "1em",
                  }}
                >
                  <AuthButtons text="Visit Website" />
                  <AuthButtons
                    text="Go to Dashboard"
                    onClick={closeModal} // This now properly closes the entire modal
                  />
                </div>
              </CongratulatoryMessageInnerContainer>
            </CongratulatoryMessage>
          </>
        ) : (
          // Form steps (steps 1-6)
          <MultiStepFormSteps
            closeModal={closeModal}
            onComplete={handleFormComplete} // Pass completion handler
          />
        )}
      </MultistepForm>
    </Overlay>
  );
};

export default MultiStepForm;
