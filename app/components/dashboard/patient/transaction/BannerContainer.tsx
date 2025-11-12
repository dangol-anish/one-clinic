import React from "react";
import styled from "@emotion/styled";
import BankerIcon from "@/public/dashboard/patient/transaction/BankerIcon.svg";
import Image from "next/image";

const InnerLayout = styled.div`
  height: 100%;
  width: 100%;

  border-radius: 12px;
  padding: 1em;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  border-radius: 18px;
  background: #edffe2;
`;

const TopContainer = styled.div`
  width: 100%;

  text-align: center;

  color: #69b117;
  text-align: center;

  /* H3 */
  font-family: Urbanist;
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 28px */
`;
const BottomLeftContainer = styled.div`
  width: 50%;
`;
const BottomRightContainer = styled.div`
  width: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  color: var(--Primary-Text, #342945);

  /* Small Text */
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 19.6px */
`;
const BottomContainer = styled.div`
  display: flex;

  width: 100%;
  height: 200px;
`;

const BannerContainer = () => {
  return (
    <InnerLayout>
      <TopContainer>Manage your Medical Payments</TopContainer>
      <BottomContainer>
        <BottomLeftContainer>
          <Image src={BankerIcon} alt="Banker Icon" height="210" />
        </BottomLeftContainer>
        <BottomRightContainer>
          All your care details, just a click away.
        </BottomRightContainer>
      </BottomContainer>
    </InnerLayout>
  );
};

export default BannerContainer;
