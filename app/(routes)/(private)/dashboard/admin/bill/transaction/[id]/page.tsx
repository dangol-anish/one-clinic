"use client";

import React, { useEffect, useState } from "react";
import styled from "@emotion/styled";
import { MdOutlineLocalPhone } from "react-icons/md";
import { HiOutlineLocationMarker } from "react-icons/hi";
import Image from "next/image";
import CustomerPhoto from "@/public/dashboard/admin/bill/CustomerPhoto.svg";
import { IoMdFemale } from "react-icons/io";
import { CiCalendar } from "react-icons/ci";
import { CiClock1 } from "react-icons/ci";
import Signature from "@/public/dashboard/admin/bill/Signature.svg";
import { AiOutlineExclamationCircle } from "react-icons/ai";

interface Item {
  name: string;
  qty: number;
  price: number;
}

interface TransactionItem {
  name: string;
  qty: number;
  price: number;
  tag: "Product" | "Procedure" | "LabTest";
}

interface Transaction {
  id: number;
  transactionId: string;
  customerPhoto: any; // replace 'any' with the actual type of CustomerPhoto if available
  customer: string;
  date: string; // you can use Date type if you convert it to a Date object
  time: string;
  totalCharge: number;
  discountAmount: number;
  collectionCharge: number;
  items: TransactionItem[];
}

// Styled Components
const Wrapper = styled.div`
  padding: 2em;
  width: 100%;
  min-height: 100vh;
  background: var(--app-bg-f-3-f-8-ff, #f3f8ff);
  display: flex;
  justify-content: center;
`;

const Container = styled.div``;

const PrintWrapper = styled.div`
  background: white;
  width: 800px;
  padding: 28px;
`;

const Header = styled.h1`
  font-size: 2em;
  font-weight: 600;
  border-bottom: 1px solid var(--stroke);
  padding-bottom: 0.3em;
  display: flex;
  flex-direction: column;
  gap: 0.1em;
`;

const Row = styled.div`
  display: flex;
  gap: 0.3em;
  justify-content: space-between;
`;

const NoteContainer = styled.div`
  padding: 8px;
  margin-top: 1em;
  border-radius: 9px;
  background: #f6f6f6;
  gap: 0.5em;
  display: flex;
  align-items: center;
`;
const NoteInnerContainer = styled.div``;

const NoteColumn = styled.div``;

const NoteHeader = styled.div`
  color: var(--Primary-Text, #342945);

  /* Body Text */
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 22.4px */
`;
const NoteDesc = styled.div`
  color: var(--text-414146, #414146);

  /* Caption */
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 16.8px */
`;

const SignatureContainer = styled.div`
  border-top: 1px solid black;
  text-align: center;
`;

const SignatureWrapper = styled.div`
  margin-top: 1em;
`;

const RowContainer = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 1em 0;
`;
const RowLocation = styled.div`
  display: flex;
  gap: 0.3em;
