"use client";
import styled from "@emotion/styled";
import Image from "next/image";
import React from "react";

const ImageWrapper = styled.div`
  position: absolute;
  bottom: 0;
  display: flex;
  justify-content: center;
  width: 100%;
  height: 70%;
  overflow: hidden;
  z-index: 0;

  @media (max-width: 768px) {
    height: 50%; /* smaller height */
  }

  @media (max-width: 480px) {
    height: 40%; /* even smaller */
  }
`;


const StyledImage = styled(Image)`
  height: 100%;
  width: auto;
  object-fit: cover;
  object-position: center bottom; /* align focus to bottom */
`;

const BannerImage = () => {
  return (
    <ImageWrapper>
      <StyledImage
        src="/home/banner-img.png"
        width={1600}
        height={1000}
        alt="hello"
      />
    </ImageWrapper>
  );
};

export default BannerImage;
