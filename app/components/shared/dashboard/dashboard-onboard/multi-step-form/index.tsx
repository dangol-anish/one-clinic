"use client";

import React, { useState } from "react";
import styled from "@emotion/styled";
import Image from "next/image";
import AuthButtons from "../../../auth/auth-buttons";
import MultiStepFormSteps from "../multi-step-form-fill"; // import your multi-step form component

const MultistepForm = styled.div`
  background: var(--background-color);
  color: var(--text);
  padding: 24px 16px;
  min-height: 70vh;
  min-width: 90vw;
  border-radius: 20px;
  display: flex;
  flex-direction: column;

  @media (min-width: 640px) {
    min-height: 70vh;
    min-width: 50vw;
    padding: 48px 28px;
    max-width: 95%;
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
  font-size: 16px;
  color: #7f8c8d;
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

const IndexPage: React.FC = () => {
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
        <>
          <TitleText>
            <TitleTextHighlight>One</TitleTextHighlight> Clinic.
          </TitleText>
          <MultiStepFormSteps />
        </>
      )}
    </MultistepForm>
  );
};

export default IndexPage;
