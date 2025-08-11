"use client";
import React from "react";
import styled from "@emotion/styled";
import FAQContainer from "../../faq-container";
// import CallNow from "../../call-now-banner";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column; /* stack children vertically */
  align-items: center;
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
  text-align: center;
  font-size: 34px;
  font-weight: 600;
  color: var(--heading);
  margin-bottom: 8px;
  letter-spacing: 0.5px;

  span {
    color: black; /* Make "Questions" black */
  }
`;

const Description = styled.p`
  font-size: 18px;
  font-weight: 400;
  color: var(--text-light);
  max-width: 600px;
  text-align:center;
  
`;

const FAQSection = () => {
  return (
    <Wrapper>
      <Container>
        <FAQHeader>
   Need Help? We’ve Got You Covered.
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
