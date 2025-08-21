"use client";

import React from "react";
import styled from "@emotion/styled";
import { motion } from "framer-motion";
import FAQContainer from "../../home-page/faq-container/faq-container/FAQContainer";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: #fff;
  margin: 0;
`;

const TextContainer = styled(motion.div)`
  color: var(--text-primary);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-bottom: 1em;
`;

const MainHeadlineSmall = styled.div`
  font-size: var(--font-h3-size);
  text-align: center;
  font-weight: var(--font-button-weight);

  @media (min-width: 768px) {
    display: block;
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
    display: block;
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

const FAQSection = () => {
  return (
    <Wrapper>
      <TextContainer
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <MainHeadlineSmall>
          <SoftPeachSpan>Our Impact in </SoftPeachSpan>
          <PrimaryDarkSpan>Real Time</PrimaryDarkSpan>
        </MainHeadlineSmall>

        <Description>
          We are a dedicated dermatology clinic committed to delivering advanced
          skin, hair, and aesthetic care in a comfortable and professional
          environment.
        </Description>
      </TextContainer>

      <FAQContainer />
    </Wrapper>
  );
};

export default FAQSection;
