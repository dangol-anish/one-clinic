"use client";
import React from "react";
import styled from "@emotion/styled";
import Image from "next/image";

type Transaction = {
  id: number;
  date: string;
  customer: string;
  total: number;
};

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
  max-height: 80vh;
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  overflow-y: auto;
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const CloseBtn = styled.button`
  border: none;
  background: none;
  font-size: 1.2rem;
  cursor: pointer;
`;

const TransactionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const TransactionItem = styled.div`
  padding: 0.8rem 1rem;
  border-radius: 8px;
  border: 1px solid #ddd;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;

  &:hover {
    border-color: var(--color-primary);
    background: #f8f7fc;
  }
`;

const RecentTransactionModal = ({
  transactions,
  onClose,
  onSelectTransaction,
}: Props) => {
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
              <div>
                <strong>{t.customer}</strong>
                <div style={{ fontSize: "0.8rem", color: "#666" }}>
                  {t.date}
                </div>
              </div>
              <div>Rs {t.total.toLocaleString()}</div>
            </TransactionItem>
          ))}
        </TransactionList>
      </ModalContainer>
    </Overlay>
  );
};

export default RecentTransactionModal;
