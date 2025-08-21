import React from "react";
import styled from "@emotion/styled";
import Link from "next/link";

const Wrapper = styled.div`
  font-size: 14px;
  color: #555;
  margin-top: 16px;
  text-align: center;
`;

const StyledLink = styled(Link)`
  background: var(--violet-linear);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text; /* fallback for non-webkit browsers */
  text-decoration: none;
  margin-left: 5px;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

interface AuthRedirectionProps {
  text: string;
  linkText: string;
  linkHref: string;
}

const AuthRedirection: React.FC<AuthRedirectionProps> = ({
  text,
  linkText,
  linkHref,
}) => {
  return (
    <Wrapper>
      {text}
      <StyledLink href={linkHref}>{linkText}</StyledLink>
    </Wrapper>
  );
};

export default AuthRedirection;
