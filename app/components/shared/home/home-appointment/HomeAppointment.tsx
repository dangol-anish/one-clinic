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
  align-items: flex-end; /* valid */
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

/* --- Responsive Styles --- */
const ResponsiveWrapper = styled(Wrapper)`


  display: flex;

  @media (max-width: 900px) {
    min-height: 100vh;
    padding: 2rem 1rem;
    display: flex;
    box-sizing: border-box; /* ensure padding doesn’t increase width */
  }
`;

const ResponsiveContent = styled(Content)`
  padding: 2rem 1rem;
  min-width: auto;
  max-height: none;
  box-sizing: border-box; /* include padding in width */
`;

const ResponsiveContentRight = styled(ContentRight)`
  width: 60vw;

  @media (max-width: 900px) {
    width: 100%;
    padding: 0 1rem;
    box-sizing: border-box;
    align-items: center;  /* add this */
  }
`;


const ResponsiveText = styled(Text)`
  width: 60%;

  @media (max-width: 900px) {
    width: 80%;
    margin: 0 auto;
    text-align: center;
  }

  @media (max-width: 500px) {
    width: 95%;
  }
`;

const ResponsiveHeading = styled(Heading)`
  @media (max-width: 900px) {
    font-size: 24px;
  }

  @media (max-width: 500px) {
    font-size: 20px;
  }
`;

const ResponsiveDescription = styled(Description)`
  @media (max-width: 900px) {
    font-size: 16px;
  }

  @media (max-width: 500px) {
    font-size: 14px;
  }
`;

const ResponsiveMainContent = styled(MainContent)`
width: 92vw;

  @media (max-width: 900px) {
    flex-direction: column;
 

  }
`;

const ResponsiveContentLeft = styled(ContentLeft)`
  width: 35vw;
  height: 100vh;

  @media (max-width: 900px) {
    width: 100%;
    aspect-ratio: 16 / 9;
    margin-bottom: 2rem;
    height: auto; /* remove fixed height */
  }

  @media (max-width: 500px) {
    aspect-ratio: 16 / 9; /* keep aspect ratio for smaller screens */
  }
`;



const ResponsiveRightHeading = styled(RightHeading)`
  @media (max-width: 900px) {
    font-size: 28px;
  }

  @media (max-width: 500px) {
    font-size: 22px;
  }
`;

const ResponsiveRightDescription = styled(RightDescription)`
  @media (max-width: 900px) {
    font-size: 14px;
    margin-bottom: 1rem;
  }

  @media (max-width: 500px) {
    font-size: 12px;
  }
`;

const ResponsiveStepCard = styled(StepCard)`
  padding: 1rem 1.2rem;
  gap: 1rem;

  @media (max-width: 900px) {
    padding: 1rem;
  }

  @media (max-width: 500px) {
    padding: 0.75rem;
  }
`;

const ResponsiveStepNumber = styled(StepNumber)`
  font-size: 48px;

  @media (max-width: 900px) {
    font-size: 36px;
    top: 0.5rem;
    left: 0.5rem;
  }

  @media (max-width: 500px) {
    font-size: 28px;
    top: 0.25rem;
    left: 0.25rem;
  }
`;

const ResponsiveStepTitle = styled(StepTitle)`
  @media (max-width: 900px) {
    font-size: 16px;
  }

  @media (max-width: 500px) {
    font-size: 14px;
  }
`;

const ResponsiveStepDescription = styled(StepDescription)`
  @media (max-width: 900px) {
    font-size: 12px;
  }

  @media (max-width: 500px) {
    font-size: 11px;
  }
`;

const ResponsiveStepContent = styled(StepContent)`
  margin-left: 4rem;

  @media (max-width: 900px) {
    margin-left: 3rem;
  }

  @media (max-width: 500px) {
    margin-left: 2.5rem;
  }
`;

const HomeAppointment = () => {
  return (
    <ResponsiveWrapper>
      <ResponsiveContent>
        <ResponsiveText>
          <ResponsiveHeading>Built for seamless clinic management</ResponsiveHeading>
          <ResponsiveDescription>
            Designed to simplify operations elevat patient care and empower your
            clinic team - all with ease and precision.
          </ResponsiveDescription>
        </ResponsiveText>
      </ResponsiveContent>

      <ResponsiveMainContent>
        <ResponsiveContentLeft>
          <StyledImage
            src="/home/appointment.png"
            alt="mobile"
            fill
            style={{ objectFit: "cover" }}
          />
        </ResponsiveContentLeft>
        <ResponsiveContentRight>
          <StepsContainer>
            <ResponsiveStepCard isActive={true}>
              <ResponsiveStepNumber isActive={true}>01</ResponsiveStepNumber>
              <ResponsiveStepContent>
                <ResponsiveStepTitle isActive={true}>1. Select a Procedure</ResponsiveStepTitle>
                <ResponsiveStepDescription isActive={true}>
                  Choose the treatment, test, or service you're looking for.
                </ResponsiveStepDescription>
              </ResponsiveStepContent>
            </ResponsiveStepCard>

            <ResponsiveStepCard isActive={false}>
              <ResponsiveStepNumber isActive={false}>02</ResponsiveStepNumber>
              <ResponsiveStepContent>
                <ResponsiveStepTitle isActive={false}>Choose a Doctor</ResponsiveStepTitle>
                <ResponsiveStepDescription isActive={false}>
                  Pick from a list of available specialists for your selected
                  procedure.
                </ResponsiveStepDescription>
              </ResponsiveStepContent>
            </ResponsiveStepCard>

            <ResponsiveStepCard isActive={false}>
              <ResponsiveStepNumber isActive={false}>03</ResponsiveStepNumber>
              <ResponsiveStepContent>
                <ResponsiveStepTitle isActive={false}>Pick a Time Slot</ResponsiveStepTitle>
                <ResponsiveStepDescription isActive={false}>
                  Select a convenient date and time from the doctor's calendar.
                </ResponsiveStepDescription>
              </ResponsiveStepContent>
            </ResponsiveStepCard>

            <ResponsiveStepCard isActive={false}>
              <ResponsiveStepNumber isActive={false}>04</ResponsiveStepNumber>
              <ResponsiveStepContent>
                <ResponsiveStepTitle isActive={false}>Confirm & Pay</ResponsiveStepTitle>
                <ResponsiveStepDescription isActive={false}>
                  Review your appointment details and complete the booking
                  process.
                </ResponsiveStepDescription>
              </ResponsiveStepContent>
            </ResponsiveStepCard>
          </StepsContainer>
        </ResponsiveContentRight>
      </ResponsiveMainContent>
    </ResponsiveWrapper>
  );
};

export default HomeAppointment;
