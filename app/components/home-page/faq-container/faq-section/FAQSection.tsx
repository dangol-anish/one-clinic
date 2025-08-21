"use client";
import React from "react";
import styled from "@emotion/styled";
import FAQContainer from "../faq-container/FAQContainer";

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

const MainHeadline = styled.h2`
  font-size: var(--font-h3-size); /* Mobile */
  line-height: 1.3;
  font-weight: var(--font-h1-weight);
  text-align: center;

  @media (min-width: 768px) {
    font-size: var(--font-h2-size); /* Tablet */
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
