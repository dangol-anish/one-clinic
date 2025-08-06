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
import { useDispatch } from "react-redux";
import { setBasicInfo } from "../../../store/slices/registrationSlice";
import { useRouter } from "next/navigation";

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

const NepalFlag = styled.span`
  font-size: 20px;
  user-select: none;
`;

const AuthInputText = styled.div`
  font-size: 14px;
  color: var(--text);
`;

// === Types ===
interface RegisterFormValues {
  phone: string;
  email: string;
  clinicName: string;
}

// === Component ===

const RegisterPage: React.FC = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    defaultValues: {
      phone: "",
      email: "",
      clinicName: "",
    },
  });

  const onSubmit = (data: RegisterFormValues) => {
    dispatch(setBasicInfo(data));
    router.push("/verify"); // move user to next step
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
                Create an account to{" "}
                <AuthHeaderHighlight>Continue</AuthHeaderHighlight>
              </AuthHeader>

              <form onSubmit={handleSubmit(onSubmit)} style={{ width: "100%" }}>
                <AuthBody>
                  <AuthInputText>Mobile Number</AuthInputText>
                  <Controller
                    control={control}
                    name="phone"
                    rules={{ required: "Phone is required" }}
                    render={({ field }) => (
                      <AuthInput
                        {...field}
                        leftIcon={<NepalFlag>🇳🇵</NepalFlag>}
                        placeholder="Enter phone number"
                      />
                    )}
                  />

                  <AuthInputText>Email Address</AuthInputText>
                  <Controller
                    control={control}
                    name="email"
                    rules={{ required: "Email is required" }}
                    render={({ field }) => (
                      <AuthInput {...field} placeholder="Enter Email Address" />
                    )}
                  />

                  <AuthInputText>Your Clinic Name</AuthInputText>
                  <Controller
                    control={control}
                    name="clinicName"
                    rules={{ required: "Clinic name is required" }}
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
          </InputWrapper>
        </FlexWrapper>
      </ContentWrapper>
    </MainWrapper>
  );
};

export default RegisterPage;
