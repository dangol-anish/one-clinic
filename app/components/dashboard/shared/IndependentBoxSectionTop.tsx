import React from "react";
import styled from "@emotion/styled";
import Image from "next/image";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store/store";

// Keep the EXACT original imports
import ServiceOne from "@/public/dashboard/admin/service/ServiceOne.svg";
import ServiceTwo from "@/public/dashboard/admin/service/ServiceTwo.svg";
import ServiceThree from "@/public/dashboard/admin/service/ServiceThree.svg";
import ServiceFour from "@/public/dashboard/admin/service/ServiceFour.svg";
import ServiceFive from "@/public/dashboard/admin/service/ServiceFive.svg";
import ServiceSix from "@/public/dashboard/admin/service/ServiceSix.svg";

interface BoxSectionProps {
  width?: string;
  className?: string;
}

// Modified styled component for single row with equal width boxes
const BoxSection = styled.div<{ width?: string }>`
  display: grid;
  grid-template-columns: repeat(3, 1fr); // 3 equal columns
  gap: 1em;
  height: 150px; // reduced height since only one row
  width: ${({ width }) => width || "70%"};
  margin-bottom: 1em;
`;

const Box = styled.div`
  border: 1px solid var(--stroke);
  border-radius: 12px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const IconWrapper = styled.div`
  border: 1px solid black;
  border-radius: 8px;
  padding: 2px;
`;

const BoxWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2em;
`;

const BoxRowOne = styled.div`
  display: flex;
  justify-content: space-between;
`;

const BoxRowTwo = styled.div`
  font-weight: 600;
`;

const BoxRowThree = styled.div`
  display: flex;
  justify-content: end;
`;

const SeeMoreText = styled.div`
  border: 1px solid var(--color-primary);
  color: var(--color-primary);
  padding: 4px;
  border-radius: 12px;

  &:hover {
    border: 1px solid var(--color-primary);
    color: var(--color-white);
    background: var(--color-primary);
  }
`;

const AvailabilityText = styled.div`
  font-size: 16px;
  font-weight: 400;
`;

export interface DashboardStats {
  appointments: number;
  medicalTeam: number;
  patients: number;
  services: number;
  activeConsultations: number;
  activeLabTests: number;
}

export interface DashboardState {
  data: DashboardStats | null;
}

// Independent BoxSection component with single row layout
const IndependentBoxSectionTop: React.FC<BoxSectionProps> = ({
  width,
  className,
}) => {
  const { data: dashboardData } = useSelector(
    (state: RootState) => state.dashboard
  );

  // Only show first 3 services (top row only)
  const servicesList = [
    {
      icon: ServiceOne,
      number: dashboardData?.data?.appointments ?? 0,
      serviceName: "Total Appointment",
      href: "",
    },
    {
      icon: ServiceTwo,
      number: dashboardData?.data?.medicalTeam ?? 0,
      serviceName: "Total Doctors",
      href: "#",
    },
    {
      icon: ServiceThree,
      number: dashboardData?.data?.patients ?? 0,
      serviceName: "Total Patients",
      href: "#",
    },
  ];

  return (
    <BoxSection width={width} className={className}>
      {servicesList.map((service, index) => (
        <Box key={index}>
          <BoxWrapper>
            <BoxRowOne>
              <IconWrapper>
                <Image
                  src={service.icon}
                  height={24}
                  width={24}
                  alt="Service Icon"
                />
              </IconWrapper>
              <AvailabilityText>{service.number}</AvailabilityText>
            </BoxRowOne>
            <BoxRowTwo>{service.serviceName}</BoxRowTwo>
          </BoxWrapper>
          <BoxRowThree>
            <SeeMoreText>See More</SeeMoreText>
          </BoxRowThree>
        </Box>
      ))}
    </BoxSection>
  );
};

export default IndependentBoxSectionTop;
