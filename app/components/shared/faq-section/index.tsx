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

const FAQSection = () => {
  return (
    <Wrapper>
      <Container>
        <FAQHeader>
          Frequently Asked
          <span> Questions</span>
        </FAQHeader>
      </Container>
      <FAQContainer />
      <CallNow />
    </Wrapper>
  );
};

export default FAQSection;
