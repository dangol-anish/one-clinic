"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import styled from "@emotion/styled";
import Image from "next/image";

import CarouselOne from "@/public/doctor/specialist-section/CarouselOne.svg";
import CarouselTwo from "@/public/doctor/specialist-section/CarouselTwo.svg";
import CarouselThree from "@/public/doctor/specialist-section/CarouselThree.svg";
import CarouselFour from "@/public/doctor/specialist-section/CarouselFour.svg";
import CarouselFive from "@/public/doctor/specialist-section/CarouselFive.svg";

import PrizeIcon from "@/public/doctor/specialist-section/specialist-icon/Prize.svg";
import PeopleIcon from "@/public/doctor/specialist-section/specialist-icon/People.svg";
import RupeeIcon from "@/public/doctor/specialist-section/specialist-icon/Rupee.svg";
import AvailableIcon from "@/public/doctor/specialist-section/specialist-icon/Available.svg";

// Sample doctor data
const doctorSpecialists = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    specialty: "Cardiologist",
    designation: "Cardiologist",
    image: CarouselOne,
    experience: "15 years",
    description:
      "Dr. Anita Sharma is a board-certified dermatologist with over 10 years of experience specializing in hair restoration and cosmetic dermatology...",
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

const Container = styled.div`
  width: 100%;
  margin: 1em auto;
   @media (min-width: 768px) {
   display: none;
  }
`;

const CarouselContainer = styled.div`
  width: 100%;
  height: 650px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: visible;
`;

const CardContainer = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
`;

const Card = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 650px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  text-align: center;
  cursor: grab;

  &:active {
    cursor: grabbing;
  }
`;

const DoctorImageWrapper = styled.div`
  position: relative;
  max-height: 250px;
  flex: 1;
  margin: 1em;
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

const Details = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;
  justify-content: center;
  margin-bottom: 1em;
`;

const DetailItem = styled.div`
  text-align: center;
`;

const DetailLabel = styled.p`
  font-size: 0.8rem;
  color: #a0aec0;
  margin: 0 0 0.2rem 0;
`;

const DetailValue = styled.p`
  font-size: 1rem;
  font-weight: 600;
  color: #2d3748;
  margin: 0;
`;

const DotsContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 2rem;
`;

const Text = styled.div`
  color: var(--text-secondary);
  font-weight: 600;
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

const Dot = styled(motion.button)<{ isActive: boolean }>`
  border: none;
  border-radius: 50%;
  cursor: pointer;
  background: ${(props) =>
    props.isActive ? "var(--color-highlight)" : "#FACCC5"};
  transition: background 0.3s ease;

  &:hover {
    background: ${(props) =>
      props.isActive ? "var(--color-highlight)" : "#FACCC5"};
  }
`;

const RowCard = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  width: 90%;
`;

const Badge = styled.div`
  border: 1px solid var(--primary-color);
  padding: 2px 8px;
  font-size: 14px;
  color: var(--primary-color);
  border-radius: 8px;
`;

const TextSpeciality = styled.div`
  font-size: 20px;
  font-weight: 400;
`;

const CardSection = styled.div`
  display: flex;
  gap: 0.1em;
  justify-content: center;
  align-items: center;
`;

const Description = styled.div`
  text-align: justify;
  color: var(--text-secondary);
`;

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
  padding-top: 0.2em;
  font-size: 16px;
`;

const Button = styled.p`
  background: var(--color-primary);
  width: 100%;
  padding: 10px 16px;
  border-radius: 16px;
  color: white;
  font-weight: 600;
`;

const DoctorSpecialistCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragStartX, setDragStartX] = useState(0);

  // Auto-play effect (slower)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % doctorSpecialists.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleDragStart = (_: any, info: any) => {
    setDragStartX(info.point.x);
  };

  const handleDragEnd = (_: any, info: any) => {
    const dragDistance = info.point.x - dragStartX;
    const threshold = 50;

    if (dragDistance > threshold) {
      setCurrentIndex((prev) =>
        prev === 0 ? doctorSpecialists.length - 1 : prev - 1
      );
    } else if (dragDistance < -threshold) {
      setCurrentIndex((prev) => (prev + 1) % doctorSpecialists.length);
    }
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const getDotSize = (index: number) => {
    const distance = Math.abs(currentIndex - index);
    const minDistance = Math.min(distance, doctorSpecialists.length - distance);
    if (minDistance === 0) return 12;
    if (minDistance === 1) return 8;
    if (minDistance === 2) return 4;
    return 4;
  };

  return (
    <Container>
      <CarouselContainer>
        <CardContainer>
          {doctorSpecialists.map((doctor, index) => (
            <Card
              key={doctor.id}
              initial={{
                opacity: 0,
                scale: 0.9,
                x: index < currentIndex ? -100 : 100,
              }}
              animate={{
                opacity: index === currentIndex ? 1 : 0,
                scale: index === currentIndex ? 1 : 0.9,
                x: 0,
                zIndex: index === currentIndex ? 2 : 1,
              }}
              transition={{ duration: 0.5 }}
              drag="x"
              dragElastic={0.2}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              whileDrag={{ scale: 0.98 }}
            >
              <DoctorImageWrapper>
                <Image
                  src={doctor.image}
                  alt={doctor.name}
                  fill
                  style={{ objectFit: "cover", borderRadius: "20px" }}
                />
              </DoctorImageWrapper>
              <DetailsArea>
                <RowCard>
                  <DoctorName>{doctor.name}</DoctorName>
                  <Specialty>{doctor.specialty}</Specialty>
                </RowCard>
                <RowCard>
                  <Designation>{doctor.designation}</Designation>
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
                  <Description>{doctor.description}</Description>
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

                <RowCard>
                  <Button>Make Appointment</Button>
                </RowCard>
              </DetailsArea>
            </Card>
          ))}
        </CardContainer>
      </CarouselContainer>

      <DotsContainer>
        {doctorSpecialists.map((_, index) => (
          <Dot
            key={index}
            isActive={index === currentIndex}
            onClick={() => goToSlide(index)}
            animate={{
              width: getDotSize(index),
              height: getDotSize(index),
            }}
            transition={{ duration: 0.2 }}
          />
        ))}
      </DotsContainer>
    </Container>
  );
};

export default DoctorSpecialistCarousel;
