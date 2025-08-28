"use client";

import React, { useEffect, useState } from "react";
import styled from "@emotion/styled";

interface Item {
  name: string;
  qty: number;
  price: number;
}

interface Transaction {
  id: number;
  customer: string;
  date: string;
  total: number;
  items: Item[];
}

// Styled Components
const Wrapper = styled.div`
  padding: 2rem;
  max-width: 900px;
  margin: 0 auto;
`;

const Header = styled.h1`
  font-size: 2rem;
  font-weight: 600;
  margin-bottom: 1rem;
`;

const InfoRow = styled.div`
  display: flex;
  gap: 2rem;
  font-size: 1rem;
  margin-bottom: 0.5rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.2rem;
  font-weight: 500;
  margin: 1.5rem 0 0.5rem 0;
`;

const ItemTable = styled.div`
  width: 100%;
  border-collapse: collapse;
`;

const ItemRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  padding: 0.8rem 1rem;
  border-bottom: 1px solid #eee;
  align-items: center;
  font-size: 0.95rem;

  &:nth-of-type(even) {
    background: #fafafa;
  }
`;

const ItemHeader = styled(ItemRow)`
  font-weight: 600;
  background: #f0f0f0;
`;

const TotalBox = styled.div`
  margin-top: 1rem;
  display: flex;
  justify-content: flex-end;
  font-size: 1.1rem;
  font-weight: 600;
`;

const Loading = styled.div`
  text-align: center;
  margin-top: 4rem;
  font-size: 1.2rem;
  color: #666;
`;

const ErrorMsg = styled.div`
  text-align: center;
  margin-top: 4rem;
  font-size: 1.2rem;
  color: red;
`;

// Client Component
export default function TransactionPage({
  params,
}: {
  params: { id: string };
}) {
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTransaction = async () => {
      try {
        console.log("Fetching transaction with ID:", params.id); // Debug log

        const res = await fetch(`/api/transaction/${params.id}`);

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
  }, [params.id]);

  if (loading) return <Loading>Loading transaction...</Loading>;
  if (error) return <ErrorMsg>Error: {error}</ErrorMsg>;
  if (!transaction) return <ErrorMsg>No transaction found.</ErrorMsg>;

  return (
    <Wrapper>
      <Header>Transaction #{transaction.id}</Header>

      <InfoRow>
        <div>Customer: {transaction.customer}</div>
        <div>Date: {transaction.date}</div>
      </InfoRow>

      <SectionTitle>Items</SectionTitle>
      <ItemTable>
        <ItemHeader>
          <div>Item</div>
          <div>Qty</div>
          <div>Unit Price</div>
          <div>Amount</div>
        </ItemHeader>
        {transaction.items.map((item, idx) => (
          <ItemRow key={idx}>
            <div>{item.name}</div>
            <div>{item.qty}</div>
            <div>Rs {item.price}</div>
            <div>Rs {item.qty * item.price}</div>
          </ItemRow>
        ))}
      </ItemTable>

      <TotalBox>Total: Rs {transaction.total}</TotalBox>
    </Wrapper>
  );
}
