"use client";
import React from "react";
import styled from "@emotion/styled";
import FAQContainer from "../../home-page/faq-container/faq-container/FAQContainer";
// import CallNow from "../../call-now-banner";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column; /* stack children vertically */

  minheight: 100vh;
  background-color: #fff;
  margin: 0;
`;

const Container = styled.div`
  background-color: #fff;
  padding: 2rem;
  display: flex;
  flex-direction: column;
`;

const FAQHeader = styled.div`
  font-size: var(--font-h2-size); /* Mobile */
  line-height: 1.3;
  font-weight: var(--font-h1-weight);
  color: var(--heading);
  padding-bottom: 0.5em;
  color: black;
  text-align: center;
  @media (min-width: 768px) {
    font-size: var(--font-h2-size); /* Tablet */
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h1half-size); /* Desktop */
  }
`;

const Description = styled.p`
  font-size: 20px;
  font-weight: 400;
  color: var(--text-secondary);
  text-align: center;
  git @media (max-width: 768px) {
    font-size: 16px;
    text-align: center;
  }
`;

const Highlight = styled.div`
  color: var(--highlight);
  display: inline;
`;

const FAQSection = () => {
  return (
    <Wrapper>
      <Container>
        <FAQHeader>
          <Highlight>Need Help? </Highlight>
          We’ve Got You Covered.
        </FAQHeader>
        <Description>
          No hidden fees. Just scalable pricing designed for gamers,
          communities, and competitive organizers.
        </Description>
      </Container>
      <FAQContainer />
    </Wrapper>
  );
};

export default FAQSection;
