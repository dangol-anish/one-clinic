import React from "react";
import styled from "@emotion/styled";

const MainWrapper = styled.div`
  background: #fff;
  padding-top: 1rem;
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
`;

const CheckboxLabel = styled.label`
  display: flex;
  align-items: center;
  cursor: pointer;
  color: var(--text);
  input {
    margin-right: 0.5rem;
    accent-color: #7c61a5; /* Sets checkbox tick and background when checked */
  }
`;

const ForgotPassword = styled.a`
  color: #7c61a5;
  text-decoration: none;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

interface RememberMeProps {
  checked: boolean;
  onChange: () => void;
}

const RememberMe: React.FC<RememberMeProps> = ({ checked, onChange }) => {
  return (
    <MainWrapper>
      <Row>
        <CheckboxLabel>
          <input type="checkbox" checked={checked} onChange={onChange} />
          Remember Me
        </CheckboxLabel>
        <ForgotPassword href="#">Forgot Password?</ForgotPassword>
      </Row>
    </MainWrapper>
  );
};

export default RememberMe;
