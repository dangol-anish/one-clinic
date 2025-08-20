import styled from "@emotion/styled";
import React from "react";
import DoctorSpecialistCarousel from "./carousel/DoctorSpecialistCarousel";
import DoctorSpecialistColumn from "./column/DoctorSpecialistColumn";

const Wrapper = styled.div`
  max-width: 100%;

  display: flex;
  justify-content: center;
  @media (min-width: 768px) {
  }
`;

const Container = styled.div`
  max-width: 90%;

  @media (min-width: 768px) {
  }
`;

const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  @media (min-width: 768px) {
  display: flex;
  flex-direction: column;
  align-items: center;
  }
`;

const Heading = styled.div`
  font-size: 20px;
  font-weight: 600;
  text-align: center;

  @media (min-width: 768px) {
  font-size: 34px;
  }
`;

const Highlight = styled.span`
  color: var(--color-highlight);
  @media (min-width: 768px) {
  }
`;

const Description = styled.div`
  font-size: 14px;
  font-weight: 400;
  color: var(--text-secondary);
  @media (min-width: 768px) {
  font-size: 16px;
width: 60%;
text-align: center;
  }
`;

const DoctorSpecialist = () => {
  return (
    <Wrapper>
      <Container>
        <TextContainer>
          <Heading>
            <Highlight>Meet Our </Highlight>
            Expert Doctors
          </Heading>
          <Description>
            Our team of certified dermatologists and medical professionals bring
            years of experience and a patient-first approach to every
            consultation and treatment. We stay updated with the latest research
            and technology to ensure the best outcomes for you.
          </Description>
        </TextContainer>
      <DoctorSpecialistColumn/>
        <DoctorSpecialistCarousel />
      </Container>
    </Wrapper>
  );
};

export default DoctorSpecialist;
