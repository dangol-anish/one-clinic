"use client";

import React from "react";
import styled from "@emotion/styled";
import Image from "next/image";

const ImageContainer = styled.div`
  width: 90%;
  max-width: 60rem;
  aspect-ratio: 1;
  border-radius: 50%;
  overflow: hidden;
  position: relative;
  background: #fff8f1; /* Peach background */
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
`;

export default function CircularImage() {
  return (
    <ImageContainer>
      <Image
        src="/hero-section-main-image.png"
        alt="Doctor treating patient"
        fill
        style={{ objectFit: "cover" }}
        sizes="(max-width: 768px) 90vw, 60rem"
        priority
      />
    </ImageContainer>
  );
}
