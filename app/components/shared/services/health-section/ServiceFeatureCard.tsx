"use client";
import React from "react";
import styled from "@emotion/styled";
import Link from "next/link";

const Card = styled.div<{ gradient: string }>`
  
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 16px;
  overflow: hidden;
  color: #fff;
  display: flex;
  flex-direction: column;
  height: 320px;

`;

const Image = styled.img`
  width: 100%;
  height: 160px;

  border-radius: 12px;
  margin-bottom: 12px;
`;

const Title = styled.h3`
  font-size: 1.2rem;
 
  font-weight: 600;
  color: var(--font-h2-size);
  color: var(--text-primary);
`;

const MetaRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5em;
  margin-bottom: 8px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.85);

  @media (max-width: 768px) {
    gap: 4px;
  }
`;


const InfoItem = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

`;

const Description = styled.p`
  font-size: var(--font-body-size);
  color: var(--text-secondary);
    font-size: var(--font-small-text-size);
  @media (max-width: 768px) {

  }
`;


const ItemsText = styled.div`
  font-size: 12px;
  font-weight: 600;
`;


const Container = styled.div`
 @media (min-width: 768px) {

  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  }
`;

const LinkContainer = styled.div`
  font-size: var(--font-small-text-size);
  font-weight: 600;
  color: var(--color-primary);
`;

export default function ServiceFeatureCard({
  image,
  title,
  description,
  time,
  price,
  rating,
  gradient,
}: {
  image: string;
  title: string;
  description: string;
  time: string;
  price: string;
  rating: number;
  gradient: string;
}) {
  return (
    <Card gradient={gradient}>
      <Image src={image} alt={title} />
      <Container>
 <Title>{title}</Title>
      <Description>{description}</Description>
      <LinkContainer>
        <Link
      href="#"
      >Explore Now</Link>
      </LinkContainer>
      </Container>
     
    
    </Card>
  );
}
