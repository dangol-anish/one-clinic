"use client";
import React from "react";
import NotFoundImage from "@/public/NotFound.svg";
import styled from "@emotion/styled";
import Image from "next/image";
import { IoWarningOutline } from "react-icons/io5";
import { useRouter } from "next/navigation";

const Wrapper = styled.div`
  min-height: 100vh;
  background: white;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1em;
  justify-content: center;
  align-items: center;
`;
const Badge = styled.div`
  display: flex;
  padding: 3.041px 15.205px;
  align-items: center;
  gap: 8px;
  border-radius: 6.082px;
  background: var(--Error-Red-50, #fef2f2);
  color: var(--Error-Red-800, #991b1b);

  /* Small Text */
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 19.6px */
`;
const Header = styled.div`
  color: var(--Neutral-800, #191d23);
  text-align: center;

  /* H3 */
  font-family: Urbanist;
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 28px */
`;
const Description = styled.div`
  color: var(--Neutral-500, #64748b);
  text-align: center;

  /* Body Text */
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 22.4px */
`;
const Button = styled.div`
  display: flex;
  width: 180px;
  height: 40px;
  padding: 9.123px 18.246px;
  justify-content: center;
  align-items: center;
  gap: 6.082px;
  color: var(--Shades-White, #fff);
  text-align: center;
  border-radius: 38px;
  background: #7c61a5;

  /* Button */
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 22.4px */

  cursor: pointer;
`;

const page = () => {
  const router = useRouter();

  const goHome = () => {
    router.push("/dashboard/admin/home");
  };
  return (
    <Wrapper>
      <Container>
        <Image src={NotFoundImage} height={300} width={300} alt="Not Found" />
        <Badge>
          <IoWarningOutline /> 404 Error
        </Badge>
        <Header>Page not Found</Header>
        <Description>
          Sorry, the page you are looking for doesn’t exist or has been removed.
          Keep exploring out site:
        </Description>
        <Button onClick={goHome}>Go to Home</Button>
      </Container>
    </Wrapper>
  );
};

export default page;
