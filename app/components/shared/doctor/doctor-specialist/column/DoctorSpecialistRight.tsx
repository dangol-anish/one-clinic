import styled from "@emotion/styled";
import React from "react";
import CarouselOne from "@/public/doctor/specialist-section/CarouselOne.svg";
import CarouselTwo from "@/public/doctor/specialist-section/CarouselTwo.svg";
import CarouselThree from "@/public/doctor/specialist-section/CarouselThree.svg";
import CarouselFour from "@/public/doctor/specialist-section/CarouselFour.svg";
import CarouselFive from "@/public/doctor/specialist-section/CarouselFive.svg";

import PrizeIcon from "@/public/doctor/specialist-section/specialist-icon/Prize.svg";
import PeopleIcon from "@/public/doctor/specialist-section/specialist-icon/People.svg";
import RupeeIcon from "@/public/doctor/specialist-section/specialist-icon/Rupee.svg";
import AvailableIcon from "@/public/doctor/specialist-section/specialist-icon/Available.svg";

import Image from "next/image";

const Wrapper = styled.div`
 background: white;
  padding: 16px;
  border: 1px solid var(--stroke);
  border-radius: 40px;
width: 90%;
  display: flex;
  gap: 24px;
`;

const RowCard = styled.div`
  display: flex;
  align-items: center;
gap: 1em;

width: 100%;
`;

const DoctorName = styled.h3`
  font-size: 20px;
  font-weight: 600;
`;

const Specialty = styled.p`
  font-sie: 12px;
  color: #c20ebf;
  padding: 4px 8px;
  background: #fcddfc;
  border-radius: 12px;
`;
const Button = styled.p`
  background: var(--color-primary);
  width: 100%;
  padding: 10px 16px;
  border-radius: 16px;
  color: white;
  font-weight: 600;
  text-align: center;
`;


const doctor = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    specialty: "Cardiologist",
    designation: "Cardiologist",
    image: CarouselOne,
    experience: "15 years",
    description:
      "Dr. Anita Sharma is a board-certified dermatologist with over 10 years of experience specializing in hair restoration and cosmetic dermatology. She is passionate about using the latest techniques to help patients achieve healthy, radiant skin. Known for her compassionate care, Dr. Sharma focuses on personalized treatment plans tailored to each patient’s needs.",
    rating: 4.9,
  },
  {
    id: 2,
    name: "Dr. Michael Chen",
    specialty: "Neurologist",
    designation: "Cardiologist",
    image: CarouselTwo,
    experience: "12 years",
    description:
      "Dr. Anita Sharma is a board-certified dermatologist with over 10 years of experience specializing in hair restoration and cosmetic dermatology...",
    rating: 4.8,
  },
  {
    id: 3,
    name: "Dr. Emily Rodriguez",
    specialty: "Dermatologist",
    designation: "Cardiologist",
    image: CarouselThree,
    experience: "10 years",
    description:
      "Dr. Anita Sharma is a board-certified dermatologist with over 10 years of experience specializing in hair restoration and cosmetic dermatology...",
    rating: 4.9,
  },
  {
    id: 4,
    name: "Dr. David Kim",
    specialty: "Orthopedic Surgeon",
    designation: "Cardiologist",
    image: CarouselFour,
    experience: "18 years",
    description:
      "Dr. Anita Sharma is a board-certified dermatologist with over 10 years of experience specializing in hair restoration and cosmetic dermatology...",
    rating: 4.7,
  },
  {
    id: 5,
    name: "Dr. Lisa Thompson",
    specialty: "Pediatrician",
    designation: "Cardiologist",
    image: CarouselFive,
    description:
      "Dr. Anita Sharma is a board-certified dermatologist with over 10 years of experience specializing in hair restoration and cosmetic dermatology...",
    experience: "8 years",
    rating: 4.9,
  },
];

const ImageContainer = styled.div`
display: flex;
flex-direction: column;
gap: 16px;
`;

const TextContainer = styled.div`
width:100%;`;
const DetailsArea = styled.p`
  width: 100%;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  gap: 0.4em;
`;

const Designation = styled.p`
  color: var(--highlight);
  
  font-size: 16px;
`;

const CardSection = styled.div`
  display: flex;
  gap: 0.1em;
  justify-content: center;
  align-items: center;
`;

const Text = styled.div`
  color: var(--text-secondary);
  font-weight: 600;
`;


const Description = styled.div`
  text-align: justify;
  color: var(--text-secondary);
`;

const TextSpeciality = styled.div`
  font-size: 20px;
  font-weight: 400;
`;

const Badge = styled.div`
  border: 1px solid var(--primary-color);
  padding: 2px 8px;
  font-size: 14px;
  color: var(--primary-color);
  border-radius: 8px;
`;


const AvailableText = styled.div`
  color: #1319c4;

  /* Body Text */
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 22.4px */
  display: flex;
`;





const DoctorSpecialistRight = () => {
  return (
    <Wrapper>
     
       <TextContainer>
           <DetailsArea>
                <RowCard>
                  <DoctorName>{doctor[0].name}</DoctorName>
                  <Specialty>{doctor[0].specialty}</Specialty>
                </RowCard>
                <RowCard>
                  <Designation>{doctor[0].designation}</Designation>
                </RowCard>
                <RowCard>
                  <CardSection>
                    <Image src={PrizeIcon} height={24} width={24} alt="" />
                    <Text>10 yrs</Text>
                  </CardSection>
                  <CardSection>
                    <Image src={PeopleIcon} height={24} width={24} alt="" />

                    <Text>300+ Served</Text>
                  </CardSection>
                  <CardSection>
                    <Image src={RupeeIcon} height={24} width={24} alt="" />
                    <Text>500/hr</Text>
                  </CardSection>
                </RowCard>

                <RowCard>
                  <Description>{doctor[0].description}</Description>
                </RowCard>

                <RowCard>
                  <TextSpeciality>Speciality</TextSpeciality>
                </RowCard>

                <RowCard>
                  <Badge>Hair Restoration</Badge>
                  <Badge>Cosmetic Dermatology</Badge>
                </RowCard>

                <RowCard>
                  <AvailableText>
                    <Image
                      src={AvailableIcon}
                      alt="Available"
                      height="24"
                      width="24"
                      style={{ objectFit: "cover", borderRadius: "20px" }}
                    />
                    Available
                  </AvailableText>
                </RowCard>

             
              </DetailsArea>
        </TextContainer>
         <ImageContainer>
        <Image src={CarouselOne} height={300} width={300} alt="Doctor Image" />
       <Button>Make Appointment</Button>
      </ImageContainer>
    </Wrapper>
  );
};

export default DoctorSpecialistRight;
