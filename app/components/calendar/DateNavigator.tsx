import React from "react";
import styled from "@emotion/styled";
import {
  eachMonthOfInterval,
  eachDayOfInterval,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  endOfMonth,
  startOfYear,
  endOfYear,
} from "date-fns";

const COLORS = {
  purple: "#7C3AED",
  text: "#0F172A",
  subtext: "#64748B",
  border: "#E5E7EB",
  white: "#FFFFFF",
};

const NavWrapper = styled.div`
  background: ${COLORS.white};

  border-radius: 12px;
  padding-top: 12px;
  width: 100%;
`;

const MonthRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
`;

const MonthItem = styled.div<{ active?: boolean }>`
  font-size: 13px;
  font-weight: ${(p) => (p.active ? "700" : "500")};
  color: ${(p) => (p.active ? "var(--color-highlight)" : COLORS.subtext)};
  cursor: pointer;
`;

const DayRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
`;

const DayItem = styled.div<{ active?: boolean }>`
  flex: 1; // each day takes equal space
  min-width: 26px; // optional: ensure they don’t shrink too small
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  cursor: pointer;

  color: ${(p) => (p.active ? "var(--color-highlight)" : COLORS.text)};
`;

type Props = {
  anchor: Date;
  onChange: (d: Date) => void;
};

export default function DateNavigator({ anchor, onChange }: Props) {
  const months = eachMonthOfInterval({
    start: startOfYear(anchor),
    end: endOfYear(anchor),
  });

  const days = eachDayOfInterval({
    start: startOfMonth(anchor),
    end: endOfMonth(anchor),
  });

  return (
    <NavWrapper>
      <MonthRow>
        {months.map((m) => (
          <MonthItem
            key={m.toISOString()}
            active={isSameMonth(m, anchor)}
            onClick={() => onChange(m)}
          >
            {format(m, "MMM")}
          </MonthItem>
        ))}
      </MonthRow>

      <DayRow>
        {days.map((d) => (
          <DayItem
            key={d.toISOString()}
            active={isSameDay(d, anchor)}
            onClick={() => onChange(d)}
          >
            {format(d, "d")}
          </DayItem>
        ))}
      </DayRow>
    </NavWrapper>
  );
}
