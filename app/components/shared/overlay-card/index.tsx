"use client";

import React from "react";
import styled from "@emotion/styled";

interface OverlayCardProps {
  className?: string;
}

const CardContainer = styled.div`
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  position: absolute;
  left: -1rem;
  top: 50%;
  transform: translateY(-50%);
  padding: 1rem;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  width: 80%;
  max-width: 12rem;
`;

const AvatarContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
`;

const Avatar = styled.div<{ bgColor: string; textColor: string }>`
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background-color: ${(props) => props.bgColor};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const AvatarText = styled.span<{ color: string }>`
  font-size: 0.75rem;
  font-weight: 500;
  color: ${(props) => props.color};
`;

const CardText = styled.p`
  font-size: 0.75rem;
  color: #ec4899;
  font-weight: 500;
`;

export default function OverlayCard({ className = "" }: OverlayCardProps) {
  return (
    <CardContainer className={className}>
      <AvatarContainer>
        <Avatar bgColor="#e9d5ff" textColor="#7c3aed">
          <AvatarText color="#7c3aed">1</AvatarText>
        </Avatar>
        <Avatar bgColor="#fce7f3" textColor="#be185d">
          <AvatarText color="#be185d">2</AvatarText>
        </Avatar>
        <Avatar bgColor="#dbeafe" textColor="#1d4ed8">
          <AvatarText color="#1d4ed8">3</AvatarText>
        </Avatar>
        <Avatar bgColor="#dcfce7" textColor="#15803d">
          <AvatarText color="#15803d">8K+</AvatarText>
        </Avatar>
      </AvatarContainer>
      <CardText>Satisfied Patients globally</CardText>
    </CardContainer>
  );
}
