"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import styled from "@emotion/styled";
import { TooltipProps } from "recharts";
import { ReactNode } from "react";
import { TbCalendarClock } from "react-icons/tb";

interface ChartData {
  month: string;
  Procedures: number;
  Product: number;
  "Lab Test": number;
}

interface TooltipPayload {
  dataKey: string;
  value: number;
  color: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string | number;
}

interface StyledProps {
  color: string;
}

const data: ChartData[] = [
  { month: "Jan", Procedures: 22, Product: 8, "Lab Test": 25 },
  { month: "Feb", Procedures: 18, Product: 15, "Lab Test": 20 },
  { month: "Mar", Procedures: 15, Product: 5, "Lab Test": 18 },
  { month: "Apr", Procedures: 85, Product: 58, "Lab Test": 16 },
  { month: "May", Procedures: 25, Product: 55, "Lab Test": 12 },
  { month: "Jun", Procedures: 20, Product: 33, "Lab Test": 18 },
  { month: "Jul", Procedures: 18, Product: 38, "Lab Test": 20 },
  { month: "Aug", Procedures: 15, Product: 45, "Lab Test": 22 },
];

const ChartContainer = styled.div`
  width: 100%;
  height: 460px;
  background: #ffffff;
  padding: 24px;
  border-radius: 12px;

  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto",
    sans-serif;
`;

const ChartHeader = styled.div`
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`;

const LegendContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 12px;
`;

const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  color: #6b7280;
`;

const LegendDot = styled.span<StyledProps>`
  width: 8px;
  height: 8px;
  background: ${(props) => props.color};
  border-radius: 50%;
  display: inline-block;
`;

const ChartTitle = styled.h2`
  font-size: 18px;
  font-weight: 600;
  color: #374151;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;

  color: var(--Primary-Text, #342945);

  /* Button */
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 22.4px */
`;

const CalendarIcon = styled.span`
  border: 1px solid var(--stroke);
  border-radius: 8px;
  padding: 4px;
`;

const StyledResponsiveContainer = styled(ResponsiveContainer)`
  .recharts-tooltip-wrapper {
    .recharts-default-tooltip {
      background: white !important;
      border: 1px solid #e5e7eb !important;
      border-radius: 8px !important;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1) !important;
      font-size: 12px !important;
    }
  }

  .recharts-legend-wrapper {
    padding-top: 16px !important;

    .recharts-default-legend {
      .recharts-legend-item {
        font-size: 12px !important;
        color: #6b7280 !important;
      }
    }
  }

  .recharts-cartesian-axis-tick {
    font-size: 12px !important;
    fill: #6b7280 !important;
  }
`;

const TooltipContainer = styled.div`
  background: white;
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  font-size: 12px;
`;

const TooltipTitle = styled.p`
  margin: 0 0 8px 0;
  font-weight: 600;
  color: #374151;
`;

const TooltipItem = styled.p<StyledProps>`
  margin: 4px 0;
  color: ${(props) => props.color};
  display: flex;
  align-items: center;
  gap: 8px;
`;

const TooltipDot = styled.span<StyledProps>`
  width: 8px;
  height: 8px;
  background: ${(props) => props.color};
  border-radius: 50%;
  display: inline-block;
`;

const AppointmentsChart: React.FC = () => {
  const customTooltip = ({
    active,
    payload,
    label,
  }: CustomTooltipProps): ReactNode => {
    if (active && payload && payload.length) {
      return (
        <TooltipContainer>
          <TooltipTitle>{`${label}, 2025`}</TooltipTitle>
          {payload.map((entry: TooltipPayload, index: number) => (
            <TooltipItem key={index} color={entry.color}>
              <TooltipDot color={entry.color} />
              {`${entry.dataKey}: ${entry.value}`}
            </TooltipItem>
          ))}
        </TooltipContainer>
      );
    }
    return null;
  };

  return (
    <ChartContainer>
      <ChartHeader>
        <ChartTitle>
          <CalendarIcon>
            <TbCalendarClock />
          </CalendarIcon>
          Appointments Overview
        </ChartTitle>
        <LegendContainer>
          <LegendItem>
            <LegendDot color="#fbbf24" />
            Procedures
          </LegendItem>
          <LegendItem>
            <LegendDot color="#3b82f6" />
            Product
          </LegendItem>
          <LegendItem>
            <LegendDot color="#8b5cf6" />
            Lab Test
          </LegendItem>
        </LegendContainer>
      </ChartHeader>

      <StyledResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#f3f4f6"
            horizontal={true}
            vertical={false}
          />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "#6b7280" }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "#6b7280" }}
            domain={[0, 100]}
          />
          <Tooltip content={customTooltip} />

          {/* Sharp, straight lines with type="linear" */}
          <Line
            type="linear"
            dataKey="Procedures"
            stroke="#fbbf24"
            strokeWidth={2}
            connectNulls={false}
            dot={false} // disables all dots
            activeDot={false}
          />
          <Line
            type="linear"
            dataKey="Product"
            stroke="#3b82f6"
            strokeWidth={2}
            connectNulls={false}
            dot={false} // disables all dots
            activeDot={false}
          />
          <Line
            type="linear"
            dataKey="Lab Test"
            stroke="#8b5cf6"
            strokeWidth={2}
            connectNulls={false}
            dot={false} // disables all dots
            activeDot={false}
          />
        </LineChart>
      </StyledResponsiveContainer>
    </ChartContainer>
  );
};

export default AppointmentsChart;
