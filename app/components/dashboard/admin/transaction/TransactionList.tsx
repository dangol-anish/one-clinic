"use client";
import React, { useEffect, useState } from "react";
import styled from "@emotion/styled";
import Image, { StaticImageData } from "next/image";
import IncreaseIcon from "@/public/dashboard/admin/bill/Increase.svg";
import CustomerPhoto from "@/public/dashboard/admin/bill/CustomerPhoto.svg";
import { AiOutlineSearch } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/app/store/store";
import { getTransactionSummary } from "@/app/services/billingService";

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

  /* Hide scrollbar for Chrome, Safari and Opera */
  &::-webkit-scrollbar {
    display: none;
  }

  /* Hide scrollbar for IE, Edge and Firefox */
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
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
  height: 45px;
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
const Page = () => {
  const dispatch = useDispatch();
  const clinicId = useSelector(
    (state: RootState) => state.clinic.clinic?.data.id
  );
  const [transactionSummaryData, setTransactionSummaryData] = useState<Transaction[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");

  const serviceTypeMap: Record<string, "Product" | "Procedure" | "LabTest"> = {
    PROCEDURE: "Procedure",
    PRODUCT: "Product",
    LAB_TEST: "LabTest",
  };

  useEffect(() => {
    const fetchSummary = async () => {
      if (clinicId) {
        try {
          const summaryResponse = await getTransactionSummary(
            clinicId.toString()
          );
          console.log("Transaction Summary Data:", summaryResponse);

          if (
            summaryResponse?.data?.success &&
            Array.isArray(summaryResponse.data.data)
          ) {
            const transformedData = summaryResponse.data.data.map(
              (summaryItem: any) => {
                const transactionDate = new Date(summaryItem.transactionDate);
                const date = transactionDate.toLocaleDateString();
                const time = transactionDate.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                });

                return {
                  id: summaryItem.transactionId, // Using transactionId as id
                  transactionId: summaryItem.transactionId,
                  customerPhoto: CustomerPhoto, // Placeholder image
                  customer: summaryItem.patientName,
                  date: date,
                  time: time,
                  totalCharge: parseFloat(summaryItem.totalPrice),
                  discountAmount: 0, // Not provided in summary, default to 0
                  collectionCharge: 0, // Not provided in summary, default to 0
                  items: summaryItem.serviceType
                    .split(", ")
                    .map((service: string) => ({
                      name: service,
                      qty: 1,
                      price: 0,
                      tag: serviceTypeMap[service.trim()] || "Product", // Default to Product if not found
                    })),
                };
              }
            );
            setTransactionSummaryData(transformedData);
          }
        } catch (error) {
          console.error("Error fetching transaction summary:", error);
        }
      } else {
        console.log("Clinic ID not found, cannot fetch transaction summary.");
      }
    };

    fetchSummary();
  }, [clinicId]);

  const filteredTransactions = transactionSummaryData.filter((transaction) => {
    const lowerCaseSearchTerm = searchTerm.toLowerCase();
    return (
      transaction.transactionId.toLowerCase().includes(lowerCaseSearchTerm) ||
      transaction.customer.toLowerCase().includes(lowerCaseSearchTerm)
    );
  });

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
          <SearchInput
            placeholder="Search by Transaction ID or Customer Name"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <SearchButton>Search</SearchButton>
        </SearchBarContainer>
      </Row>
      <TransactionList>
        {filteredTransactions.map((t) => (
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
