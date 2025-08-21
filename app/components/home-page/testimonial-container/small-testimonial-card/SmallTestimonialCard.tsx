"use client";

import React from "react";
import styled from "@emotion/styled";
import Separator from "../separator/Separator";

interface SmallTestimonialCardProps {
  avatar: string;
  name: string;
  service: string;
  quote: string;
  rating: number;
}

const Card = styled.div`
  background: #fff;
  border: 1px solid #dee0ed;
  border-radius: 20px;
  width: 380px;
  height: 220px;
  padding: 20px;
  user-select: none;
  cursor: grab;
  transition: transform 0.2s ease;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  @media (max-width: 768px) {
    width: 340px;
    height: 200px;
    padding: 16px;
  }

  @media (max-width: 480px) {
    width: 300px;
    height: 180px;
    padding: 12px;
  }
`;

const Header = styled.div`
  display: flex;
  align-items: flex-start;
  margin-bottom: 12px;
  flex-shrink: 0;
`;

const Avatar = styled.img`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  margin-right: 12px;
  flex-shrink: 0;
`;

const NameServiceContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const Name = styled.div`
  font-weight: 600;
  font-size: 1rem;
  color: #333;
  margin-bottom: 2px;
`;

const Service = styled.div`
  font-size: 0.875rem;
  color: #666;
`;

const Quote = styled.p`
  font-size: 0.875rem;
  color: #333;
  line-height: 1.4;
  flex: 1;
  margin: 0;
  display: flex;
  align-items: flex-start;
  overflow: hidden;
`;

const Rating = styled.div`
  color: gold;
  font-size: 1rem;
  flex-shrink: 0;
  margin-top: 8px;
`;

export default function SmallTestimonialCard({
  avatar,
  name,
  service,
  quote,
  rating,
}: SmallTestimonialCardProps) {
  return (
    <Card>
      <Header>
        <Avatar src={avatar} alt={name} />
        <NameServiceContainer>
          <Name>{name}</Name>
          <Service>{service}</Service>
        </NameServiceContainer>
        <Rating style={{ display: "flex", gap: "4px", alignItems: "center" }}>
          {[...Array(rating)].map((_, i) => (
            <svg
              key={i}
              width="17"
              height="15"
              viewBox="0 0 17 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.63163 0.520517C8.01547 -0.151585 8.98453 -0.151584 9.36837 0.520519L11.1542 3.64753C11.2964 3.89648 11.5386 4.07243 11.8193 4.13072L15.3451 4.86285C16.1029 5.02021 16.4023 5.94184 15.8818 6.51458L13.4596 9.17931C13.2668 9.39145 13.1743 9.67615 13.2056 9.96112L13.5989 13.5406C13.6834 14.31 12.8994 14.8796 12.1938 14.5614L8.91103 13.0813C8.64968 12.9635 8.35032 12.9635 8.08897 13.0813L4.80619 14.5614C4.10061 14.8796 3.31663 14.31 3.40115 13.5406L3.79439 9.96112C3.8257 9.67615 3.73319 9.39145 3.54036 9.17931L1.11825 6.51458C0.597657 5.94184 0.897111 5.02021 1.65493 4.86285L5.18075 4.13072C5.46145 4.07243 5.70363 3.89648 5.8458 3.64753L7.63163 0.520517Z"
                fill="#FFB829"
              />
            </svg>
          ))}
        </Rating>
      </Header>
      <Separator />

      <Quote>&quot;{quote}&quot;</Quote>
    </Card>
  );
}
