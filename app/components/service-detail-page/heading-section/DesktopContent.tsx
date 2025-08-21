import React from "react";
import styled from "@emotion/styled";
import BeforeAfter from "@/public/service-detail/BeforeAfter.svg";
import HeadingSection from "./HeadingSection";
import Image from "next/image";
import Rupees from "@/public/service-detail/Rs.svg";
import WhatWeOffer from "./WhatWeOffer";
import SpecializedDoctor from "./SpecializedDoctor";
import ButtonSection from "../button-section/ButtonSection";
import ButtonSectionBig from "../button-section/ButtonSectionBig";

const Container = styled.div`
  display: flex;
  gap: 24px;
  padding: 24px;
  font-family: Arial, sans-serif;
    margin-bottom: 1em;
  width: 80%;
`;

const LeftGallery = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

`;

const Thumbnail = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;

`;

const CenterImages = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

`;

const MainImage = styled.img`
  width: 700px;
  height: 600px;

  object-fit: cover;
  border-radius: 12px;
  
`;

const BeforeLabel = styled.div`
  position: absolute;
  bottom: 320px;
  left: 12px;
 
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 32px;
`;

const AfterLabel = styled.div`
  position: absolute;
  bottom: 8px;
  left: 12px;
  
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 32px;
`;

const PostLabel = styled.div`
  position: absolute;
  bottom: 8px;
  right: 12px;
  
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 16px;
`;

const ImageWrapper = styled.div`
  position: relative;
`;

const RightPanel = styled.div`

  width: 500px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
 
`;

const MainText = styled.div`
  color: black;
  font-size: 34px;
  font-weight: 700;
  
 
`;





const ContainerBlock = styled.div`
  display: flex;
  gap: 0.2em;
 
  align-items: center;
  background: var(--primary-text);
  width: 35%;
  padding: 0 0.4em;
  clip-path: polygon(0 0, 100% 0, calc(100% - 20px) 100%, 0 100%);
  border-radius: 8px;
`;


const Text = styled.div`
  font-size: var(--font-h3-size);
  font-weight: var(--font-h3-weight);
  color: white;
`;



const Block = styled.div`
 border-radius: 16px;
border: 1px solid var(--Primary-Color, #7C61A5);
box-shadow: 0 2px 10px 0 #F2EFF6;
padding: 0 8px;
font-size: 12px;
display: flex;
justify-content: center;
align-items: center;

`;

const Blocks = styled.div`
display: flex;
gap: 8px;
`;

const Top = styled.div`
display: flex;
flex-direction:column;
gap: 1em;
`;

const ContainerInner = styled.div`
  background: linear-gradient(90deg, #FDEDDA 0%, #F5EDFC 100%);
  padding: 12px 8px;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
`;




const DesktopContent = () => {
  return (
    <Container>
      <LeftGallery>
        <Thumbnail src="/service-detail/RowOne.svg" />
        <Thumbnail  src="/service-detail/RowTwo.svg"  />
        <Thumbnail  src="/service-detail/RowThree.svg"  />
        <Thumbnail src="/service-detail/RowFour.svg"  />
      </LeftGallery>

      <CenterImages>
        <ImageWrapper>
       <MainImage src="/service-detail/BeforeAfterBig.svg" alt="Before-After" />

          <BeforeLabel>Before</BeforeLabel>
          <AfterLabel>After</AfterLabel>
          <PostLabel>2 weeks post treatment</PostLabel>

        </ImageWrapper>
     
      </CenterImages>

      <RightPanel>

        <Top>
  <MainText>Botox Treatment</MainText>

            <ContainerInner>
        <ContainerBlock>
          <Image
            src={Rupees}
            height={24}
            width={24}
            alt=''
          />
          <Text>5000</Text>
        </ContainerBlock>
        <Blocks>
  <Block>
          Procedure
        </Block>
         <Block>
          Category
        </Block>
         <Block>
          3 hrs
        </Block>
        </Blocks>
      
      </ContainerInner>
        <WhatWeOffer/>
        <SpecializedDoctor/>
        </Top>
        <ButtonSectionBig/>
      </RightPanel>
    </Container>
  );
};

export default DesktopContent;
