import React from "react";
import styled from "@emotion/styled";

const InnerLayout = styled.div`
  background: green;
  width: 90%;
  height: 500px;
`;

const BottomContainer = () => {
  return <InnerLayout>InnerLayout</InnerLayout>;
};

export default BottomContainer;
