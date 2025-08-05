import React from "react";
import styled from "@emotion/styled";

const AuthButton = styled.div`
  background: var(--violet-linear);
  width: 100%;
  display: flex;
  justify-content: center;
  border-radius: 18px;
`;

const AuthButtonText = styled.div`
  font-size: 16px;
  color: white;
  padding: 10px 0;
`;

const AuthButtons = () => {
  return (
    <AuthButton>
      <AuthButtonText>Register</AuthButtonText>
    </AuthButton>
  );
};

export default AuthButtons;
