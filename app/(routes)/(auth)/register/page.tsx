"use client";
import React from "react";
import styled from "@emotion/styled";
import AuthInput from "@/app/components/shared/auth/auth-inputs";
import AuthButtons from "@/app/components/shared/auth/auth-buttons";
import AuthRedirection from "@/app/components/shared/auth/auth-redirection";

const Wrapper = styled.div`
  min-height: 100vh;
  background-color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Container = styled.div`
  box-shadow: 0 0 10px 0 #8e54e92e;
  max-height: 60vh;
  max-width: 90%;
  min-width: 70%;
  border-radius: 16px;
  padding: 24px;
  display: flex;
  align-items: center;
  flex-direction: column;

  @media (min-width: 1024px) {
    max-width: 50%;
    min-width: 30%;
  }
`;

const AuthHeader = styled.div`
  font-size: 24px;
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
`;

const RegisterPage = () => {
  return (
    <div>
      <Wrapper>
        <Container>
          <AuthHeader>
            Create an account to{" "}
            <AuthHeaderHighlight>Continue</AuthHeaderHighlight>
          </AuthHeader>

          <AuthBody>
            <AuthInputText>Mobile Number</AuthInputText>
            <AuthInput
              leftIcon={<NepalFlag>🇳🇵</NepalFlag>}
              placeholder="Enter phone number"
            />
            <AuthInputText>Email Address</AuthInputText>

            <AuthInput placeholder="Enter Email Address" />
            <AuthInputText>Your Clinic Name</AuthInputText>

            <AuthInput placeholder="Enter business name" />
          </AuthBody>
          <AuthButtons />
          <AuthRedirection
            text="Already have an account?"
            linkText="Login Now"
            linkHref="/login"
          />
        </Container>
      </Wrapper>
    </div>
  );
};

export default RegisterPage;
