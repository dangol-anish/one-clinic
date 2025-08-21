"use client";

import React from "react";
import styled from "@emotion/styled";

interface SpecialistCardProps {
  name: string;
  specialization: string;
  image: string;
  bgColor: string;
  isGradient?: boolean;
}

const Card = styled.div<{ bgColor: string; isGradient?: boolean }>`
  background: ${(props) =>
    props.isGradient
      ? "linear-gradient(to right, #7C61A5, #CFB4F9)"
      : props.bgColor};
  border-radius: 16px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  }
`;

const Image = styled.img`
  width: 100%;
  height: 160px;
  object-fit: contain;
  border-radius: 12px;
  z-index: 1;
`;

const Content = styled.div`
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 12px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  z-index: 1;
`;

const Name = styled.h3`
  font-size: 20px;
  font-weight: 600;
  color: #7c61a5;
  margin: 0;
  line-height: 1.3;
`;

const Specialization = styled.p`
  font-size: 14px;
  color: #7c61a5;
  margin: 0;
  line-height: 1.4;
`;

const SvgBottomLeft = styled.div`
  position: absolute;
  bottom: 60px;
  left: 8px;
  width: 60px;
  height: 60px;
  opacity: 0.6;
  z-index: 0;
`;

const SvgTopRight = styled.div`
  position: absolute;
  top: 8px;
  right: 8px;
  width: 40px;
  height: 40px;
  opacity: 0.6;
  z-index: 0;
`;

export default function SpecialistCard({
  name,
  specialization,
  image,
  bgColor,
  isGradient,
}: SpecialistCardProps) {
  return (
    <Card bgColor={bgColor} isGradient={isGradient}>
      {/* Bottom Left SVG */}
      <SvgBottomLeft>
        <svg
          width="60"
          height="60"
          viewBox="0 0 60 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g opacity="1">
            <rect
              x="0.5"
              y="0.5"
              width="59"
              height="59"
              rx="29.5"
              fill="url(#paint0_linear_274_4532)"
            />
            <rect
              x="0.5"
              y="0.5"
              width="59"
              height="59"
              rx="29.5"
              stroke="url(#paint1_linear_274_4532)"
            />
          </g>
          <defs>
            <linearGradient
              id="paint0_linear_274_4532"
              x1="30"
              y1="0"
              x2="30"
              y2="60"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FEE6D0" />
              <stop offset="1" stopColor="white" />
            </linearGradient>
            <linearGradient
              id="paint1_linear_274_4532"
              x1="60"
              y1="0"
              x2="-10.6532"
              y2="33.2855"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="white" />
              <stop offset="1" stopColor="#FFF8F1" />
            </linearGradient>
          </defs>
        </svg>
      </SvgBottomLeft>

      {/* Top Right SVG */}
      <SvgTopRight>
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g opacity="1">
            <rect
              x="13.0172"
              y="0.665343"
              width="29"
              height="29"
              rx="14.5"
              transform="rotate(25.2096 13.0172 0.665343)"
              fill="url(#paint0_linear_274_4533)"
            />
            <rect
              x="13.0172"
              y="0.665343"
              width="29"
              height="29"
              rx="14.5"
              transform="rotate(25.2096 13.0172 0.665343)"
              stroke="url(#paint1_linear_274_4533)"
            />
          </g>
          <defs>
            <linearGradient
              id="paint0_linear_274_4533"
              x1="27.7778"
              y1="0"
              x2="27.7778"
              y2="30"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FEE6D0" />
              <stop offset="1" stopColor="white" />
            </linearGradient>
            <linearGradient
              id="paint1_linear_274_4533"
              x1="42.7778"
              y1="0"
              x2="7.45123"
              y2="16.6428"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="white" />
              <stop offset="1" stopColor="#FFF8F1" />
            </linearGradient>
          </defs>
        </svg>
      </SvgTopRight>

      <Image src={image} alt={name} />
      <Content>
        <Name>{name}</Name>
        <Specialization>{specialization}</Specialization>
      </Content>
    </Card>
  );
}