`;
const InfoDetails = styled.div`
  display: flex;
  gap: 0.2em;
  color: var(--text-414146, #414146);
  text-align: center;

  /* Caption */
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 16.8px */
  display: flex;
  align-items: center;
`;
const HeadingText = styled.div`
  color: var(--Primary-Text, #342945);
  font-family: Urbanist;
  font-size: 36px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%;
  display: flex;
  gap: 0.2em;
`;
const HeadingTextHighlight = styled.div`
  color: var(--Highlight, #f59080);
  font-family: Urbanist;
  font-size: 36px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 50.4px */
`;

const InfoRow = styled.div`
  display: flex;
  gap: 2em;
  font-size: 1em;
  margin-bottom: 0.5em;
`;

const SectionTitle = styled.h2`
  font-size: 1.2em;
  font-weight: 500;
  margin: 1.5em 0 0.5em 0;
`;

const ItemTable = styled.div`
  width: 100%;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
  margin-top: 2em;
`;

const ItemsContainer = styled.div`
  min-height: 200px;
  max-height: 200px;
  overflow-y: auto;
`;

const ItemRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  padding: 16px 20px;
  align-items: center;
  font-size: 14px;
`;

const ItemHeader = styled(ItemRow)`
  font-weight: 600;
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;

  background: var(--Foundation-Yellow-yellow-200, #fff7f0);
  font-size: 14px;
  color: #333;
  padding: 8px 16px;
`;

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 16px;
  font-size: 14px;

  &.subtotal {
    font-weight: 500;
    border-bottom: 1px solid #e0e0e0;
  }

  &.total {
    font-weight: 600;
    font-size: 16px;
  }
`;

const Loading = styled.div`
  text-align: center;
  margin-top: 4em;
  font-size: 1.2em;
  color: #666;
`;

const ErrorMsg = styled.div`
  text-align: center;
  margin-top: 4em;
  font-size: 1.2em;
  color: red;
`;

const LeftContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1em;
`;
const ImageContainer = styled.div``;
const PatientDetails = styled.div``;
const PatientName = styled.div``;
const PatientDetailsRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5em;
`;
const RightContainer = styled.div`
  border: 1px solid var(--stroke);
  padding: 8px;
  border-radius: 8px;
`;
const TransactionId = styled.div``;
const TransactionStatus = styled.div``;
const TransactionPaymentStatus = styled.div``;
const TreatmentMode = styled.div``;
const Date = styled.div`
  display: flex;
  align-items: center;
  gap: 0.2em;
`;

const Time = styled.div`
  display: flex;
  align-items: center;
  gap: 0.2em;
`;
const DateCalendarContainer = styled.div`
  background: var(--color-secondary);
  padding: 8px;
  border-radius: 8px;
  display: flex;
  gap: 0.5em;
  color: var(--color-primary);
  padding: 4px;
`;

// Client Component
export default function TransactionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = React.use(params);
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTransaction = async () => {
      try {
        console.log("Fetching transaction with ID:", id); // Debug log

        const res = await fetch(`/api/transaction/${id}`);

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();
        console.log("Transaction data received:", data); // Debug log
        setTransaction(data);
      } catch (err: any) {
        console.error("Error fetching transaction:", err); // Debug log
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchTransaction();
  }, [id]);

  if (loading) return <Loading>Loading transaction...</Loading>;
  if (error) return <ErrorMsg>Error: {error}</ErrorMsg>;
  if (!transaction) return <ErrorMsg>No transaction found.</ErrorMsg>;

  // Calculate subtotal
  const subtotal = transaction.items.reduce(
    (sum, item) => sum + item.qty * item.price,
    0
  );

  return (
    <Wrapper>
      <Container>
        <PrintWrapper>
          <Header>
            <Row>
              <HeadingText>
                <HeadingTextHighlight>One</HeadingTextHighlight> Clinic.
              </HeadingText>
            </Row>
            <RowLocation>
              <InfoDetails>
                <MdOutlineLocalPhone size={20} />
                9876543210
              </InfoDetails>
              <InfoDetails>
                <HiOutlineLocationMarker size={20} />
                Gwarko, Lalitpur
              </InfoDetails>
            </RowLocation>
          </Header>
          <RowContainer>
            <LeftContainer>
              <ImageContainer>
                <Image src={CustomerPhoto} height={40} width={40} alt="Photo" />
              </ImageContainer>
              <PatientDetails>
                <PatientName>{transaction.customer}</PatientName>
                <PatientDetailsRow>
                  34 <IoMdFemale /> A+
                </PatientDetailsRow>
              </PatientDetails>
            </LeftContainer>
            <RightContainer>
              <Row>
                <TransactionId>ID: #{transaction.id}</TransactionId>
                <TransactionStatus>Completed</TransactionStatus>
                <TransactionPaymentStatus>Paid</TransactionPaymentStatus>
                <TreatmentMode>AtClinic</TreatmentMode>
              </Row>
              <Row>
                <DateCalendarContainer>
                  <Date>
                    <CiCalendar size={20} /> {transaction.date}
                  </Date>
                  <Time>
                    <CiClock1 size={20} /> {transaction.time}
                  </Time>{" "}
                </DateCalendarContainer>
              </Row>
            </RightContainer>
          </RowContainer>
          <ItemTable>
            <ItemHeader>
              <div>Prescription</div>
              <div>Qty</div>
              <div>Rate</div>
              <div>Amount</div>
            </ItemHeader>
            <ItemsContainer>
              {transaction.items.map((item, idx) => (
                <ItemRow key={idx}>
                  <div>{item.name}</div>
                  <div>{item.qty}</div>
                  <div>{item.price}</div>
                  <div>Rs. {item.qty * item.price}</div>
                </ItemRow>
              ))}
            </ItemsContainer>

            <SummaryRow className="subtotal">
              <div>Sub Total</div>
              <div>Rs. {subtotal}</div>
            </SummaryRow>

            <SummaryRow>
              <div>Collection Charge</div>
              <div>Rs. {transaction.collectionCharge}</div>
            </SummaryRow>

            <SummaryRow>
              <div>Discount Amount (Promo code applied)</div>
              <div>Rs. {transaction.discountAmount}</div>
            </SummaryRow>

            <SummaryRow className="total">
              <div>Total Amount</div>
              <div>Rs. {transaction.totalCharge}</div>
            </SummaryRow>
          </ItemTable>
          <Row>
            <NoteContainer>
              <NoteInnerContainer>
                <AiOutlineExclamationCircle size={20} />
              </NoteInnerContainer>
              <NoteInnerContainer>
                <NoteHeader>Note:</NoteHeader>
                <NoteDesc>
                  Lorem ipsum dolor sit amet consectetur. Iaculis diam vitae
                  egestas justo blandit sit in.
                </NoteDesc>
              </NoteInnerContainer>
            </NoteContainer>
            <SignatureWrapper>
              <Image src={Signature} height={150} width={150} alt="Sign" />

              <SignatureContainer>Dr. Inflancer</SignatureContainer>
            </SignatureWrapper>
          </Row>
        </PrintWrapper>
      </Container>
    </Wrapper>
  );
}
