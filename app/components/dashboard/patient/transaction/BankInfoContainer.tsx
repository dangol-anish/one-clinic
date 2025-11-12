import React from "react";
import styled from "@emotion/styled";
import Image from "next/image";
import BankIcon from "@/public/dashboard/patient/transaction/BankIcon.svg";

const Container = styled.div`
  background: #fff0d2;
  width: 100%;
  height: 100%;
  border-radius: 12px;
  display: flex;
  align-items: center;
  padding: 1em;
  gap: 1em;
`;

const IconContainer = styled.div`
  background: #d9dcf9;
  height: 80px;
  width: 80px;
  border-radius: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`;
const InfoContainer = styled.div``;
const BankName = styled.div`
  color: var(--text-414146, #414146);

  /* 14 semi medium */
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 19.6px */
`;
const AccountNumber = styled.div`
  color: var(--text-414146, #414146);

  /* Caption */
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 16.8px */
`;
const AccountName = styled.div`
  color: var(--text-414146, #414146);

  /* Caption */
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 16.8px */
`;

interface BankInfoContainerProps {
  bankName: string;
  accountNumber: string;
  accountName: string;
}

const BankInfoContainer = ({
  bankName,
  accountNumber,
  accountName,
}: BankInfoContainerProps) => {
  return (
    <Container>
      <IconContainer>
        <Image src={BankIcon} alt="bank icon" height="50" width="50" />
      </IconContainer>
      <InfoContainer>
        <BankName>{bankName}</BankName>
        <AccountNumber>{accountNumber}</AccountNumber>
        <AccountName>{accountName}</AccountName>
      </InfoContainer>
    </Container>
  );
};

export default BankInfoContainer;
