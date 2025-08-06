"use client";
import React, { useState } from "react";
import styled from "@emotion/styled";
import AuthInput from "@/app/components/shared/auth/auth-inputs";
import AuthButtons from "@/app/components/shared/auth/auth-buttons";
import AuthRedirection from "@/app/components/shared/auth/auth-redirection";
import AuthNavbar from "@/app/components/shared/auth/auth-nav";
import AuthCarousel from "@/app/components/shared/auth/auth-carousel";
import Image from "next/image";
import OtpInput from "@/app/components/shared/auth/auth-otp-input";
import { useRouter } from "next/navigation";

// ================= Styled Components =================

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
    justify-content: center;
    min-height: 100vh;
  }
`;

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
    display: none;
  }
`;

const InputWrapper = styled.div`
  min-height: 90vh;
  overflow-y: auto;
  background-color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 50%;

  @media (max-width: 768px) {
    width: 100%;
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
  gap: 16px;
  flex-direction: column;

  @media (max-width: 768px) {
    width: 90%;
  }
`;

const AuthHeader = styled.div`
  font-size: 24px;
  color: var(--text);
  font-weight: 600;
`;

const AuthInputText = styled.div`
  font-size: 18px;
  color: var(--text);
  letter-spacing: 1px;
`;

const AuthInputTextHighlight = styled.div`
  color: var(--primary-color);
  font-size: 18px;
`;

const AuthInputTextSmall = styled.div`
  color: black;
  font-size: 16px;
  letter-spacing: 0.5px;
`;

const AuthInputHighlightTextSmall = styled.div`
  display: inline;
  color: var(--primary-color);
  font-size: 16px;
  letter-spacing: 0.5px;
`;

const AuthBody = styled.div`
  width: 100%;
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
  padding-bottom: 24px;
`;

const NepalFlag = styled.span`
  font-size: 20px;
  user-select: none;
`;

const ImageContainer = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
`;

// ================= Blobs =================

const BackgroundContainer = styled.div`
  position: absolute;
  inset: 0;
  overflow: visible;
  pointer-events: none;
  z-index: 0;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const ColorLayer = styled.div`
  position: absolute;
  width: 220px;
  height: 220px;
  filter: blur(100px);
  opacity: 0.5;
  border-radius: 50%;
`;

const YellowBlob = styled(ColorLayer)`
  top: 20%;
  left: 40%;
  background: radial-gradient(circle, yellow 30%, transparent 80%);
`;

const CyanBlob = styled(ColorLayer)`
  top: 10%;
  right: 35%;
  background: radial-gradient(circle, cyan 40%, transparent 85%);
`;

const OrangeBlob = styled(ColorLayer)`
  bottom: 15%;
  left: 35%;
  background: radial-gradient(circle, orange 40%, transparent 85%);
`;

const PurpleBlob = styled(ColorLayer)`
  bottom: 10%;
  right: 40%;
  background: radial-gradient(circle, purple 40%, transparent 85%);
`;

const BlurredColorBlobs: React.FC = () => (
  <BackgroundContainer>
    <YellowBlob />
    <CyanBlob />
    <OrangeBlob />
    <PurpleBlob />
  </BackgroundContainer>
);

// ================= Main Component =================

const VerifyPage: React.FC = () => {
  const router = useRouter();
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  const handleVerify = () => {
    if (otp === "123456") {
      setError("");
      router.push("/register/password"); // Redirect on success
    } else {
      setError("Invalid OTP. Please enter 123456 to continue.");
    }
  };
  return (
    <MainWrapper>
      <AuthNavbar />
      <ContentWrapper>
        <FlexWrapper>
          <CarouselWrapper>
            <ImageContainer>
              <BlurredColorBlobs />
              <Image
                src="/auth/auth-carousel1.png"
                alt="Static Image Above Carousel"
                width={500}
                height={200}
                style={{
                  position: "relative", // 👈 required for z-index to apply
                  zIndex: 2, // 👈 image is now above the blobs
                }}
              />
            </ImageContainer>
            <AuthCarousel />
          </CarouselWrapper>

          <InputWrapper>
            <Container>
              <AuthHeader>Verify your OTP</AuthHeader>

              <AuthBody>
                <AuthInputText>
                  Enter 6 digits code that we've sent to your Email
                </AuthInputText>
                <AuthInputTextHighlight>
                  inflancer@gmail.com
                </AuthInputTextHighlight>

                <OtpInput length={6} onChangeOtp={setOtp} />

                <AuthInputTextSmall>
                  Didn't receive OTP?{" "}
                  <AuthInputHighlightTextSmall>
                    Resend it
                  </AuthInputHighlightTextSmall>{" "}
                  in 01:59
                </AuthInputTextSmall>
              </AuthBody>

              <AuthButtons text={"Verify"} onClick={handleVerify} />
              <AuthRedirection
                text="Already have an account?"
                linkText="Login Now"
                linkHref="/login"
              />
            </Container>
          </InputWrapper>
        </FlexWrapper>
      </ContentWrapper>
    </MainWrapper>
  );
};

export default VerifyPage;
