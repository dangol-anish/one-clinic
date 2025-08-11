import styled from "@emotion/styled";
import Image from "next/image";
import React from "react";

const Card = styled.div`
  border-radius: 16px;
  box-shadow: 0 0 8px rgba(167, 139, 250, 0.15); /* no offset, just blur */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 16px;
  height: 44vh;
  width: 20vw;

`;

const Circle = styled.div`
  width: 100px;
  height: 100px;

  border-radius: 100%;
  box-shadow: 0 0 8px rgba(167, 139, 250, 0.15); /* no offset, just blur */
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Heading = styled.div`
  font-weight: 600;
`;
const Description = styled.div`
  text-align: center;
  width: 80%;
`;
const Badge = styled.div`
  background: var(--sec-color);
  padding: 8px; 2px;
  border-radius: 12px;
  font-weight: 600;
  color: var(--highlight);
`;

const HomeImpactCards = () => {
  return (
    <Card>
      <Circle>
        <Image
          src="/home/home-cards/card1.svg"
          height="40"
          width="40"
          alt="Card Icon"
        />
      </Circle>
      <Heading>Appointments Managed</Heading>
      <Description>
        Gamers and creators who engage with your platform everyday
      </Description>
      <Badge>+2500 Appointment</Badge>
    </Card>
  );
};

export default HomeImpactCards;
