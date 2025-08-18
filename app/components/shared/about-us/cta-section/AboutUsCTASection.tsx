"use client";
import React from "react";
import styled from "@emotion/styled";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  background-color: #fff;
  margin: 0;

  position: relative;

  @media (max-width: 768px) {
    min-height: 50vh;
    padding: 1em 0;
  }
`;

const CTAText = styled.h1`
  color: black;
  font-size: 40px;
  font-weight: 700;
  text-align: center;
  margin-bottom: 20px;
`;

const HighlightText = styled.span`
  color: #f59080;
`;

const CTADescription = styled.div`
  color: #8b8b8b;
  margin-bottom: 44px;
  width: 40%;
  text-align: center;
  line-height: 1.6;

  @media (max-width: 768px) {
    width: 90%;
    margin-bottom: 32px;
    font-size: 14px;
  }

  @media (max-width: 480px) {
    width: 95%;
    margin-bottom: 24px;
    font-size: 13px;
    line-height: 1.5;
  }
`;

const CTAButton = styled.div`
  font-size: 16px;
  background: var(--primary-color);
  color: white;
  border-radius: 20px;
  padding: 10px 16px;
  font-weight: 500;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(107, 70, 193, 0.3);
  }

  @media (max-width: 768px) {
    padding: 12px 20px;
    font-size: 15px;
    width: auto;
    min-width: 200px;
  }

  @media (max-width: 480px) {
    padding: 10px 16px;
    font-size: 14px;
    min-width: 180px;
  }
`;

const CTAMessage = styled.div`
  color: #f59080;
  font-size: 14px;
  margin-top: 9px;
  text-align: center;
  padding-bottom: 16px;

  @media (max-width: 768px) {
    font-size: 13px;
    margin-top: 12px;
    padding-bottom: 16px;
  }

  @media (max-width: 480px) {
    font-size: 12px;
    margin-top: 8px;
    padding-bottom: 16px;
  }
`;

const ButterflyWrapper = styled.div`
  position: absolute;
  z-index: 1;
  pointer-events: none;
`;

const MainHeadline = styled.h2`
  font-size: var(--font-h3-size); /* Mobile */
  line-height: 1.3;
  font-weight: var(--font-h1-weight);
  text-align: center;

  @media (min-width: 768px) {
    font-size: var(--font-h2-size); ; /* Tablet */
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h1half-size); /* Desktop */
  }
`;

const SoftPeachSpan = styled.span`
  color: var(--color-highlight) !important;
`;

const PrimaryDarkSpan = styled.span`
  color: var(--text-primary) !important;
`;


const Description = styled.p`
  display: block;
  color: var(--text-secondary);
  line-height: 1.6;
  max-width: 90%;
  margin: 0 auto;
  text-align: center;
  padding: 12px 0px;
font-size: var(--font-small-text-size);

  @media (min-width: 768px) {
   display: flex;
    font-size: var(--font-h4-size);
    max-width: 70%;
  }

  @media (min-width: 1024px) {
    font-size: var(--font-h4-size);
    max-width: 80%;

  }
