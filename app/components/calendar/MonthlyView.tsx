"use client";
import React from "react";
import styled from "@emotion/styled";
import {
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameMonth,
  isToday,
  parseISO,
  startOfMonth,
  startOfWeek,
  isValid,
} from "date-fns";

/* ----------------------------- Types & Mock ----------------------------- */
type Status =
  | "SCHEDULED"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED"
  | "RESCHEDULED"
  | "IN_PROGRESS";
type PaymentStatus = "PAID" | "UNPAID" | "PENDING";
type ServiceType = "PROCEDURE" | "LAB_TEST" | "PRODUCT";

export type Appointment = {
  id: number;
  date: string | null; // YYYY-MM-DD
  status: Status;
  paymentStatus: PaymentStatus;
  serviceType: ServiceType;
  patientName: string;
  doctorName: string | null;
  serviceName: string | null;
  serviceImage: string | null;
  estimatedDuration: string | number | null;
  price: number | null;
  timeSlot: string | null;
};

/* ----------------------------- Helpers ----------------------------- */
function isValidDate(dateString: string | null): boolean {
  if (!dateString || dateString === "1970-01-01") return false;
  const date = parseISO(dateString);
  return isValid(date);
}

function byDay(date: Date, list: Appointment[]) {
  return list.filter(
    (a) =>
      isValidDate(a.date) &&
      format(parseISO(a.date!), "yyyy-MM-dd") === format(date, "yyyy-MM-dd")
  );
}

/* -------------------------- Monthly Calendar -------------------------- */
export default function MonthlyCalendar({
  anchor = new Date(),
  appointments = [],
}: {
  anchor?: Date;
  appointments?: Appointment[];
}) {
  const monthStart = startOfMonth(anchor);
  const monthEnd = endOfMonth(anchor);
  const gridStart = startOfWeek(monthStart);
  const gridEnd = endOfWeek(monthEnd);
  const days = eachDayOfInterval({ start: gridStart, end: gridEnd });

  return (
    <CalendarWrapper>
      <WeekdayHeader />
      <MonthGrid>
        {days.map((d) => {
          const muted = !isSameMonth(d, anchor);
          const items = byDay(d, appointments);
          return (
            <MonthCell key={d.toISOString()} muted={muted} today={isToday(d)}>
              <CellDate>{format(d, "d")}</CellDate>
              {items.length > 0 ? (
                <>
                  {items.slice(0, 2).map((a) => (
                    <Small key={`${a.id}-${a.date}-${a.timeSlot}`}>
                      {a.serviceName || "Unknown Service"} -{" "}
                      {a.timeSlot ? a.timeSlot.substring(0, 5) : "All day"}
                    </Small>
                  ))}
                  {items.length > 2 && (
                    <More>+{items.length - 2} more appointments</More>
                  )}
                </>
              ) : (
                <EmptyDayMessage></EmptyDayMessage>
              )}
            </MonthCell>
          );
        })}
      </MonthGrid>
    </CalendarWrapper>
  );
}

/* ------------------------------- Styles ------------------------------- */
const COLORS = {
  purple: "#7C3AED",
  text: "#0F172A",
  subtext: "#64748B",
  border: "#E5E7EB",
  white: "#FFFFFF",
};

const CalendarWrapper = styled.div`
  border: 1px solid var(--stroke);
  width: 100%; /* take full width */
  display: block;
`;

const WeekHeader = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 1px; /* border thickness */
  background: var(--stroke); /* border color */
`;

const WeekLabel = styled.div`
  font-size: 14px;
  color: black;
  text-align: center;
  background: ${COLORS.white};
  padding: 6px 0;
  border-bottom: 1px solid var(--stroke);
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

function WeekdayHeader() {
  const labels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return (
    <WeekHeader>
      {labels.map((l) => (
        <WeekLabel key={l}>{l}</WeekLabel>
      ))}
    </WeekHeader>
  );
}

const MonthGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 1px;
  background: var(--stroke);
`;

const MonthCell = styled.div<{ muted?: boolean; today?: boolean }>`
  height: 110px;
  background: ${COLORS.white};
  padding: 8px;
  position: relative;
  color: ${(p) => (p.muted ? COLORS.subtext : COLORS.text)};
  outline: ${(p) => (p.today ? `2px solid var(--stroke)` : "none")};
  outline-offset: -2px;
`;

const CellDate = styled.div`
  font-size: 12px;
  text-align: right;
`;

const Small = styled.div`
  font-size: 11px;
  margin-top: 4px;
  color: var(--color-primary);
  background: var(--foundation);
  border: 1px solid var(--color-primary);
  padding: 2px 4px;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
`;
const More = styled.div`
  font-size: 11px;
  margin-top: 2px;
  color: var(--text-secondary);
  font-style: italic;
  text-align: right;
`;

const EmptyDayMessage = styled.div`
  font-size: 11px;
  margin-top: 4px;
  color: #ccc;
  text-align: center;
  font-style: italic;
`;
