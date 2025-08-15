"use client";
import React from "react";
import styled from "@emotion/styled";
import FAQContainer from "../faq-container";
import CallNow from "../call-now-banner";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column; /* stack children vertically */
  align-items: center;
  min-height: 100vh;
background: var(--color-white);
  margin: 0;
padding-bottom: 1em;


`;

const Container = styled.div`
  padding: 1rem;
  display: flex;
  flex-direction: column;
`;

const FAQHeader = styled.div`
  text-align: center;
  font-size: 34px;
  font-weight: 600;
  color: #f59080;
  margin-bottom: 8px;
  letter-spacing: 0.5px;

  span {
    color: black; /* Make "Questions" black */
  }
`;


const MainHeadline = styled.h2`
  font-size: var(--font-h3-size); /* Mobile */
  line-height: 1.3;
  font-weight: var(--font-h1-weight);
  text-align: center;

  @media (min-width: 768px) {
    font-size: var(--font-h2-size); ; /* Tablet */
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h1half-size); /* Desktop */
   
  }
`;

const SoftPeachSpan = styled.span`
  color: var(--color-highlight) !important;
`;

const PrimaryDarkSpan = styled.span`
  color: var(--text-primary) !important;
`;

const Description = styled.p`
  display: none;
  color: var(--text-secondary);
  line-height: 1.6;
  max-width: 90%;
  margin: 0 auto;
  text-align: center;
  padding: 0 12px;
  font-size: var(--font-h4-size);

  @media (min-width: 768px) {
   display: flex;
    font-size: var(--font-h4-size);
    max-width: 70%;
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h4-size);
    max-width: 80%;

  }
`;

const FAQSection = () => {
  return (
    <Wrapper>
      <Container>
       <MainHeadline>
          <SoftPeachSpan>Frequently Asked</SoftPeachSpan>
          <PrimaryDarkSpan> Questions</PrimaryDarkSpan>
        </MainHeadline>
      </Container>
      <FAQContainer />
      {/* <CallNow /> */}
    </Wrapper>
  );
};

export default FAQSection;
