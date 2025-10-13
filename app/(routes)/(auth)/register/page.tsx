"use client";

import React, { useState } from "react";
import styled from "@emotion/styled";
import { useForm, Controller } from "react-hook-form";
import AuthInput from "@/app/components/auth/auth-inputs";
import AuthButtons from "@/app/components/auth/auth-buttons/AuthButtons";
import AuthRedirection from "@/app/components/auth/auth-redirection";
import AuthNavbar from "@/app/components/auth/auth-nav";
import AuthCarousel from "@/app/components/auth/auth-carousel/AuthCarousel";
import Image from "next/image";
import BlurredColorBlobs from "@/app/components/auth/blurred-color-blobs";
import OtpInput from "@/app/components/auth/auth-otp-input";
import { useDispatch, useSelector } from "react-redux";
import {
  setBasicInfo,
  setPassword,
  submitRegistration,
} from "../../../store/slices/registrationSlice";
import { RootState } from "../../../store/store";
import axios from "axios";
import { useRouter } from "next/navigation";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import type { AppDispatch } from "@/app/store/store";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { sendOTP, verifyOTP } from "@/app/store/slices/otpSlice";
import { zodResolver } from "@hookform/resolvers/zod";
import { basicInfoSchema, passwordSchema } from "@/app/form/authValidators";
import z from "zod";
import PublicRoute from "@/app/components/shared/public-route/PublicRoute";
// === Styled Components ===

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

const ImageContainer = styled.div`
  position: relative;
  width: fit-content;
  height: fit-content;
`;

const StyledImage = styled(Image)`
  position: relative;
  z-index: 999;
`;

const InputWrapper = styled.div`
  min-height: 90vh;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 50%;

  @media (max-width: 768px) {
    width: 100%;
    min-height: 80vh;
  }
`;

// Step 1 & 3 Container
const Container = styled.div`
  box-shadow: 0 0 10px 0 #8e54e92e;
  width: 70%;
  min-height: 70vh;
  border-radius: 16px;
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 24px;
  flex-direction: column;

  @media (max-width: 768px) {
    width: 90%;
  }
`;

// Step 2 Container (Verify OTP)
const VerifyContainer = styled.div`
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
  font-weight: 500;
`;

const VerifyAuthHeader = styled.div`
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

const VerifyAuthBody = styled.div`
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

const AuthInputText = styled.div`
  font-size: 14px;
  color: var(--text);
`;

const VerifyAuthInputText = styled.div`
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

const ErrorMessage = styled.div`
  color: red;
  font-size: 14px;
  margin-bottom: 10px;
  text-align: center;
