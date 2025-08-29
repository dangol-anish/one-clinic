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
} from "date-fns";

/* ----------------------------- Types & Mock ----------------------------- */
type Status = "Upcoming" | "Completed" | "Canceled";

export type Appointment = {
  id: string;
  service: string;
  start: string; // ISO
  status: Status;
};

const MOCK_MONTHLY_APPOINTMENTS: Appointment[] = [
  // Today — 2 appointments
  {
    id: "m1",
    service: "Botox",
    start: new Date().toISOString(),
    status: "Upcoming",
  },
  {
    id: "m2",
    service: "Consult",
    start: new Date().toISOString(),
    status: "Completed",
  },

  // 3 days later — 12 appointments (overflow test)
  ...Array.from({ length: 12 }).map(
    (_, i): Appointment => ({
      id: `multi-${i + 1}`,
      service: `Consultation ${i + 1}`,
      start: new Date(
        new Date().setDate(new Date().getDate() + 3)
      ).toISOString(),
      status:
        i % 3 === 0
          ? ("Canceled" as const)
          : i % 2 === 0
          ? ("Upcoming" as const)
          : ("Completed" as const),
    })
  ),

  // 5 days later — 4 appointments
  ...(["Filler", "Checkup", "Laser", "Skin Care"] as const).map(
    (service, i): Appointment => ({
      id: `group-${i + 1}`,
      service,
      start: new Date(
        new Date().setDate(new Date().getDate() + 5)
      ).toISOString(),
      status: "Upcoming",
    })
  ),

  // A past date with 6 appointments
  ...Array.from({ length: 6 }).map(
    (_, i): Appointment => ({
      id: `past-${i + 1}`,
      service: `Follow-up ${i + 1}`,
      start: new Date(
        new Date().setDate(new Date().getDate() - 4)
      ).toISOString(),
      status: "Completed",
    })
  ),
];

/* ----------------------------- Helpers ----------------------------- */
function byDay(date: Date, list: Appointment[]) {
  return list.filter(
    (a) =>
      format(parseISO(a.start), "yyyy-MM-dd") === format(date, "yyyy-MM-dd")
  );
}

/* -------------------------- Monthly Calendar -------------------------- */
export default function MonthlyCalendar({
  anchor = new Date(),
  appointments = MOCK_MONTHLY_APPOINTMENTS,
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
              {items.slice(0, 2).map((a) => (
                <Small key={a.id}>
                  {a.service} - {format(parseISO(a.start), "HH:mm")} AM
                </Small>
              ))}
              {items.length > 2 && (
                <More>+{items.length - 2} more appointments</More>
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
  outline: ${(p) => (p.today ? `2px solid var(--color-primary)` : "none")};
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
