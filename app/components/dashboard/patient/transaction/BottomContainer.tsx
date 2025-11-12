import React from "react";
import styled from "@emotion/styled";
import SearchBar from "./SearchBar";
import TransactionItemContainer from "./TransactionItem";

const InnerLayout = styled.div`
  width: 90%;
  height: 500px;
  padding: 1em;
  display: flex;
  flex-direction: column;
  gap: 1em;
  border-radius: 16px;
  border: 1.2px solid var(--stroke);
  margin-bottom: 2em;
`;

const TitleRow = styled.div`
  color: #000;

  /* H2 */
  font-family: Urbanist;
  font-size: 28px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 39.2px */
`;
const FilterRow = styled.div`
  display: flex;
  justify-content: flex-end;
`;
const TransactionListRow = styled.div``;

const staticData = [
  {
    transactionId: "TXN123456",
    nameOfService: "General Consultation",
    dateOfAppointment: "2023-09-15",
    time: "10:30 AM",
    status: "PAID",
    typeOfService: "PROCEDURE",
    amountPaidForService: 50.0,
    imageOfService: null,
  },
  {
    transactionId: "TXN123457",
    nameOfService: "Blood Test",
    dateOfAppointment: "2023-09-16",
    time: "11:00 AM",
    status: "PENDING",
    typeOfService: "LAB_TEST",
    amountPaidForService: 30.0,
    imageOfService: null,
  },
];

const BottomContainer = () => {
  return (
    <InnerLayout>
      <TitleRow>Transaction</TitleRow>
      <FilterRow>
        <SearchBar />
      </FilterRow>
      <TransactionListRow>
        {staticData.map((item, index) => (
          <TransactionItemContainer
            key={index}
            transactionId={item.transactionId}
            nameOfService={item.nameOfService}
            dateOfAppointment={item.dateOfAppointment}
            time={item.time}
            status={item.status}
            typeOfService={item.typeOfService}
            amountPaidForService={item.amountPaidForService}
            imageOfService={item.imageOfService}
          />
        ))}
      </TransactionListRow>
    </InnerLayout>
  );
};

export default BottomContainer;
