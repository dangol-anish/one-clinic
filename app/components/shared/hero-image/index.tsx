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
  background: linear-gradient(to left, #fff6ee, #ffdfd6);
`;

export default function CircularImage() {
  return (
    <ImageContainer>
      <Image
        src="/hero-section-main-image.png"
        alt="Doctor treating patient"
        fill
        sizes="(max-width: 768px) 90vw, 60rem"
        priority
        style={{
          objectFit: "contain",
          transform: "scale(1.05)",
          objectPosition: "right",
        }}
      />
    </ImageContainer>
  );
}
