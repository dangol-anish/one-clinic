import React from "react";
import styled from "@emotion/styled";
import ServiceBadge from "./ServiceBadge";
import Image from "next/image";
import DownIcon from "@/public/dashboard/patient/transaction/Down.svg";

const TransactionItemContainer = styled.div`
  padding: 0.5em;
`;

const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
const BottomRow = styled.div`
  display: flex;
  gap: 1em;
  height: 80px;
  justify-content: space-between;
  align-items: center;
`;

const LeftPart = styled.div`
  display: flex;
  gap: 1em;
  align-items: center;
`;
const AmountPaid = styled.div`
  color: var(--Primary-Text, #342945);
  text-align: right;

  font-size: 20px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;

  display: flex;
  align-items: center;
  gap: 1em;
  justify-content: center;
`;
const TopLeftContainer = styled.div`
  color: var(--Primary-Text, #342945);

  /* Small Text */
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 19.6px */
`;
const TopRightContainer = styled.div``;
const ImageContainer = styled.div``;
const GreyCircle = styled.div`
  width: 50px; /* Example size */
  height: 50px; /* Example size */
  border-radius: 50%;
  background-color: grey;
`;
const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2em;
`;
const PriceContainer = styled.div`
  width: 60%;
  background: pink;

  color: red;
  border-radius: 12px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 14px;
`;
const ServiceText = styled.div`
  color: var(--text-414146, #414146);

  /* Button */
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 22.4px */
`;
const DateText = styled.div`
  color: var(--Sec-text, #8b8b8b);

  /* Small Text */
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 19.6px */
`;

interface TransactionItemProps {
  transactionId: string;
  nameOfService: string;
  dateOfAppointment: string;
  time: string;
  status: string;
  typeOfService: string;
  amountPaidForService: number;
  imageOfService: string | null;
}

const TransactionItem = ({
  transactionId,
  nameOfService,
  dateOfAppointment,
  time,
  status,
  typeOfService,
  amountPaidForService,
  imageOfService,
}: TransactionItemProps) => {
  return (
    <TransactionItemContainer>
      <TopRow>
        <TopLeftContainer>{transactionId}a</TopLeftContainer>
        <TopRightContainer>
          <ServiceBadge serviceType={typeOfService} />
        </TopRightContainer>
      </TopRow>
      <BottomRow>
        <LeftPart>
          <ImageContainer>
            {imageOfService ? (
              <Image src={imageOfService} alt="Image" width={50} height={50} />
            ) : (
              <GreyCircle />
            )}
          </ImageContainer>
          <TextContainer>
            <ServiceText>{nameOfService}</ServiceText>
            <DateText>
              {" "}
              {dateOfAppointment} @ {time}
            </DateText>

            <PriceContainer>{status}</PriceContainer>
          </TextContainer>
        </LeftPart>
        <AmountPaid>
          <Image src={DownIcon} alt="" />
          Rs. {amountPaidForService}
        </AmountPaid>
      </BottomRow>
    </TransactionItemContainer>
  );
};

export default TransactionItem;
