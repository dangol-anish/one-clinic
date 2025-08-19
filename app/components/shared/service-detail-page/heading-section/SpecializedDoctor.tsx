import React from 'react'
import styled from "@emotion/styled";
import DoctorOne from "@/public/service-detail/s-doctors/Doctor1.svg";
import DoctorTwo from "@/public/service-detail/s-doctors/Doctor2.svg";
import DoctorThree from "@/public/service-detail/s-doctors/Doctor3.svg";
import DoctoreFour from "@/public/service-detail/s-doctors/Doctor4.svg";
import Image from 'next/image';

const Layout = styled.div`

  padding: 1em 1em;
  display: flex;
  flex-direction: column;
  gap: 16px;

  @media (min-width: 768px) {
  }
`;

const Content = styled.div`
  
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

const DoctorList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;

  gap: 16px;

  @media (max-width: 640px) {
    gap: 12px;
    
  }
`;

const DoctorItem = styled.li`
  display: flex;
  flex-direction: column;
  align-items: center;

  gap: 12px;
  font-size: 16px;
  color: var(--text-secondary);
  line-height: 1.5;
  font-weight: var(--font-body-weight);

  @media (max-width: 640px) {
    font-size: 15px;
    gap: 10px;
  }

  @media (max-width: 480px) {
    font-size: 14px;
    font-weight: var(--font-body-weight);
  
        justify-content: center;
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

const Text = styled.div`
color: var(--color-primary);
text-align: center;
font-size: var(--font-small-text-size);
`;





const features = [
  "Safe and FDA-approved wrinklw treatment",
  "Safe and FDA-approved wrinklw treatment",
  "Performed by certified dermatologists",
  "Minimal discomfort and downtime",
];

const doctorSection = [
  {
    img: DoctorOne,
    name: "Dr. Anisha Sharma",
  },
  {
    img: DoctorTwo,
    name: "Dr. Ramesh Thapa",
  },
  {
    img: DoctorThree,
    name: "Dr. Sita Gurung",
  },
  {
    img: DoctoreFour,
    name: "Dr. Kiran Shrestha",
  },
];



const SpecializedDoctor = () => {


  
  return (
    <Layout>
         <MainHeadlineSmall>
            Our Specialized Doctors
          </MainHeadlineSmall>

          <Content>

       <DoctorList>
  {doctorSection.map((doctor, index) => (
    <DoctorItem key={index}>
      <Image
        src={doctor.img}
        alt={doctor.name}
        width={60}   // you can adjust size
        height={60}
      />
      <Text>{doctor.name}</Text>
    </DoctorItem>
  ))}
</DoctorList>


          </Content>
    </Layout>
  )
}

export default SpecializedDoctor