"use client";
import React from "react";
import styled from "@emotion/styled";
import FAQContainer from "../../faq-container";


// ====== Original styles preserved from OurCoreValues ======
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
justify: content: center;

 

  @media (max-width: 768px) { 


  }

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

  @media (min-width: 1024px) {

  }
`;


const Description = styled.div`
  color: var(--text-secondary);
  text-align: center;
  font-size: var(--font-small-text-size);

  @media (min-width: 768px) {
    display: block;
    font-size: var(--font-small-text-size);
    color: var(--text-secondary);
    width: 100%;
    line-height: 1.6;
    text-align: left;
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
`;

const FAQSection = () => {
  return (
    <Wrapper>
      <Content>
        <TextContainer>
          <MainHeadlineSmall>
            <SoftPeachSpan>Frequently Asked</SoftPeachSpan>
            <PrimaryDarkSpan> Questions</PrimaryDarkSpan>
          </MainHeadlineSmall>
        </TextContainer>

        <FAQContainer />
        {/* <CallNow /> */}
      </Content>
    </Wrapper>
  );
};

export default FAQSection;