`;

// Butterfly component with the new SVG
const Butterfly = ({ size = 34, opacity = 1 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 34 35"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ opacity }}
  >
    <g clipPath="url(#clip0_242_24651)">
      <path
        d="M30.8519 18.1388C30.9096 17.2684 30.5471 16.4777 29.7773 15.7924C28.4733 14.6315 26.0037 14.0161 23.17 14.1459C22.1314 14.1864 21.1004 14.3415 20.0959 14.6084L22.793 11.5787C23.1213 11.2099 22.9273 10.6239 22.4437 10.524C22.2192 10.4776 21.9871 10.5545 21.8347 10.7257L19.1376 13.7554C19.2877 12.7282 19.324 11.6877 19.2459 10.6526C19.0484 7.82437 18.1504 5.44193 16.8464 4.28106C16.0726 3.59221 15.2452 3.32373 14.3874 3.48184C13.4403 3.6565 12.5141 4.34638 11.5565 5.59091C10.7242 6.67215 9.99957 8.00234 9.46084 9.04003C8.20361 11.4621 8.77352 13.1517 9.46221 14.1484C6.13966 15.1106 5.10463 19.3087 7.59917 21.7051C8.75689 22.8172 10.42 23.2272 11.962 22.7807C11.3907 26.1926 14.7271 28.9435 17.9675 27.7323C19.4714 27.1702 20.5612 25.8485 20.8264 24.265C21.8917 24.837 23.6404 25.2041 25.9006 23.675C28.2746 22.071 30.7177 20.1579 30.8519 18.1388ZM8.49148 20.8907C6.66368 19.2161 7.33408 16.1909 9.6982 15.4452C10.6434 15.1471 11.6731 15.3008 12.4901 15.8619C12.8947 16.15 13.4595 15.892 13.5067 15.3975C13.5285 15.168 13.4263 14.9443 13.2385 14.8106C12.5932 14.3537 11.838 14.0766 11.0503 14.0077C10.3096 13.3927 9.34887 12.0407 10.5986 9.63201C11.2497 8.37804 12.9781 5.04716 14.619 4.74438C15.0752 4.65957 15.5246 4.82202 15.9934 5.23931C17.0219 6.15493 17.7956 8.31515 17.9653 10.7422C18.1402 13.2181 17.6697 15.4044 16.7398 16.4489L13.0198 20.6277C11.8419 21.9508 9.81456 22.0685 8.49148 20.8907ZM25.1816 22.6126C22.9345 24.1335 21.4851 23.3385 20.7871 22.6755C20.6279 21.901 20.2652 21.1828 19.7363 20.595C19.4047 20.2249 18.7967 20.3525 18.642 20.8248C18.5702 21.044 18.6207 21.2848 18.7746 21.4566C20.4369 23.2945 19.4862 26.2426 17.0634 26.7632C14.6407 27.2838 12.5628 24.9865 13.3234 22.628C13.4599 22.2044 13.6829 21.8138 13.978 21.4807L17.6981 17.3019C18.6279 16.2574 20.7458 15.5377 23.2246 15.424C25.6565 15.3131 27.8918 15.8315 28.9243 16.7506C29.393 17.1679 29.6048 17.5941 29.5757 18.0577C29.4609 19.719 26.3518 21.8207 25.1816 22.6126Z"
        fill="#D6CEE3"
      />
    </g>
    <defs>
      <clipPath id="clip0_242_24651">
        <rect
          width="24"
          height="24"
          fill="white"
          transform="translate(15.9531 0.25) rotate(41.676)"
        />
      </clipPath>
    </defs>
  </svg>
);

const AboutUsCTASection = () => {
  return (
    <Wrapper>
      {/* Butterflies positioned to match the reference image */}

      {/* Top left corner */}
      <ButterflyWrapper style={{ top: "8%", left: "8%" }}>
        <Butterfly size={24} opacity={0.4} />
      </ButterflyWrapper>

      {/* Top right corner */}
      <ButterflyWrapper style={{ top: "10%", right: "12%" }}>
        <Butterfly size={28} opacity={0.5} />
      </ButterflyWrapper>

      {/* Left side - middle */}
      <ButterflyWrapper style={{ top: "45%", left: "5%" }}>
        <Butterfly size={22} opacity={0.4} />
      </ButterflyWrapper>

      {/* Right side - upper middle */}
      <ButterflyWrapper style={{ top: "30%", right: "8%" }}>
        <Butterfly size={26} opacity={0.6} />
      </ButterflyWrapper>

      {/* Right side - lower middle */}
      <ButterflyWrapper style={{ top: "65%", right: "10%" }}>
        <Butterfly size={20} opacity={0.3} />
      </ButterflyWrapper>

      {/* Bottom left */}
      <ButterflyWrapper style={{ bottom: "12%", left: "15%" }}>
        <Butterfly size={25} opacity={0.5} />
      </ButterflyWrapper>

      {/* Bottom right */}
      <ButterflyWrapper style={{ bottom: "8%", right: "18%" }}>
        <Butterfly size={23} opacity={0.4} />
      </ButterflyWrapper>

        <MainHeadline>
          <SoftPeachSpan>Achieve Healthy </SoftPeachSpan>
          <PrimaryDarkSpan>Radiant Skin Today</PrimaryDarkSpan>
        </MainHeadline>

        <Description>
       Struggling with acne, persistent rashes, or visible signs of aging? Our board-certified dermatologists specialize in accurately diagnosing your skin concerns and creating customized treatment plans using the most advanced medical techniques available.
        </Description>
      <CTAButton>Start Your Healing Journey</CTAButton>
      <CTAMessage>No spam. Secure booking. Cancel anytime.</CTAMessage>
    </Wrapper>
  );
};

export default AboutUsCTASection;
