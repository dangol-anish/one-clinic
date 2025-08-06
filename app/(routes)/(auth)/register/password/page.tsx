"use client";

import React from "react";
import styled from "@emotion/styled";
import { useForm, Controller } from "react-hook-form";
import AuthInput from "@/app/components/shared/auth/auth-inputs";
import AuthButtons from "@/app/components/shared/auth/auth-buttons";
import AuthRedirection from "@/app/components/shared/auth/auth-redirection";
import AuthNavbar from "@/app/components/shared/auth/auth-nav";
import AuthCarousel from "@/app/components/shared/auth/auth-carousel";
import Image from "next/image";
import BlurredColorBlobs from "@/app/components/shared/blurred-color-blobs";
import { useDispatch, useSelector } from "react-redux";
import { setPassword } from "../../../../store/slices/registrationSlice";
import { useRouter } from "next/navigation";
import { RootState } from "../../../../store/store"; // Adjust path as needed
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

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
  gap: 24px;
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

const AuthInputText = styled.div`
  font-size: 14px;
  color: var(--text);
`;

// === Types ===
interface PasswordFormValues {
  password: string;
  confirmPassword: string;
}

// === Component ===

const PasswordPage: React.FC = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const registration = useSelector((state: RootState) => state.registration);

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<PasswordFormValues>({
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const passwordValue = watch("password");

  const onSubmit = (data: PasswordFormValues) => {
    if (data.password !== data.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    dispatch(setPassword(data.password));

    const fullData = {
      ...registration,
      password: data.password,
    };

    console.log("Full registration data:", fullData);

    router.push("/dashboard");
  };

  return (
    <MainWrapper>
      <AuthNavbar />
      <ContentWrapper>
        <FlexWrapper>
          <CarouselWrapper>
            <ImageContainer>
              <BlurredColorBlobs />
              <StyledImage
                src="/auth/auth-carousel1.png"
                alt="Static Image Above Carousel"
                width={500}
                height={200}
              />
            </ImageContainer>

            <AuthCarousel />
          </CarouselWrapper>

          <InputWrapper>
            <Container>
              <AuthHeader>
                Set your <AuthHeaderHighlight>Password</AuthHeaderHighlight>
              </AuthHeader>

              <form onSubmit={handleSubmit(onSubmit)} style={{ width: "100%" }}>
                <AuthBody>
                  <AuthInputText>Password</AuthInputText>
                  <Controller
                    control={control}
                    name="password"
                    rules={{ required: "Password is required" }}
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
                  {errors.password && (
                    <div style={{ color: "red", fontSize: "12px" }}>
                      {errors.password.message}
                    </div>
                  )}

                  <AuthInputText>Confirm Password</AuthInputText>
                  <Controller
                    control={control}
                    name="confirmPassword"
                    rules={{ required: "Confirm your password" }}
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
                  {errors.confirmPassword && (
                    <div style={{ color: "red", fontSize: "12px" }}>
                      {errors.confirmPassword.message}
                    </div>
                  )}
                </AuthBody>

                <AuthButtons text="Continue" type="submit" />
              </form>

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

export default PasswordPage;
