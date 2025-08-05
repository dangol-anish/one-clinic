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

  padding-bottom: 40px;
  @media (max-width: 768px) {
    min-height: 60vh;

    padding-bottom: 40px;
  }
`;

const CTAText = styled.h1`
  color: black;
  font-size: 40px;
  font-weight: 700;
  text-align: center;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    font-size: 28px;
    margin-bottom: 16px;
    line-height: 1.2;
  }

  @media (max-width: 480px) {
    font-size: 24px;
    margin-bottom: 12px;
  }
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
  background: linear-gradient(90deg, #7c61a5 0%, #cfb4f9 100%);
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

const CTASection = () => {
  return (
    <Wrapper>
      <CTAText>
        <HighlightText>Achieve Healthy</HighlightText> Radiant Skin Today
      </CTAText>
      <CTADescription>
        Struggling with acne, persistent rashes, or visible signs of aging? Our
        board-certified dermatologists specialize in accurately diagnosing your
        skin concerns and creating customized treatment plans using the most
        advanced medical techniques available.
      </CTADescription>
      <CTAButton>Start Your Healing Journey</CTAButton>
      <CTAMessage>No spam. Secure booking. Cancel anytime.</CTAMessage>
    </Wrapper>
  );
};

export default CTASection;
