"use client";
import React from "react";
import styled from "@emotion/styled";
import Image from "next/image";

const Still = styled.div`
  background: white;
  padding: 4px 12px;
  border-radius: 12px;
  color: var(--color-primary);
  display: flex;
  justify-content: center;
  gap: 12px;
  box-shadow: 0 0 8px rgba(167, 139, 250, 0.15); /* no offset, just blur */
`;

interface HomeBannerStillsProps {
  text: string;
}

const HomeBannerStills: React.FC<HomeBannerStillsProps> = ({ text }) => {
  return (
    <Still>
      <Image src="/home-page/star.svg" width={20} height={20} alt="Star" />
      {text}
    </Still>
  );
};

export default HomeBannerStills;
