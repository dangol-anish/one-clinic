import React from "react";
import styled from "@emotion/styled";
import Image from "next/image";
import RightTopArrow from "@/public/impact-section/right-top-arrow.svg";
import GridSmallOne from "@/public/impact-section/grid-small-one.svg";
import GridSmallTwo from "@/public/impact-section/grid-small-two.svg";
import GridSmallThree from "@/public/impact-section/grid-small-three.svg";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  width: 100%;
  background: white;
`;

const Content = styled.div`
  background: white;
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

  display: flex;
  flex-direction: column;
  gap: 1em; /* Space between boxes */
 
`;

const GridContainerSmall = styled.div`
  width: 100%;
  
  display: flex;
  flex-direction: row;
  gap: 0.5em; /* Space between boxes */
`;

const GridBoxSmall = styled.div`
  flex: 1; /* Equal width for all boxes */
  min-width: 0; /* Prevents overflow when text is long */

  border: 1px solid var(--Stroke, #f2eff6);
  box-shadow: 0 2px 10px 0 #f2eff6;
  background: var(--color-white);
  color: var(--color-white);

  border-radius: 12px;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const GridBox = styled.div`
  border: 1px solid var(--Stroke, #f2eff6);
  box-shadow: 0 2px 10px 0 #f2eff6;
  background: var(--color-highlight);
  color: var(--color-white);

  border-radius: 12px;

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
  color: var(--text-primary);''  
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const GridFlex = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const GridIcon = styled.div``;

const GridTitle = styled.div`
  font-size: var(--font-title-size);
  font-weight: var(--font-title-weight);
`;

const GridTitleSmall = styled.div`
  font-size: var(--font-title-size);
  font-weight: var(--font-title-weight);
  color: var(--text-secondary);
`;

const GridNumber = styled.div`
  font-size: var(--font-h4-size);
  font-weight: var(--font-title-weight);
`;

const GridNumberSmall = styled.div`
  font-size: var(--font-h4-size);
  font-weight: var(--font-h1-weight);
  color: black;
`;

const GridDescription = styled.div`
  font-size: var(--font-small-text-size);
  color: var(--color-white);
`;

const ImpactSection = () => {
  return (
    <Wrapper>
      <Content>
        <TextContainer>
          <MainHeadlineSmall>"Our Impact Grows Every Second"</MainHeadlineSmall>
        </TextContainer>
        <GridContainer>
          <GridBox>
            <GridFlex>
              <GridNumber>98%</GridNumber>
              <GridIcon>
                <Image
                  src={RightTopArrow}
                  height={40}
                  width={40}
                  alt="mission-image"
                />
              </GridIcon>
            </GridFlex>
            <GridTitle>Patient Satisfaction Rate</GridTitle>
            <GridDescription>
              Highest success rate for Germany, France & Netherlands in Nepal
            </GridDescription>
          </GridBox>
        </GridContainer>

        <GridContainerSmall>
          <GridBoxSmall>
             <GridIcon>
                <Image
                  src={GridSmallOne}
                  height={40}
                  width={40}
                  alt="mission-image"
                />
                </GridIcon>
                <GridNumberSmall>5000+</GridNumberSmall>
                <GridTitleSmall>Patient <br/> Treated</GridTitleSmall>
          </GridBoxSmall>
          <GridBoxSmall>
              <GridIcon>
                <Image
                  src={GridSmallTwo}
                  height={40}
                  width={40}
                  alt="mission-image"
                />
                </GridIcon>
                <GridNumberSmall>2500+</GridNumberSmall>
                <GridTitleSmall>Successful <br/> Procedure</GridTitleSmall>
          </GridBoxSmall>
          <GridBoxSmall>
              <GridIcon>
                <Image
                  src={GridSmallThree}
                  height={40}
                  width={40}
                  alt="mission-image"
                />
                </GridIcon>
                <GridNumberSmall>23+</GridNumberSmall>
                <GridTitleSmall>Experienced <br/> Specialist</GridTitleSmall>
          </GridBoxSmall>
        </GridContainerSmall>
      </Content>
    </Wrapper>
  );
};

export default ImpactSection;
