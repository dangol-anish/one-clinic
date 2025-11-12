import React from "react";
import styled from "@emotion/styled";

const BadgeContainer = styled.div`
  display: flex;
  width: 100px;
  height: 30px;
  padding: 4px 8px;
  justify-content: center;
  align-items: center;
  gap: 4px;
  border-radius: 16px;
  border: 1px solid var(--primary-263077, #263077);
  background: var(--bg-f-5-f-3-ff, #f5f3ff);
`;

const ServiceBadge = ({ serviceType }: { serviceType: string }) => {
  function textStyler(text: string) {
    if (text === "PROCEDURE") {
      return "Procedure";
    } else if (text === "LAB_TEST") {
      return "Lab Test";
    } else if (text === "PRODUCT") {
      return "Product";
    }
  }

  return <BadgeContainer>{textStyler(serviceType)}</BadgeContainer>;
};

export default ServiceBadge;
