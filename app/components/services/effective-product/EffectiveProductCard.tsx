"use client";
import React from "react";
import styled from "@emotion/styled";
import Link from "next/link";

const Card = styled.div<{ gradient: string }>`
  
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);

  overflow: hidden;
  color: #fff;
  display: flex;
  flex-direction: column;
  height: 300px;
  width: 300px;
`;

const Image = styled.img`
  width: 100%;
  height: 160px;       /* Or any fixed height you want */
  object-fit: cover;   /* Ensures the image covers the container without distortion */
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
padding: 1em;
height: 100%;
display: flex;
flex-direction: column;
justify-content: space-between;
`;


const ContainerInner = styled.div`

`;


const LinkContainer = styled.div`
  font-size: var(--font-small-text-size);
  font-weight: 600;
  color: var(--color-primary);
  
  text-align: right;
`;

export default function EffectiveProductCard({
  image,
  title,
  description,
 
  gradient,
}: {
  image: string;
  title: string;
  description: string;

  gradient: string;
}) {
  return (
    <Card gradient={gradient}>
      <Image src={image} alt={title} />
      <Container>
    <ContainerInner>
      <Title>{title}</Title>
      <Description>{description}</Description>
    </ContainerInner>


      <LinkContainer>
        <Link
      href="#"
      >Book Now</Link>
      </LinkContainer>
            </Container>
    
    </Card>
  );
}
