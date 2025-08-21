import styled from "@emotion/styled";
import React from "react";

type Variant = "full" | "outline";

interface FeatureBadgeProps {
  variant?: Variant;
  text?: string;
  onClick?: () => void;
}

const variantStyles: Record<Variant, string> = {
  full: `
    background: var(--violet-linear);
    padding: 8px 12px;
    border-radius: 20px;
    font-weight: 600;
    color: white;
  `,
  outline: `
    border: 1.5px solid var(--primary-color);
    padding: 8px 12px;
    border-radius: 20px;
    font-weight: 600;
    color: var(--primary-color);
  `,
};

const Badge = styled.div<{ variant: Variant }>`
  ${(props) => variantStyles[props.variant]}

  @media (max-width: 900px) {
    display: none;
  }
`;

const FeatureBadge: React.FC<FeatureBadgeProps> = ({
  variant = "full",
  text = "+2500 Appointment",
  onClick,
}) => {
  return (
    <Badge variant={variant} onClick={onClick} style={{ cursor: "pointer" }}>
      {text}
    </Badge>
  );
};

export default FeatureBadge;
