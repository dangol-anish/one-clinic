import React from "react";
import styled from "@emotion/styled";

const Container = styled.div`
  background: yellow;
  width: 100%;
  height: 100%;
  border-radius: 12px;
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
  return <Container>ContainernkInfoContainer</Container>;
};

export default BankInfoContainer;
