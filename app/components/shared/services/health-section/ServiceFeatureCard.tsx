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



const Description = styled.p`
  font-size: var(--font-body-size);
  color: var(--text-secondary);
    font-size: var(--font-small-text-size);
  @media (max-width: 768px) {

  }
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