`;

// Verify page specific blobs (inline component)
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

const VerifyBlurredColorBlobs: React.FC = () => (
  <BackgroundContainer>
    <YellowBlob />
    <CyanBlob />
    <OrangeBlob />
    <PurpleBlob />
  </BackgroundContainer>
);

// === Types ===
interface BasicInfoFormValues {
  phoneNumber: string;
  email: string;
  clinicName: string;
}

interface PasswordFormValues {
  password: string;
  confirmPassword: string;
}

interface AuthButtonProps {
  text: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
}

// === Component ===

const MultiStepRegisterPage: React.FC = () => {
  const router = useRouter();
  const registration = useSelector((state: RootState) => state.registration);
  const [currentStep, setCurrentStep] = useState(1);
  const [otp, setOtp] = useState("");
  const [, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const otpState = useSelector((state: RootState) => state.otp);

  type BasicInfoSchemaType = z.infer<typeof basicInfoSchema>;
  type PasswordSchemaType = z.infer<typeof passwordSchema>;
  // Step 1 form
  const basicInfoForm = useForm<BasicInfoFormValues>({
    resolver: zodResolver(basicInfoSchema),
    defaultValues: {
      phoneNumber: "",
      email: "",
      clinicName: "",
    },
  });

  // Step 3 form
  const passwordForm = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onBasicInfoSubmit = async (data: BasicInfoFormValues) => {
    // Check for Zod validation errors first
    const errors = basicInfoForm.formState.errors;
    if (Object.keys(errors).length > 0) {
      Object.values(errors).forEach((err) => {
        toast.error(err?.message || "Invalid input");
      });
      return; // stop submission if errors
    }

    dispatch(setBasicInfo(data));

    try {
      const response = await dispatch(
        sendOTP({ identity: data.email, purpose: "Register" })
      ).unwrap();

      if (response.data.token) {
        localStorage.setItem("otp_identity", data.email);
        localStorage.setItem("otp_token", response.data.token);
      }

      toast.success("OTP sent successfully!");
      setCurrentStep(2);
    } catch (err: any) {
      toast.error(err || "Failed to send OTP");
    }
  };

  const onPasswordError = (errors: any) => {
    Object.values(errors).forEach((err: any) => {
      toast.error(err.message);
    });
  };

  const handleVerify = async () => {
    const identity = localStorage.getItem("otp_identity");
    const token = localStorage.getItem("otp_token");

    if (!identity || !token) {
      toast.error(
        "Could not find necessary information. Please try registering again."
      );
      setCurrentStep(1);
      return;
    }

    try {
      await dispatch(
        verifyOTP({
          identity: identity,
          otp: otp,
          token: token,
          purpose: "Register",
        })
      ).unwrap();

      toast.success("OTP verified successfully!");
      setCurrentStep(3); // move to password step

      // Clean up local storage
      localStorage.removeItem("otp_identity");
      localStorage.removeItem("otp_token");
    } catch (err: any) {
      toast.error(err || "Invalid OTP. Please try again.");
    }
  };

  const onPasswordSubmit = async (data: PasswordFormValues) => {
    const errors = passwordForm.formState.errors;
    if (Object.keys(errors).length > 0) {
      Object.values(errors).forEach((err) => {
        toast.error(err?.message || "Invalid input");
      });
      return;
    }

    dispatch(setPassword(data.password));

    const registrationData = { ...registration, passwordHash: data.password };

    setIsSubmitting(true);

    const resultAction = await dispatch(submitRegistration(registrationData));

    if (submitRegistration.fulfilled.match(resultAction)) {
      console.log("Success payload:", resultAction.payload);
      toast.success("Registration successful! 🎉");
      router.push("/login");
    } else {
      const errorMessage =
        (resultAction.payload as string) || "Registration failed. Please try again.";
      toast.error(errorMessage);
    }

    setIsSubmitting(false);
  };

  const onBasicInfoError = (errors: any) => {
    Object.values(errors).forEach((err: any) => {
      toast.error(err.message);
    });
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Container>
            <AuthHeader>
              Create an account to{" "}
              <AuthHeaderHighlight>Continue</AuthHeaderHighlight>
            </AuthHeader>

            <form
              onSubmit={basicInfoForm.handleSubmit(
                onBasicInfoSubmit,
                onBasicInfoError
              )}
              style={{ width: "100%" }}
            >
              <AuthBody>
                <AuthInputText>Mobile Number</AuthInputText>
                <Controller
                  control={basicInfoForm.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <AuthInput
                      {...field}
                      leftIcon={<NepalFlag>🇳🇵</NepalFlag>}
                      placeholder="Enter phone number"
                    />
                  )}
                />
                <AuthInputText>Email</AuthInputText>
                <Controller
                  control={basicInfoForm.control}
                  name="email"
                  render={({ field }) => (
                    <AuthInput {...field} placeholder="Enter Email Address" />
                  )}
                />

                <AuthInputText>Your Clinic Name</AuthInputText>
                <Controller
                  control={basicInfoForm.control}
                  name="clinicName"
                  render={({ field }) => (
                    <AuthInput {...field} placeholder="Enter business name" />
                  )}
                />
              </AuthBody>

              <AuthButtons text="Register" type="submit" />
            </form>

            <AuthRedirection
              text="Already have an account?"
              linkText="Login Now"
              linkHref="/login"
            />
          </Container>
        );

      case 2:
        return (
          <VerifyContainer>
            <VerifyAuthHeader>Verify your OTP</VerifyAuthHeader>

            <VerifyAuthBody>
              <VerifyAuthInputText>
                Enter 6 digits code that we&apos;ve sent to your Email
              </VerifyAuthInputText>
              <AuthInputTextHighlight>
                {registration.email || "your-email@example.com"}
              </AuthInputTextHighlight>

              <OtpInput length={6} onChangeOtp={setOtp} />

              <AuthInputTextSmall>
                Didn&apos;t receive OTP?{" "}
                <AuthInputHighlightTextSmall>
                  Resend it
                </AuthInputHighlightTextSmall>{" "}
                in 01:59
              </AuthInputTextSmall>
            </VerifyAuthBody>

            <AuthButtons text={"Verify"} onClick={handleVerify} />
            <AuthRedirection
              text="Already have an account?"
              linkText="Login Now"
              linkHref="/login"
            />
          </VerifyContainer>
        );

      case 3:
        return (
          <Container>
            <AuthHeader>
              Set your <AuthHeaderHighlight>Password</AuthHeaderHighlight>
            </AuthHeader>

            <form
              onSubmit={passwordForm.handleSubmit(
                onPasswordSubmit,
                onPasswordError
              )}
              style={{ width: "100%" }}
            >
              <AuthBody>
                <AuthInputText>Password</AuthInputText>
                <Controller
                  control={passwordForm.control}
                  name="password"
                  render={({ field }) => (
                    <AuthInput
                      {...field}
                      isPassword
                      placeholder="Enter password"
                      passwordIcon={{
                        show: <AiOutlineEye size={20} />,
                        hide: <AiOutlineEyeInvisible size={20} />,
                      }}
                    />
                  )}
                />

                <AuthInputText>Confirm Password</AuthInputText>
                <Controller
                  control={passwordForm.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <AuthInput
                      {...field}
                      isPassword
                      placeholder="Confirm password"
                      passwordIcon={{
                        show: <AiOutlineEye size={20} />,
                        hide: <AiOutlineEyeInvisible size={20} />,
                      }}
                    />
                  )}
                />
              </AuthBody>

              <AuthButtons
                text={isSubmitting ? "Creating Account..." : "Continue"}
                type="submit"
                disabled={isSubmitting}
              />
            </form>

            <AuthRedirection
              text="Already have an account?"
              linkText="Login Now"
              linkHref="/login"
            />
          </Container>
        );

      default:
        return null;
    }
  };

  const renderCarouselImage = () => {
    if (currentStep === 2) {
      return (
        <ImageContainer>
          <VerifyBlurredColorBlobs />
          <Image
            src="/auth/laptop.svg"
            alt="Static Image Above Carousel"
            width={650}
            height={200}
            style={{
              position: "relative",
              zIndex: 2,
            }}
          />
        </ImageContainer>
      );
    }

    return (
      <ImageContainer>
        <BlurredColorBlobs />
        <StyledImage
          src="/auth/laptop.svg"
          alt="Static Image Above Carousel"
          width={650}
          height={200}
        />
      </ImageContainer>
    );
  };

  return (
    <PublicRoute>
      <MainWrapper>
        <AuthNavbar />
        <ContentWrapper>
          <FlexWrapper>
            <CarouselWrapper>
              {renderCarouselImage()}
              <AuthCarousel />
            </CarouselWrapper>

            <InputWrapper>{renderStep()}</InputWrapper>
          </FlexWrapper>
        </ContentWrapper>
      </MainWrapper>
    </PublicRoute>
  );
};

export default MultiStepRegisterPage;
