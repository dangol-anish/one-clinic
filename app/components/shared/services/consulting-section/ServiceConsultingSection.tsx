import React from "react";
import styled from "@emotion/styled";
import Image from "next/image";

import Brain from "@/public/auth/onboard/multi-option/brain.svg";
import Cardio from "@/public/auth/onboard/multi-option/cardio.svg";
import Dental from "@/public/auth/onboard/multi-option/dental.svg";
import Derma from "@/public/auth/onboard/multi-option/derma.svg";
import Ent from "@/public/auth/onboard/multi-option/ent.svg";
import Eye from "@/public/auth/onboard/multi-option/eye.svg";
import Fertility from "@/public/auth/onboard/multi-option/feritility.svg";
import Gastro from "@/public/auth/onboard/multi-option/gastro.svg";
import Gyno from "@/public/auth/onboard/multi-option/gyno.svg";
import Homeo from "@/public/auth/onboard/multi-option/homeo.svg";
import Ortho from "@/public/auth/onboard/multi-option/ortho.svg";
import Other from "@/public/auth/onboard/multi-option/other.svg";


const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  background: white;
`;

const Content = styled.div`
  width: 90%;
  display: flex;
  flex-direction: column;
  padding: 2em 0;
  gap: 1.5em;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    gap: 1em;
  }
`;

const GridContainer = styled.div`
  
  display: grid;
  gap: 1em;

  /* Mobile: 2 columns + scroll */
  grid-template-columns: repeat(2, 1fr);
  max-height: 400px;
  overflow-y: auto;

  /* Hide scrollbar */
  -ms-overflow-style: none;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
    max-height: none;
    overflow: visible;
    width: 80%;
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const GridBox = styled.div`
  border: 1px solid var(--Stroke, #f2eff6);
  box-shadow: 0 2px 10px 0 #f2eff6;
  border-radius: 12px;
  flex: 1;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 0.5em;
  align-items: center;
  max-width: 280px;
`;

const MainHeadlineSmall = styled.div`
  font-size: var(--font-h3-size);
  text-align: center;
  font-weight: var(--font-button-weight);

  @media (min-width: 768px) {
    font-size: var(--font-h1half-size);
    line-height: 1.2;
    text-align: center;
  }
`;

const Description = styled.div`
  color: var(--text-secondary);
  text-align: center;
  font-size: var(--font-small-text-size);

  @media (min-width: 768px) {
    font-size: var(--font-h4-size);
    width: 70%;
    line-height: 1.6;
    text-align: center;
  }
`;

const SoftPeachSpan = styled.span`
  color: var(--color-highlight) !important;
`;

const PrimaryDarkSpan = styled.span`
  color: var(--text-primary);
`;

const TextContainer = styled.div`
  color: var(--text-primary);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const GridIcon = styled.div``;

const GridTitle = styled.div`
  font-size: var(--font-small-text-size);
  font-weight: var(--font-small-text-weight);
  text-align: center;

   @media (min-width: 768px) {
    font-size: 20px;
  }
`;

const GridDescription = styled.div`
  font-size: var(--font-small-text-size);
  color: var(--text-secondary);
  text-align: center;
`;

const specialitiesArray = [
  { icon: Brain, name: "Neurology" },
  { icon: Cardio, name: "Cardiology" },
  { icon: Dental, name: "Dental" },
  { icon: Derma, name: "Dermatology" },
  { icon: Ent, name: "ENT" },
  { icon: Eye, name: "Ophthalmology" },
  { icon: Fertility, name: "Fertility" },
  { icon: Gastro, name: "Gastroenterology" },
  { icon: Gyno, name: "Gynecology" },
  { icon: Homeo, name: "Homeopathy" },
  { icon: Ortho, name: "Orthopedics" },
  { icon: Other, name: "Other Specialities" },
  { icon: Gyno, name: "Gynecology" },
  { icon: Homeo, name: "Homeopathy" },
  { icon: Ortho, name: "Orthopedics" },
  { icon: Other, name: "Other Specialities" },

];

const ServiceConsultingSection = () => {
  return (
    <Wrapper>
      <Content>
        <TextContainer>
          <MainHeadlineSmall>
            <SoftPeachSpan>Our Consulting </SoftPeachSpan>
            <PrimaryDarkSpan>Specialities</PrimaryDarkSpan>
          </MainHeadlineSmall>

          <Description>
            Ask a doctor online and get quick medical advice for your health
            queries. Our medical panel consist of over 100+ doctors from 80+
            specialities.
          </Description>
        </TextContainer>

        <GridContainer>
          {specialitiesArray.map((speciality, i) => (
            <GridBox key={i}>
              <GridIcon>
                <Image src={speciality.icon} alt={speciality.name} width={24} height={24} />
              </GridIcon>
              <GridTitle>{speciality.name}</GridTitle>
            
            </GridBox>
          ))}
        </GridContainer>
      </Content>
    </Wrapper>
  );
};

export default ServiceConsultingSection;
