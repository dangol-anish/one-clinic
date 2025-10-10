"use client";

import React, { useEffect, useState } from "react";
import styled from "@emotion/styled";
import { MdOutlineLocalPhone } from "react-icons/md";
import { HiOutlineLocationMarker } from "react-icons/hi";
import Image from "next/image";
import CustomerPhoto from "@/public/dashboard/admin/bill/CustomerPhoto.svg";
import { IoMdFemale, IoMdMale } from "react-icons/io";
import { CiCalendar } from "react-icons/ci";
import { CiClock1 } from "react-icons/ci";
import Signature from "@/public/dashboard/admin/bill/Signature.svg";
import { AiOutlineExclamationCircle } from "react-icons/ai";
import { MdOutlineEmail } from "react-icons/md";
import { FaRegFilePdf } from "react-icons/fa";
import { TiPrinter } from "react-icons/ti";
import { useParams, useRouter } from "next/navigation";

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
  patientAge: number;
  patientGender: string;
  patientBloodGroup: string;
  transactionStatus: string;
  paymentType: string;
  note: string;
  subtotal: number;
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
  height: 70px;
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
  height: 200px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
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
  display: flex;
  flex-direction: column;
  gap: 0.5em;
`;
const TransactionId = styled.div``;
const TransactionStatus = styled.div`
  color: #22c55e;

  /* Caption */
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 16.8px */

  border-radius: 12px;
  background: #e9fff1;
  display: flex;
  padding: 4px 8px;
  justify-content: center;
  align-items: center;
  gap: 4px;
`;
const TransactionPaymentStatus = styled.div`
  color: var(--primary-004-aad, #004aad);

  /* Caption */
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 16.8px */

  display: flex;
  padding: 4px 8px;
  justify-content: center;
  align-items: center;
  gap: 4px;
  border-radius: 12px;
  background: var(--primary-light-e-6-edf-7, #e6edf7);
`;
const TreatmentMode = styled.div`
  color: var(--text-414146, #414146);
  text-align: center;

  font-size: 13.5px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;

  display: flex;
  width: 61.875px;
  padding: 5.622px 3.748px;
  justify-content: center;
  align-items: center;
  gap: 1.874px;
  border-radius: 3.748px;
  border: 1.125px solid #e9e9e9;
`;
const DateInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.2em;
`;

const TimeInfo = styled.div`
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

const ButtonContainer = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 1em;
`;
const ButtonLeft = styled.div`
  display: flex;
  gap: 1em;
`;
const ButtonRight = styled.div``;

const ButtonReturn = styled.div`
  background: var(--color-primary);
  border-radius: 12px;
  color: white;
  padding: 4px 32px;
`;

interface ButtonProps {
  variant?: "primary" | "secondary" | "outline";
}

const Button = styled.button<ButtonProps>`
  padding: 4px 12px;
  display: flex;
  align-items: center;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  text-align: center;
  transition: all 0.2s ease;
  color: #fff;
  text-align: center;
  gap: 0.5em;

  /* 14 semi medium */
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 19.6px */

  ${({ variant }) => {
    switch (variant) {
      case "primary":
        return `
          background: #8DDCE9;;
          color: white;
          border: none;
       
        `;
      case "secondary":
        return `
          background: var(--color-highlight);
          color: white;
          border: none;
       
        `;
      case "outline":
        return `
            background: var(--color-primary);
          color: white;
          border: none;
        `;
      default:
        return `
          background: #f8f9fa;
          color: #212529;
          border: 1px solid #ced4da;
        `;
    }
  }}
`;

import { getTransactionById } from "@/app/services/billingService";

// Client Component
export default function TransactionPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const handleReturn = () => router.back();
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTransaction = async () => {
      try {
        console.log("Fetching transaction with ID:", id); // Debug log

        const res = await getTransactionById(id);

        if (!res.data.success) {
          throw new Error(res.data.message || `HTTP error! status: ${res.status}`);
        }

        const data = res.data.data;
        console.log("Raw transaction data received:", data); // Debug log

        let items: TransactionItem[] = [];
        if (data.items && data.items.length > 0) {
          items = data.items.map((item: any) => ({
            name: item.serviceName,
            qty: item.quantity,
            price: parseFloat(item.unitPrice),
            tag: item.serviceType,
          }));
        } else if (data.serviceName) {
          items.push({
            name: data.serviceName,
            qty: data.quantity,
            price: parseFloat(data.unitPrice),
            tag: data.serviceType,
          });
        }

        const transformedTransaction: Transaction = {
          id: data.id,
          transactionId: data.transactionId,
          customer: data.patientName,
          date: new Date(data.transactionDate).toLocaleDateString(),
          time: new Date(data.transactionDate).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          totalCharge: parseFloat(data.totalAmountAfterEverything),
          discountAmount: parseFloat(data.discountAmount),
          collectionCharge: parseFloat(data.vatAmount),
          items: items,
          customerPhoto: CustomerPhoto, // placeholder
          patientAge: data.patientAge,
          patientGender: data.patientGender,
          patientBloodGroup: data.patientBloodGroup,
          transactionStatus: data.transactionStatus,
          paymentType: data.paymentType,
          note: data.note,
          subtotal: parseFloat(data.totalAmountBeforeDiscountVat),
        };

        console.log("Transformed transaction data:", transformedTransaction);
        setTransaction(transformedTransaction);
      } catch (err: any) {
        console.error("Error fetching transaction:", err);
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchTransaction();
    }
  }, [id]);

  if (loading) return <Loading>Loading transaction...</Loading>;
  if (error) return <ErrorMsg>Error: {error}</ErrorMsg>;
  if (!transaction) return <ErrorMsg>No transaction found.</ErrorMsg>;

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
                  {transaction.patientAge}{" "}
                  {transaction.patientGender === "male" ? <IoMdMale /> : <IoMdFemale />}{" "}
                  {transaction.patientBloodGroup}
                </PatientDetailsRow>
              </PatientDetails>
            </LeftContainer>
            <RightContainer>
              <Row>
                <TransactionId>ID: #{transaction.transactionId}</TransactionId>
                <TransactionStatus>{transaction.transactionStatus}</TransactionStatus>
                <TransactionPaymentStatus>{transaction.paymentType}</TransactionPaymentStatus>
                <TreatmentMode>At Clinic</TreatmentMode>
              </Row>
              <Row>
                <DateCalendarContainer>
                  <DateInfo>
                    <CiCalendar size={20} /> {transaction.date}
                  </DateInfo>
                  <TimeInfo>
                    <CiClock1 size={20} /> {transaction.time}
                  </TimeInfo>{" "}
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
              <div>Rs. {transaction.subtotal}</div>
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
                  {transaction.note}
                </NoteDesc>
              </NoteInnerContainer>
            </NoteContainer>
            <SignatureWrapper>
              <Image src={Signature} height={150} width={150} alt="Sign" />

              <SignatureContainer>Dr. Inflancer</SignatureContainer>
            </SignatureWrapper>
          </Row>
        </PrintWrapper>
        <ButtonContainer>
          <ButtonLeft>
            <Button variant="primary">
              <MdOutlineEmail />
              Email
            </Button>
            <Button variant="secondary">
              <FaRegFilePdf />
              PDF
            </Button>
            <Button variant="outline">
              <TiPrinter />
              Print
            </Button>
          </ButtonLeft>
          <ButtonRight>
            <ButtonReturn onClick={handleReturn}>Return</ButtonReturn>
          </ButtonRight>
        </ButtonContainer>
      </Container>
    </Wrapper>
  );
}
