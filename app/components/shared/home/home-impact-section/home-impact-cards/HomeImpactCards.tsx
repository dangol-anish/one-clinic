import styled from "@emotion/styled";
import Image from "next/image";
import React from "react";

interface CardData {
  title: string;
  description: string;
  badge: string;
  icon: string;
}

interface HomeImpactCardsProps {
  cardData?: CardData;
}

const Card = styled.div`
  border-radius: 16px;
  box-shadow: 
    0 4px 6px rgba(0, 0, 0, 0.08), 
    0 8px 20px rgba(167, 139, 250, 0.2); /* layered shadow for depth */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 16px;
  height: 44vh;
  width: 100%;
  min-height: 300px;
  padding: 1rem;
  background: #fff; /* ensures shadow is visible on all backgrounds */
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 
      0 6px 10px rgba(0, 0, 0, 0.1), 
      0 12px 28px rgba(167, 139, 250, 0.25);
  }
  
  @media (max-width: 1024px) {
    height: 40vh;
    min-height: 280px;
  }
  
  @media (max-width: 768px) {
    height: auto;
    min-height: 250px;
    padding: 1.5rem;
  }
`;


const Circle = styled.div`
  width: 100px;
  height: 100px;
  border-radius: 100%;
  box-shadow: 0 0 8px rgba(167, 139, 250, 0.15);
  display: flex;
  justify-content: center;
  align-items: center;
  
  @media (max-width: 768px) {
    width: 80px;
    height: 80px;
  }
`;

const Heading = styled.div`
  font-weight: 600;
  font-size: 18px;
  text-align: center;
  
  @media (max-width: 1024px) {
    font-size: 16px;
  }
  
  @media (max-width: 768px) {
    font-size: 18px;
  }
`;

const Description = styled.div`
  text-align: center;
  width: 90%;
  font-size: 14px;
  line-height: 1.4;
  
  @media (max-width: 768px) {
    font-size: 15px;
    width: 95%;
  }
`;

const Badge = styled.div`
  background: var(--sec-color);
  padding: 8px 12px;
  border-radius: 12px;
  font-weight: 600;
  color: var(--highlight);
  font-size: 14px;
  
  @media (max-width: 768px) {
    font-size: 15px;
    padding: 10px 16px;
  }
`;

const HomeImpactCards: React.FC<HomeImpactCardsProps> = ({ cardData }) => {
  // Default data for desktop/tablet grid view
  const defaultData: CardData = {
    title: "Appointments Managed",
    description: "Gamers and creators who engage with your platform everyday",
    badge: "+2500 Appointment",
    icon: "card1.svg"
  };
  
  const data = cardData || defaultData;
  
  return (
    <Card>
      <Circle>
        <Image
          src={`/home/home-cards/${data.icon}`}
          height="40"
          width="40"
          alt="Card Icon"
        />
      </Circle>
      <Heading>{data.title}</Heading>
      <Description>{data.description}</Description>
      <Badge>{data.badge}</Badge>
    </Card>
  );
};

export default HomeImpactCards;