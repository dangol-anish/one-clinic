import React from "react";
import styled from "@emotion/styled";
import Image from "next/image";
import MissionImage from "@/public/who-we-are/mission.svg";
import VisionImage from "@/public/who-we-are/vision.svg";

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

  gap: 1em;
  }

`;

const GridContainer = styled.div`
  width: 100%;
  flex: 1; /* Fill the rest of Content height */
  display: flex;
  flex-direction: column;
  gap: 1em; /* Space between boxes */

  @media (min-width: 768px) {
    flex-direction: row;

    width: 90%;
  }
`;

const GridBox = styled.div`
  border: 1px solid var(--Stroke, #f2eff6);
  box-shadow: 0 2px 10px 0 #f2eff6;

  border-radius: 12px;
  flex: 1; /* Equal height for all boxes */
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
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
    font-size: var(--font-h4-size);
    color: var(--text-secondary);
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
  font-size: var(--font-title-size);
  font-weight: var(--font-title-weight);
`;

const GridDescription = styled.div`
  font-size: var(--font-small-text-size);
  color: var(--text-secondary);
`;

const WhoWeAre = () => {
  return (
    <Wrapper>
      <Content>
        <TextContainer>
          <MainHeadlineSmall>
            <SoftPeachSpan>Who we </SoftPeachSpan>
            <PrimaryDarkSpan>are</PrimaryDarkSpan>
          </MainHeadlineSmall>

          <Description>
            We are a dedicated dermatology clinic committed to delivering
            advanced skin, hair, and aesthetic care in a comfortable and
            professional environment.
          </Description>
        </TextContainer>
        <GridContainer>
          <GridBox>
            <GridIcon>
              <Image
                src={MissionImage}
                height={40}
                width={40}
                alt="mission-image"
              />
            </GridIcon>
            <GridTitle>Mission</GridTitle>
            <GridDescription>
              To deliver personalized, safe, and effective dermatological care
              that enhances lives — through innovation, education, and
              compassion.
            </GridDescription>
          </GridBox>
          <GridBox>
            <GridIcon>
              <Image
                src={VisionImage}
                height={40}
                width={40}
                alt="vision-image"
              />
            </GridIcon>
            <GridTitle>Vision</GridTitle>
            <GridDescription>
              To be the most trusted dermatology clinic — where technology,
              care, and expertise meet to create lasting results and meaningful
              relationships.
            </GridDescription>
          </GridBox>
        </GridContainer>
      </Content>
    </Wrapper>
  );
};

export default WhoWeAre;
