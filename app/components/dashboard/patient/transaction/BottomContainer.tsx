import React from "react";
import styled from "@emotion/styled";
import SearchBar from "./SearchBar";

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

const BottomContainer = () => {
  return (
    <InnerLayout>
      {/* 3 rows */}
      <TitleRow>Transaction</TitleRow>
      <FilterRow>
        <SearchBar />
      </FilterRow>
      <TransactionListRow>c</TransactionListRow>
    </InnerLayout>
  );
};

export default BottomContainer;
