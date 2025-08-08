"use client";
import styled from "@emotion/styled";
import React from "react";
import Image from "next/image";

const Wrapper = styled.div`
  min-height: 90vh;
  background: var(--main-linear);

  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
`;

const Text = styled.div`
  color: white;
  width: 60%;
  height: 100%;
  z-index: 999;
  display: flex;
  flex-direction: column;
`;

const Heading = styled.h1`
  font-size: 28px;
  font-weight: 600;
  color: var(--heading);
`;

const Description = styled.p`
  font-size: 18px;
  font-weight: 400;
  color: var(--description);
`;

const Content = styled.div`
  z-index: 1;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  text-align: center;
  min-width: 80vw;
  max-height: 45vh;
`;

const MainContent = styled.p`
  height: 90vh;
  width: 100vw;
  display: flex;
  justify-content: center;
`;

const ContentLeft = styled.div`
  height: 100vh;
  width: 35vw;

  position: relative;
  overflow: hidden;
`;
const ContentRight = styled.div`
  width: 60vw;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: right;
  padding: 2rem;
`;

const RightHeading = styled.h2`
  font-size: 32px;
  font-weight: 700;
  color: #581c87;
  margin-bottom: 1rem;
  text-align: center;
`;

const RightDescription = styled.p`
  font-size: 16px;
  color: #374151;
  margin-bottom: 2rem;
  text-align: center;
  line-height: 1.6;
`;

const StepsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const StepCard = styled.div<{ isActive?: boolean }>`
  background: ${(props) =>
    props.isActive ? "#ffffff" : "rgba(255, 255, 255, 0.6)"};
  border-radius: 12px;
  padding: 1.5rem;
  position: relative;
  box-shadow: ${(props) =>
    props.isActive ? "0 4px 12px rgba(0, 0, 0, 0.1)" : "none"};
  transition: all 0.3s ease;
  display: flex;
  gap: 2rem;
`;

const StepNumber = styled.div<{ isActive?: boolean }>`
  position: absolute;
  top: 1rem;
  left: 1rem;
  font-size: 48px;
  font-weight: 700;
  color: ${(props) =>
    props.isActive ? "rgba(139, 92, 246, 0.3)" : "rgba(139, 92, 246, 0.1)"};
  line-height: 1;
`;

const StepContent = styled.div`
  margin-left: 4rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const StepTitle = styled.h3<{ isActive?: boolean }>`
  font-size: 18px;
  font-weight: 600;
  color: ${(props) => (props.isActive ? "#1f2937" : "#9ca3af")};
  margin-bottom: 0.5rem;
`;

const StepDescription = styled.p<{ isActive?: boolean }>`
  font-size: 14px;
  color: ${(props) => (props.isActive ? "#4b5563" : "#d1d5db")};
  line-height: 1.5;
`;
const StyledImage = styled(Image)`
  object-fit: cover;
`;

const HomeAppointment = () => {
  return (
    <Wrapper>
      <Content>
        <Text>
          <Heading>Built for seamless clinic management</Heading>
          <Description>
            Designed to simplify operations elevat patient care and empower your
            clinic team - all with ease and precision.
          </Description>
        </Text>
      </Content>

      <MainContent>
        <ContentLeft>
          <StyledImage
            src="/home/appointment.png"
            alt="mobile"
            fill
            style={{ objectFit: "cover" }}
          />
        </ContentLeft>
        <ContentRight>
          <StepsContainer>
            <StepCard isActive={true}>
              <StepNumber isActive={true}>01</StepNumber>
              <StepContent>
                <StepTitle isActive={true}>1. Select a Procedure</StepTitle>
                <StepDescription isActive={true}>
                  Choose the treatment, test, or service you're looking for.
                </StepDescription>
              </StepContent>
            </StepCard>

            <StepCard isActive={false}>
              <StepNumber isActive={false}>02</StepNumber>
              <StepContent>
                <StepTitle isActive={false}>Choose a Doctor</StepTitle>
                <StepDescription isActive={false}>
                  Pick from a list of available specialists for your selected
                  procedure.
                </StepDescription>
              </StepContent>
            </StepCard>

            <StepCard isActive={false}>
              <StepNumber isActive={false}>03</StepNumber>
              <StepContent>
                <StepTitle isActive={false}>Pick a Time Slot</StepTitle>
                <StepDescription isActive={false}>
                  Select a convenient date and time from the doctor's calendar.
                </StepDescription>
              </StepContent>
            </StepCard>

            <StepCard isActive={false}>
              <StepNumber isActive={false}>04</StepNumber>
              <StepContent>
                <StepTitle isActive={false}>Confirm & Pay</StepTitle>
                <StepDescription isActive={false}>
                  Review your appointment details and complete the booking
                  process.
                </StepDescription>
              </StepContent>
            </StepCard>
          </StepsContainer>
        </ContentRight>
      </MainContent>
    </Wrapper>
  );
};

export default HomeAppointment;
