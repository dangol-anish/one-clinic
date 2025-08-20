import styled from "@emotion/styled";
import Image from "next/image";
import React from "react";
import DoctorBannerImage from "@/public/doctor/doctor-banner/BannerImage.svg";
import ButtonSection from "../../service-detail-page/button-section/ButtonSection";
import ButtonSectionBig from "../../service-detail-page/button-section/ButtonSectionBig";
import DoctorButtonSection from "./DoctorButtonSection";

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

  display: flex;
  max-width: 80%;
  min-height: 80vh;
  justify-content: flex-start;
  align-items: center;
  }
`;

const TextContainer = styled.div`
display: flex;
flex-direction: column;
gap: 12px;
  @media (min-width: 768px) {
gap: 18px;
  width: 50%;
  height: 100%;
  padding-top: 2em;
  }
`;

const Heading = styled.div`
  font-size: 20px;
  font-weight: 600;
  text-align: center;

  @media (min-width: 768px) {
  font-size: 34px;
font-style: normal;
font-weight: 700;
  text-align: left;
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


  }
`;

const ImageContainer = styled.div`
  @media (min-width: 768px) {
  }
`;

const DoctorBanner = () => {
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
          <DoctorButtonSection/>
        </TextContainer>

        <ImageContainer>
          <Image
            src={DoctorBannerImage}
            height={500}
            width={500}
            alt="Doctor Image"
          />
        </ImageContainer>
      </Container>
    </Wrapper>
  );
};

export default DoctorBanner;
