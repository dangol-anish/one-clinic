"use client";
import React from "react";
import styled from "@emotion/styled";
import Image, { StaticImageData } from "next/image";
import IncreaseIcon from "@/public/dashboard/admin/bill/Increase.svg";
import CustomerPhoto from "@/public/dashboard/admin/bill/CustomerPhoto.svg";
import { AiOutlineSearch } from "react-icons/ai";

interface TransactionItem {
  name: string;
  qty: number;
  price: number;
  tag: "Product" | "Procedure" | "LabTest";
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
  min-height: 100vh;
  max-height: 100vh;
  background: white;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1em;

  border-radius: 20px;
  border: 1px solid var(--stroke);
  margin-bottom: 1em;
`;

const ModalHeader = styled.div`
  color: #000;

  /* H4 */
  font-family: Urbanist;
  font-size: 20px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 28px */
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
  height: 700px; /* fixed height, adjust as needed */
  overflow-y: auto; /* vertical scroll if content exceeds height */
`;

const TransactionItem = styled.div`
  padding: 0.8rem 0;
  border-radius: 12px;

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

const EarningsBadge = styled.div`
  background: var(--foundation);
  border: 1px solid var(--color-primary);
  color: var(--color-primary);
  display: flex;
  padding: 10px;
  justify-content: center;
  align-items: center;
  gap: 10px;
  border-radius: 12px;
`;

const SearchBarContainer = styled.div`
  display: flex;
  align-items: center;

  border: 1px solid var(--stroke);
  border-radius: 12px;

  width: 100%;
  max-width: 400px;
`;

const SearchInput = styled.input`
  flex: 1;
  border: none;
  outline: none;

  font-size: 14px;
  border-radius: 12px 0 0 12px;
  background: transparent;
`;

const SearchButton = styled.button`
  background: var(--color-primary);
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 0 12px 12px 0;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  height: 45px
  &:hover {
    opacity: 0.9;
  }
`;

const SearchIconWrapper = styled.div`
  display: flex;
  align-items: center;
  padding: 0 8px;
  color: #7e7e7e;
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

interface TransactionItem {
  name: string;
  qty: number;
  price: number;
  tag: "Product" | "Procedure" | "LabTest";
}

interface Transaction {
  id: number;
  transactionId: string;
  customerPhoto: string | StaticImageData;
  customer: string;
  date: string;
  time: string;
  totalCharge: number;
  discountAmount: number;
  collectionCharge: number;
  items: TransactionItem[];
}
const recentTransactions: Transaction[] = [
  {
    id: 1,
    transactionId: "#123456",
    customerPhoto: CustomerPhoto,
    customer: "John Doe",
    date: "Mon 3rd Feb 2025",
    time: "12:45 pm",
    totalCharge: 5000,
    discountAmount: 50,
    collectionCharge: 100,
    items: [
      { name: "Botox", qty: 1, price: 3000, tag: "Procedure" },
      { name: "Consultation", qty: 1, price: 2000, tag: "Product" },
    ],
  },
  {
    id: 2,
    transactionId: "#123457",
    customerPhoto: CustomerPhoto,
    customer: "Jane Smith",
    date: "Tue 4th Feb 2025",
    time: "10:30 am",
    totalCharge: 7000,
    discountAmount: 100,
    collectionCharge: 150,
    items: [{ name: "Blood Test", qty: 1, price: 3000, tag: "LabTest" }],
  },
  {
    id: 3,
    transactionId: "#123458",
    customerPhoto: CustomerPhoto,
    customer: "Michael Johnson",
    date: "Wed 5th Feb 2025",
    time: "2:15 pm",
    totalCharge: 4500,
    discountAmount: 0,
    collectionCharge: 50,
    items: [
      { name: "Vitamin Supplements", qty: 2, price: 2000, tag: "Product" },
      { name: "Consultation", qty: 1, price: 2500, tag: "Procedure" },
    ],
  },
  {
    id: 4,
    transactionId: "#123459",
    customerPhoto: CustomerPhoto,
    customer: "Emily Davis",
    date: "Thu 6th Feb 2025",
    time: "11:00 am",
    totalCharge: 6000,
    discountAmount: 200,
    collectionCharge: 100,
    items: [
      { name: "X-Ray", qty: 1, price: 3000, tag: "LabTest" },
      { name: "Facial Treatment", qty: 1, price: 3000, tag: "Procedure" },
    ],
  },
  {
    id: 5,
    transactionId: "#123460",
    customerPhoto: CustomerPhoto,
    customer: "David Wilson",
    date: "Fri 7th Feb 2025",
    time: "1:45 pm",
    totalCharge: 3500,
    discountAmount: 0,
    collectionCharge: 50,
    items: [
      { name: "Pain Relief Cream", qty: 1, price: 1500, tag: "Product" },
      { name: "Physiotherapy", qty: 1, price: 2000, tag: "Procedure" },
    ],
  },
  {
    id: 6,
    transactionId: "#123461",
    customerPhoto: CustomerPhoto,
    customer: "Sophia Martinez",
    date: "Sat 8th Feb 2025",
    time: "9:30 am",
    totalCharge: 8000,
    discountAmount: 150,
    collectionCharge: 200,
    items: [
      { name: "MRI Scan", qty: 1, price: 5000, tag: "LabTest" },
      { name: "Laser Treatment", qty: 1, price: 3000, tag: "Procedure" },
    ],
  },
  {
    id: 7,
    transactionId: "#123462",
    customerPhoto: CustomerPhoto,
    customer: "James Brown",
    date: "Sun 9th Feb 2025",
    time: "3:00 pm",
    totalCharge: 4000,
    discountAmount: 50,
    collectionCharge: 100,
    items: [
      { name: "Face Cream", qty: 2, price: 2000, tag: "Product" },
      { name: "Consultation", qty: 1, price: 2000, tag: "Procedure" },
    ],
  },
  {
    id: 8,
    transactionId: "#123463",
    customerPhoto: CustomerPhoto,
    customer: "Olivia Lee",
    date: "Mon 10th Feb 2025",
    time: "12:00 pm",
    totalCharge: 5500,
    discountAmount: 0,
    collectionCharge: 100,
    items: [
      { name: "Blood Test", qty: 1, price: 2500, tag: "LabTest" },
      { name: "Vitamin Supplements", qty: 1, price: 3000, tag: "Product" },
    ],
  },
  {
    id: 9,
    transactionId: "#123464",
    customerPhoto: CustomerPhoto,
    customer: "William Taylor",
    date: "Tue 11th Feb 2025",
    time: "4:30 pm",
    totalCharge: 3000,
    discountAmount: 0,
    collectionCharge: 50,
    items: [
      { name: "Consultation", qty: 1, price: 2000, tag: "Procedure" },
      { name: "Pain Relief Pills", qty: 2, price: 1000, tag: "Product" },
    ],
  },
  {
    id: 10,
    transactionId: "#123465",
    customerPhoto: CustomerPhoto,
    customer: "Emma White",
    date: "Wed 12th Feb 2025",
    time: "11:15 am",
    totalCharge: 7500,
    discountAmount: 200,
    collectionCharge: 150,
    items: [
      { name: "CT Scan", qty: 1, price: 5000, tag: "LabTest" },
      { name: "Skin Therapy", qty: 1, price: 2500, tag: "Procedure" },
    ],
  },
];

const Page = () => {
  return (
    <ModalContainer>
      <ModalHeader>
        <h2> Transactions</h2>
      </ModalHeader>
      <Row>
        <EarningsBadge>Earnings</EarningsBadge>
        <SearchBarContainer>
          <SearchIconWrapper>
            <AiOutlineSearch size={18} />
          </SearchIconWrapper>
          <SearchInput placeholder="Search for anything" />
          <SearchButton>Search</SearchButton>
        </SearchBarContainer>
      </Row>
      <TransactionList>
        {recentTransactions.map((t) => (
          <TransactionItem key={t.id}>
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
                <ImageContainer>
                  <Image
                    src={t.customerPhoto}
                    height={50}
                    width={50}
                    alt="photo"
                  />
                </ImageContainer>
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
  );
};

export default Page;
