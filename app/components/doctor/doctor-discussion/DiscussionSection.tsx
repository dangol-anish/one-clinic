import styled from '@emotion/styled';
import Image from 'next/image';
import React from 'react'


import Discussion from "@/public/doctor/discussion/Discussion.svg";



const Wrapper = styled.div`
  max-width: 100%;
  display: flex;
  justify-content: center;
  position: relative;   /* needed for fill */
  width: 100%;
  height: 400px;        /* set a height for the image */
  
`;


const ImageWrapper = styled.div`


  display: flex;
  justify-content: center;
  position: relative;   /* needed for fill */
 width: 100%;
  height: 400px;        /* set a height for the image */

   @media (min-width: 768px) {

 width: 70%;
  }
`;

const Container = styled.div`


max-width: 90%;
display: flex;
flex-direction: column;



    @media (min-width: 768px) {
     display: flex;
     flex-direction: row;
     max-width: 80%;

  }
`;





const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  @media (min-width: 768px) {
  display: flex;
  flex-direction: column;

width: 50%;

  justify-content: center;
  }
`;

const Heading = styled.div`
  font-size: 20px;
  font-weight: 600;
  text-align: center;

  @media (min-width: 768px) {
  font-size: 34px;
  text-align:start;
  }
`;

const Highlight = styled.span`
  color: var(--color-highlight);
  @media (min-width: 768px) {
  }
`;

const Description = styled.div`
  font-size: 14px;
  font-weight: 400;
  color: var(--text-secondary);
  @media (min-width: 768px) {
  font-size: 16px;
width: 90%;
text-align: justify;
  }
`;

const DiscussionSection = () => {
  return (
    <Wrapper>
        <Container>
 <ImageWrapper>
     <Image
        src={Discussion}
        height={500}
        width={500}
        alt='Discussion Image'/>
        </ImageWrapper>
   

       <TextContainer>
          <Heading>
            <Highlight>Comfortable Discussions </Highlight>
            with <br /> Your Doctor
          </Heading>
          <Description>
            Our team of certified dermatologists and medical professionals bring
            years of experience and a patient-first approach to every
            consultation and treatment. We stay updated with the latest research
            and technology to ensure the best outcomes for you.
          </Description>
        </TextContainer>
        </Container>
       
    </Wrapper>
  )
}

export default DiscussionSection