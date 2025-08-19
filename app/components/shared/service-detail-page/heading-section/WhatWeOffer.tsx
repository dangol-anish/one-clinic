import React from 'react'
import styled from "@emotion/styled";

const Layout = styled.div`

  padding: 0 1em;
  display: flex;
  flex-direction: column;
  gap: 16px;

  @media (min-width: 768px) {
  }
`;

const Content = styled.div`
  border: 1px solid var(--foundation-violet);
  border-radius: 16px;
  padding: 10px;
  @media (min-width: 768px) {
  }
`;


const MainHeadlineSmall = styled.div`
  font-size: var(--font-h3-size);
  text-align: left;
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

const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;

  @media (max-width: 640px) {
    gap: 12px;
    
  }
`;

const FeatureItem = styled.li`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 16px;
  color: var(--text-primary);
  line-height: 1.5;
  font-weight: var(--font-body-weight);

  @media (max-width: 640px) {
    font-size: 15px;
    gap: 10px;
  }

  @media (max-width: 480px) {
    font-size: 14px;
    font-weight: var(--font-body-weight);
  }
`;

const CheckIcon = styled.div`
  width: 20px;
  height: 20px;
  background: var(--color-highlight);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  @media (max-width: 640px) {
    width: 18px;
    height: 18px;
  }
`;



const features = [
  "Board-certified dermatologists",
  "Advanced technology & treatments",
  "Personalized care plans",
  "Comfortable, hygienic environment",
  "Board-certified dermatologists",
];


const WhatWeOffer = () => {


  
  return (
    <Layout>
         <MainHeadlineSmall>
            What we offer?
          </MainHeadlineSmall>

          <Content>

        <FeatureList>
          {features.map((feature, index) => (
            <FeatureItem key={index}>
              <CheckIcon>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M10 3L4.5 8.5L2 6"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </CheckIcon>
              {feature}
            </FeatureItem>
          ))}
        </FeatureList>

          </Content>
    </Layout>
  )
}

export default WhatWeOffer