import React from 'react';
import styled from '@emotion/styled';
import Image from 'next/image';

import SectionOne from "@/public/doctor/section-image/SectionOne.svg";
import SectionTwo from "@/public/doctor/section-image/SectionTwo.svg";
import SectionThree from "@/public/doctor/section-image/SectionThree.svg";
import GradientFill from "@/public/doctor/section-image/section-image-small/GradientFill.svg";

// Example avatars (replace with your own images)
import Avatar1 from "@/public/doctor/section-image/section-image-small/PersonOne.svg";
import Avatar2 from "@/public/doctor/section-image/section-image-small/PersonTwo.svg";
import Avatar3 from "@/public/doctor/section-image/section-image-small/PersonThree.svg";

const GridWrapper = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 1.5em 0;
`;

const GridContainer = styled.div`
  display: grid;
  gap: 8px;
  width: 90%;
  grid-template-columns: repeat(2, 1fr);

  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
    width: 80%;
    padding: 2em 0;
  }
`;

const DoctorCard = styled.div`
  background-color: #f5f5f5;
  border-radius: 16px;
  text-align: center;
  height: 260px;
  position: relative; 
  overflow: hidden;   
`;

const TextOverlayBottom = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 1.5em;
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: flex-end; // pinned bottom
  background: linear-gradient(to top, rgba(0,0,0,0.6), transparent); // optional
`;

const TextOverlaySpread = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between; // spread top & bottom
  padding: 1.5em;
  color: white;
`;


const Title = styled.h4`
  font-size: 16px;
  font-weight: 600;
    
  text-align:left;
`;

const Quote = styled.p`
  font-size: 12px;
  line-height: 1.4;
  margin-bottom: 1em;
  text-align: justify;

`;

const RowCard = styled.div`

 @media (min-width: 1024px) {
    display: flex;
    align-items: center;
    gap: 0.5em;
  }
`;


const AvatarRow = styled.div`
  display: flex;
  align-items: center;
`;

const Avatar = styled.div`

  border-radius: 50%;
  overflow: hidden;
  width: 32px;
  height: 32px;
  margin-left: -8px;

  &:first-of-type {
    margin-left: 0;
  }
`;


const Author = styled.p`
  font-size: 16px;
  font-weight: 600;
  text-align: left;
`;

const DoctorGrid: React.FC = () => {
  return (
    <GridWrapper>
      <GridContainer>
        {/* CARD 1 */}
        <DoctorCard>
          <Image src={SectionOne} fill alt="Doctor Section One" style={{ objectFit: 'cover' }} />
          <TextOverlayBottom>We care about your and our patients</TextOverlayBottom>
        </DoctorCard>

        {/* CARD 2 */}
        <DoctorCard>
          <Image src={SectionTwo} fill alt="Doctor Section Two" style={{ objectFit: 'cover' }} />
          <TextOverlayBottom>We care about your and our patients</TextOverlayBottom>
        </DoctorCard>

        {/* CARD 3 - TESTIMONIAL DESIGN */}
        <DoctorCard>
          <Image src={GradientFill} fill alt="Gradient Background" style={{ objectFit: 'cover' }} />
         <TextOverlaySpread>
    <div>
      <Title>Read what people says</Title>
      <Quote>
        This is a very caring clinic that their physicians goes all the way!
      </Quote>
    </div>
    <RowCard>
      <AvatarRow>
        <Avatar><Image src={Avatar1} alt="Person 1" width={32} height={32} /></Avatar>
        <Avatar><Image src={Avatar2} alt="Person 2" width={32} height={32} /></Avatar>
        <Avatar><Image src={Avatar3} alt="Person 3" width={32} height={32} /></Avatar>
      </AvatarRow>
      <Author>Karla Hugons</Author>
    </RowCard>
  </TextOverlaySpread>
        </DoctorCard>

        {/* CARD 4 */}
        <DoctorCard>
          <Image src={SectionThree} fill alt="Doctor Section Three" style={{ objectFit: 'cover' }} />
          <TextOverlayBottom>Doctor Section Three</TextOverlayBottom>
        </DoctorCard>
      </GridContainer>
    </GridWrapper>
  );
};

export default DoctorGrid;
