"use client";

import React from "react";
import styled from "@emotion/styled";
import ContactCTAButtons from "../cta-buttons/ContactCTAButtons";
import { motion } from "framer-motion";
import { FaClock, FaEnvelope, FaMapMarkerAlt, FaPhone } from "react-icons/fa";

const SectionContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1em;

  justify-content: center;


@media (max-width: 768px) {
  width: 90%;
  align-items: center; /* horizontal centering */
  justify-content: center; /* vertical centering */
  min-height: 35vh; /* or 100vh if you want full screen */
  font-size: var(--font-body-size);
  text-align: center;

}

`;

const SuperTitle = styled.div`
  width: 100%;
  font-size: var(--font-title-size);
  font-weight: var(--font-title-weight);
  color: var(--color-highlight);
  text-align: left;

  @media (max-width: 768px) {
  margin-top:1em;
    text-align: center;
    font-size: var(--font-small-title-size);
  }
`;

const MainHeadline = styled(motion.h1)`
  font-size: var(--font-h2-size);
  text-align: center;
  font-weight: var(--font-button-weight);

  @media (min-width: 768px) {
    display: block;
    font-size: var(--font-h1-size);

    font-weight: var(--font-h1-weight);
    text-align: left;
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h1-size); /* Keep your original large style */
  }
`;

const Description = styled(motion.p)`
  font-size: var(--font-title-size);
  color: var(--text-secondary);
  text-align: center;
  font-size: var(--font-small-text-size);

  @media (min-width: 768px) {
    display: block;
    font-size: var(--font-h3-size);
    color: var(--text-secondary);
    width: 100%;
    line-height: 1.6;
    text-align: left;
  }
`;

const headlineVariants = {
  hidden: {
    opacity: 0,
    y: 50,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
};

const descriptionVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const ContactInfo = styled.div`
display: none;
flex-direction: column;
gap: 1em;
color: var(--primary-color);

@media (min-width: 768px) {
    display: flex;
    font-size: 16px;
    color: var(--color-primary);
    width: 100%;
    line-height: 1.6;
    text-align: left;
 
  }
`;
const ContactItem = styled.div`
display: flex;
align-items: center;
gap: 0.5em;
`;
const InfoText = styled.div`
display: flex;

gap: 4px;`;
const InfoTextBold = styled.div`
font-weight: 600;
`;



export default function ContactHeroSection() {
  return (
    <SectionContainer>
      <SuperTitle>#1 Trusted Dermatology Care in [Your City]</SuperTitle>
      <MainHeadline variants={headlineVariants}>
        We’re Here to Help
      </MainHeadline>

      <Description variants={descriptionVariants}>
        Reach out to us for appointments, questions, or assistance.
      </Description>

        <ContactInfo>
                    <ContactItem>
                      <FaEnvelope />
                      <InfoText><InfoTextBold>Mail us:  </InfoTextBold> oneclinic@gmail.com</InfoText>
                    </ContactItem>
                    <ContactItem>
                      <FaPhone />
                      <InfoText><InfoTextBold>Call on:</InfoTextBold> 01-5910034</InfoText>
                    </ContactItem>
                    <ContactItem>
                      <FaMapMarkerAlt />
                      <InfoText>
                          <InfoTextBold>Reach Us:</InfoTextBold>
                         Ghattekulo, Anamnagar, Nepal</InfoText>
                    </ContactItem>
                        <ContactItem>
                      <FaClock />
                      <InfoText>
                          <InfoTextBold> Mon - Fri:</InfoTextBold>
                          8:00am - 7:00pm</InfoText>
                    </ContactItem>
                  </ContactInfo>
      <ContactCTAButtons />
    </SectionContainer>
  );
}
