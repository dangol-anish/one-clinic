"use client";
import React, { useEffect, useState } from "react";
import styled from "@emotion/styled";
import AuthInput from "@/app/components/auth/auth-inputs";
import AuthButtons from "@/app/components/auth/auth-buttons/AuthButtons";
import AuthRedirection from "@/app/components/auth/auth-redirection";
import AuthNavbar from "@/app/components/auth/auth-nav";
import AuthCarousel from "@/app/components/auth/auth-carousel/AuthCarousel";
import Image from "next/image";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import RememberMe from "@/app/components/auth/auth-remember-me";
import BlurredColorBlobs from "@/app/components/auth/blurred-color-blobs";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "@/app/form/authValidators"; // create this
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/app/store/store";
import { submitLogin } from "@/app/store/slices/loginSlice"; // create this
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import PublicRoute from "@/app/components/shared/public-route/PublicRoute";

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

// Wrapper for image + blurred background
const ImageBackgroundWrapper = styled.div`
  position: relative;
  width: 100%;
  height: auto;
  display: flex;
  justify-content: center;
  align-items: center;
`;

// Input side wrapper
const InputWrapper = styled.div`
  min-height: 90vh;

  background-color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 50%;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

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

const StyledForm = styled.form`
  width: 100%;
`;

// ============ Main Component ==============

const LoginPage: React.FC = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const loginState = useSelector((state: RootState) => state.login);
  const [rememberMe, setRememberMe] = useState(false);

  const { handleSubmit, control, setValue } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { phoneNumber: "", passwordHash: "" },
  });

  const onInvalid = (errors: any) => {
    Object.values(errors).forEach((err: any) => {
      if (err.message) {
        toast.error(err.message);
      }
    });
  };

  const onSubmit = async (data: {
    phoneNumber: string;
    passwordHash: string;
  }) => {
    try {
      const resultAction = await dispatch(
        submitLogin({
          ...data,
          host: window.location.hostname,
          userAgent: navigator.userAgent,
          deviceToken: undefined,
        })
      );

      if (submitLogin.fulfilled.match(resultAction)) {
        console.log("Success payload:", resultAction.payload);
        if (rememberMe) {
          localStorage.setItem("rememberedPhone", data.phoneNumber);
        } else {
          localStorage.removeItem("rememberedPhone");
        }

        toast.success("Login successful!");
        router.push("/dashboard/admin/home");
      } else {
        const errorMessage =
          (resultAction.payload as string) || "Login failed. Please try again.";
        toast.error(errorMessage);
      }
    } catch (err: any) {
      toast.error("An unexpected error occurred during login.");
    }
  };

  useEffect(() => {
    const rememberedPhone = localStorage.getItem("rememberedPhone");
    if (rememberedPhone) {
      setRememberMe(true); // checkbox should be checked
      setValue("phoneNumber", rememberedPhone); // pre-fill the input
    }
  }, [setValue]);

  return (
    <PublicRoute>
      <MainWrapper>
        <AuthNavbar />
        <ContentWrapper>
          <FlexWrapper>
            <CarouselWrapper>
              <ImageBackgroundWrapper>
                <BlurredColorBlobs />
                <Image
                  src="/auth/laptop.svg"
                  alt="Static Image Above Carousel"
                  width={650}
                  height={200}
                  style={{ position: "relative", zIndex: 1 }}
                />
              </ImageBackgroundWrapper>

              <AuthCarousel />
            </CarouselWrapper>

            <InputWrapper>
              <Container>
                <AuthHeader>
                  Login to your{" "}
                  <AuthHeaderHighlight>One Clinic</AuthHeaderHighlight> Account
                </AuthHeader>
                <StyledForm onSubmit={handleSubmit(onSubmit, onInvalid)}>
                  <AuthBody>
                    <AuthInputText>Mobile Number</AuthInputText>
                    <Controller
                      control={control}
                      name="phoneNumber"
                      render={({ field }) => (
                        <AuthInput
                          {...field}
                          leftIcon={<NepalFlag>🇳🇵</NepalFlag>}
                          placeholder="Enter phone number"
                        />
                      )}
                    />

                    <AuthInputText>Password</AuthInputText>
                    <Controller
                      control={control}
                      name="passwordHash"
                      render={({ field }) => (
                        <AuthInput
                          {...field}
                          isPassword
                          passwordIcon={{
                            show: <FaEye />,
                            hide: <FaEyeSlash />,
                          }}
                          placeholder="Enter your password"
                        />
                      )}
                    />
                    <RememberMe
                      checked={rememberMe}
                      onChange={() => setRememberMe(!rememberMe)}
                    />
                  </AuthBody>

                  <AuthButtons
                    text={
                      loginState.status === "loading"
                        ? "Logging in..."
                        : "Login"
                    }
                    type="submit"
                  />
                  <AuthRedirection
                    text="Don't have an account?"
                    linkText="Register Now"
                    linkHref="/register"
                  />
                </StyledForm>
              </Container>
            </InputWrapper>
          </FlexWrapper>
        </ContentWrapper>
      </MainWrapper>
    </PublicRoute>
  );
};

export default LoginPage;
