import React from "react";
import styled from "@emotion/styled";
import Image from "next/image";
import PaymentContainer from "./PaymentContainerLeft";
import BankInfoContainer from "./BankInfoContainer";
import PaymentContainerLeft from "./PaymentContainerLeft";
import PaymentContainerRight from "./PaymentContainerRight";
import BannerContainer from "./BannerContainer";

const InnerLayout = styled.div`
  width: 90%;
  height: 300px;
  display: flex;
  gap: 1em;
`;

const LeftContainer = styled.div`
  width: 60%;
  display: flex;
  flex-direction: column;
  gap: 1em;
`;
const LeftContainerTop = styled.div`
  height: 50%;
  display: flex;
  width: 100%;
  gap: 1em;
`;
const LeftContainerBottom = styled.div`
  width: 100%;
  height: 50%;
`;

const RightContainer = styled.div`
  width: 40%;
`;

const TopContainer = () => {
  return (
    <InnerLayout>
      <LeftContainer>
        <LeftContainerTop>
          <PaymentContainerLeft text="Total Paid" amt="Rs. 3000" />
          <PaymentContainerRight text="Pending Payments" amt="Rs. 3000" />
        </LeftContainerTop>
        <LeftContainerBottom>
          <BankInfoContainer
            bankName="test"
            accountNumber="test"
            accountName="test"
          />
        </LeftContainerBottom>
      </LeftContainer>
      <RightContainer>
        <BannerContainer />
      </RightContainer>
    </InnerLayout>
  );
};

export default TopContainer;
