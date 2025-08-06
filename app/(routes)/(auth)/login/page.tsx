"use client";
import React from "react";
import styled from "@emotion/styled";
import AuthInput from "@/app/components/shared/auth/auth-inputs";
import AuthButtons from "@/app/components/shared/auth/auth-buttons";
import AuthRedirection from "@/app/components/shared/auth/auth-redirection";
import AuthNavbar from "@/app/components/shared/auth/auth-nav";
import AuthCarousel from "@/app/components/shared/auth/auth-carousel";
import Image from "next/image";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import RememberMe from "@/app/components/shared/auth/auth-remember-me";

// Main wrappers
const MainWrapper = styled.div`
  background: #fff;
`;

const ContentWrapper = styled.div`
  width: 100%;
  background: #fff;
`;

const FlexWrapper = styled.div`
  display: flex;
  width: 100%;
  min-height: 60vh;

  @media (max-width: 768px) {
    flex-direction: column;
    justify-content: center; /* Add this */

    min-height: 100vh; /* Optional: make sure it fills viewport height */
  }
`;

// Carousel wrapper with relative positioning and fixed height
const CarouselWrapper = styled.div`
  width: 50%;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  max-height: 90%;
  padding: 20px 0;

  @media (max-width: 768px) {
    display: none; /* Hide on medium and smaller screens */
  }
`;

// Input side wrapper
const InputWrapper = styled.div`
  min-height: 90vh;
  overflow-y: auto;
  background-color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 50%;

  @media (max-width: 768px) {
    width: 100%; /* Expand full width when carousel hidden */
    min-height: auto;
  }
`;

const Container = styled.div`
  box-shadow: 0 0 10px 0 #8e54e92e;
  width: 70%;
  max-height: 70vh;
  border-radius: 16px;
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 24px;
  flex-direction: column;

  @media (max-width: 768px) {
    width: 90%; /* Expand full width when carousel hidden */
  }
`;

const AuthHeader = styled.div`
  font-size: 24px;
  color: var(--text);
  font-weight: 600;
`;

const AuthHeaderHighlight = styled.div`
  color: var(--primary-color);
  display: inline;
`;

const AuthBody = styled.div`
  width: 100%;
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-bottom: 36px;
`;

const NepalFlag = styled.span`
  font-size: 20px;
  user-select: none;
`;

const AuthInputText = styled.div`
  font-size: 14px;
  color: var(--text);
`;

// ============ Blurred 4-color background =============

// Container holds the absolute blurred color layers
const BackgroundContainer = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: -1;
`;

// Base for each blurred layer
const ColorLayer = styled.div`
  position: absolute;
  width: 150%;
  height: 150%;
  filter: blur(80px);
  opacity: 0.6;
`;

// Yellow on top fading downward
const YellowTop = styled(ColorLayer)`
  top: -50%;
  left: -25%;
  background: linear-gradient(to bottom, yellow 0%, transparent 90%);
`;

// Cyan on right fading left
const CyanRight = styled(ColorLayer)`
  top: -25%;
  right: -50%;
  background: linear-gradient(to left, cyan 0%, transparent 90%);
`;

// Orange on left fading right
const OrangeLeft = styled(ColorLayer)`
  top: -25%;
  left: -50%;
  background: linear-gradient(to right, orange 0%, transparent 90%);
`;

// Purple on bottom fading up
const PurpleBottom = styled(ColorLayer)`
  bottom: -50%;
  left: -25%;
  background: linear-gradient(to top, purple 0%, transparent 90%);
`;

const BlurredFourColorBackground: React.FC = () => (
  <BackgroundContainer>
    <YellowTop />
    <CyanRight />
    <OrangeLeft />
    <PurpleBottom />
  </BackgroundContainer>
);

// ============ Main Component ==============

const LoginPage: React.FC = () => {
  return (
    <MainWrapper>
      <AuthNavbar />
      <ContentWrapper>
        <FlexWrapper>
          <CarouselWrapper>
            <Image
              src="/auth/auth-carousel1.png"
              alt="Static Image Above Carousel"
              width={500}
              height={200}
              style={{}}
            />
            <AuthCarousel />
          </CarouselWrapper>

          <InputWrapper>
            <Container>
              <AuthHeader>
                Login to your{" "}
                <AuthHeaderHighlight>One Clinic</AuthHeaderHighlight> Account
              </AuthHeader>

              <AuthBody>
                <AuthInputText>Mobile Number</AuthInputText>
                <AuthInput
                  leftIcon={<NepalFlag>🇳🇵</NepalFlag>}
                  placeholder="Enter phone number"
                />
                <AuthInputText>Password</AuthInputText>
                <AuthInput
                  isPassword={true}
                  passwordIcon={{ show: <FaEye />, hide: <FaEyeSlash /> }}
                  placeholder="Enter your password"
                />
                <RememberMe />
              </AuthBody>

              <AuthButtons text={"Login"} />
              <AuthRedirection
                text="Dont have an account?"
                linkText="Register Now"
                linkHref="/register"
              />
            </Container>
          </InputWrapper>
        </FlexWrapper>
      </ContentWrapper>
    </MainWrapper>
  );
};

export default LoginPage;
