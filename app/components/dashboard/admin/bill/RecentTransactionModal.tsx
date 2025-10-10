"use client";
import React from "react";
import styled from "@emotion/styled";
import Image, { StaticImageData } from "next/image";
import IncreaseIcon from "@/public/dashboard/admin/bill/Increase.svg";

interface TransactionItem {
  name: string;
  qty: number;
  price: number;
  tag: string;
}

interface Transaction {
  id: number;
  transactionId: string;
  customerPhoto: string | StaticImageData; // replace 'any' with the actual type of CustomerPhoto if available
  customer: string;
  date: string; // you can use Date type if you convert it to a Date object
  time: string;
  totalCharge: number;
  discountAmount: number;
  collectionCharge: number;
  items: TransactionItem[];
}

interface Props {
  transactions: Transaction[];
  onClose: () => void;
  onSelectTransaction: (id: number) => void;
}

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContainer = styled.div`
  width: 600px;
  min-height: 480px;
  max-height: 60vh;
  background: white;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1em;

  border-radius: 20px;
  background: var(
    --Yellow-Linear,
    linear-gradient(245deg, #fff 0%, #fff8f1 97.81%)
  );
`;

const ModalHeader = styled.div`
  color: #000;

  /* Button */
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 22.4px */
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const CloseBtn = styled.button`
  border: none;
  background: none;
  font-size: 1.2rem;
  cursor: pointer;
  color: var(--text-secondary);
`;

const TransactionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 400px; /* fixed height, adjust as needed */
  overflow-y: auto; /* vertical scroll if content exceeds height */
`;

const TransactionItem = styled.div`
  padding: 0.8rem 1rem;
  border-radius: 12px;
  border: 1px solid #ddd;
  cursor: pointer;
  display: flex;
  flex-direction: column;

  background: white;

  &:hover {
    border-color: var(--color-primary);
    background: #f8f7fc;
  }
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;

  width: 100%;
`;

const TransactionId = styled.div`
  color: var(--Primary-Text, #342945);

  /* Small Text */
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 19.6px */
`;
const LeftContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5em;
`;
const Badges = styled.div`
  display: flex;
  gap: 1em;
`;
const Badge = styled.div`
  display: flex;
  width: 100px;
  height: 30px;
  padding: 4px 8px;
  justify-content: center;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  border-radius: 16px;
  border: 1px solid var(--primary-263077, #263077);
  background: var(--bg-f-5-f-3-ff, #f5f3ff);
  font-size: 14px;
`;
const RightContainer = styled.div`
  display: flex;
  align-items: center;
  color: var(--Primary-Text, #342945);
  text-align: right;

  /* H3 */
  font-family: Urbanist;
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 28px */
`;
const ImageContainer = styled.div``;
const PatientDetailContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5em;
`;
const PatientName = styled.div`
  color: var(--text-414146, #414146);

  /* Body Text */
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 22.4px */
`;
const PatientTimeDetails = styled.div`
  display: flex;
  color: var(--Sec-text, #8b8b8b);

  /* Small Text */
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 19.6px */
`;
const PatientDate = styled.div``;
const PatientTime = styled.div``;

const RecentTransactionModal = ({
  transactions,
  onClose,
  onSelectTransaction,
}: Props) => {
  console.log(transactions);
  return (
    <Overlay>
      <ModalContainer>
        <ModalHeader>
          <h2>Recent Transactions</h2>
          <CloseBtn onClick={onClose}>×</CloseBtn>
        </ModalHeader>
        <TransactionList>
          {transactions.map((t) => (
            <TransactionItem
              key={t.id}
              onClick={() => onSelectTransaction(t.id)}
            >
              <Row>
                <TransactionId>Transaction ID: {t.transactionId}</TransactionId>
                <Badges>
                  {t.items.map((item, index) => (
                    <Badge key={index}>{item.tag}</Badge>
                  ))}
                </Badges>
              </Row>
              <Row>
                <LeftContainer>
                  {/* <ImageContainer>
                    <Image
                      src={t.customerPhoto}
                      height={50}
                      width={50}
                      alt="photo"
                    />
                  </ImageContainer> */}
                  <PatientDetailContainer>
                    <PatientName>{t.customer}</PatientName>
                    <PatientTimeDetails>
                      <PatientDate>{t.date}</PatientDate>
                      <PatientTime>{t.time}</PatientTime>
                    </PatientTimeDetails>
                  </PatientDetailContainer>
                </LeftContainer>
                <RightContainer>
                  <Image
                    src={IncreaseIcon}
                    height={40}
                    width={40}
                    alt="Increase"
                  />
                  Rs. {t.totalCharge}
                </RightContainer>
              </Row>
            </TransactionItem>
          ))}
        </TransactionList>
      </ModalContainer>
    </Overlay>
  );
};

export default RecentTransactionModal;
