"use client";
import styled from "@emotion/styled";
import Image from "next/image";
import React from "react";
import BannerImage from "../image-wrapper";
import MainText from "../main-text";

const Wrapper = styled.div`
  min-height: 90vh;
  background: var(--main-linear);
  margin: 1vh 2vw;
  border-radius: 50px;
  display: flex;
  justify-content: center;
  position: relative;

  @media (max-width: 768px) {
    margin: 1vh 1vw;
  }

  @media (max-width: 480px) {
    flex-direction: column;
    border-radius: 30px;
    margin: 1vh 0.5vw;
  }
`;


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
    height: 50%;
  }

  @media (max-width: 480px) {
    height: 40%;
  }
`;


const StyledImage = styled(Image)`
  height: 100%;
  width: auto;
  object-fit: cover;
  object-position: center bottom; /* align focus to bottom */
`;

const HomeBanner = () => {
  return (
    <Wrapper>
      <MainText />
      <BannerImage />
    </Wrapper>
  );
};

export default HomeBanner;
