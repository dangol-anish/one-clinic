import React from "react";
import styled from "@emotion/styled";

import Image from "next/image";
import PigIcon from "@/public/dashboard/admin/transaction/Pig.svg";
import MoneyIcon from "@/public/dashboard/admin/transaction/MoneyIcon.svg";

const Container = styled.div`
  width: 100%;
  border-radius: 12px;
  display: flex;
  background: #e6f5fc;
`;

const ContainerLeft = styled.div`
  width: 40%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-left: 2em;
`;
const ContainerRight = styled.div`
  width: 60%;

  display: flex;

  align-items: center;
`;

const TextStatic = styled.div`
  color: var(--primary-263077, #263077);

  /* Body Text */
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 22.4px */
`;
const AmountDynamic = styled.div`
  color: var(--text-414146, #414146);

  /* H3 */
  font-family: Urbanist;
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 28px */
`;

interface PaymentContainerProps {
  text: string;
  amt: string;
}

const PaymentContainerLeft = ({ text, amt }: PaymentContainerProps) => {
  return (
    <Container>
      <ContainerLeft>
        <TextStatic>{text}</TextStatic>
        <AmountDynamic>{amt}</AmountDynamic>
      </ContainerLeft>
      <ContainerRight>
        <Image
          src={PigIcon}
          alt="payment"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </ContainerRight>
    </Container>
  );
};

export default PaymentContainerLeft;
