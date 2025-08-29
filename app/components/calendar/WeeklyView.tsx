"use client";
import React from "react";
import styled from "@emotion/styled";
import { addDays, startOfWeek, isToday, parseISO, format } from "date-fns";

/* ------------------------------- Types --------------------------------- */
export type Status = "Upcoming" | "Completed" | "Canceled";

export type Appointment = {
  id: string;
  service: string;
  start: string; // ISO
  status: Status;
};

/* ------------------------------- Styles -------------------------------- */

const ColHeader = styled.div<{ today?: boolean }>`
  font-weight: 700;
  font-size: 12px;
  margin-bottom: 8px;

  /* 14 semi medium */
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 500;
  line-height: 140%; /* 19.6px */
  color: ${(p) => (p.today ? "var(--color-highlight)" : "#d0cccc")};
  padding: 0 1em;
`;

const ColHeaderDay = styled.div<{ today?: boolean }>`
  font-weight: 400;
  font-size: 14px;
  margin-bottom: 8px;
  color: ${(p) => (p.today ? "var(--color-highlight)" : "#0F172A")};
  text-align: center;
  border-bottom: 1px solid var(--stroke);
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Chip = styled.div`
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 6px 8px;
  font-size: 12px;
  margin-bottom: 6px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin: 0 1em;
`;

const Small = styled.div`
  font-size: 11px;
  margin-top: 4px;
  color: var(--color-primary);
  background: var(--foundation);
  border: 1px solid var(--color-primary);
  padding: 2px 4px;
  border-radius: 8px;
  margin: 0 1em;

  display: flex;
  justify-content: center;
  align-items: center;
`;
const More = styled.div`
  font-size: 11px;
  margin-top: 2px;
  color: black;
  font-style: italic;
  text-align: right;
`;
const MoreIndicator = styled.div`
  font-size: 11px;
  color: #64748b;
  margin-top: auto; /* <-- push to bottom */
  padding: 0 1em;
  display: flex;
  justify-content: right;

  color: var(--text-secondary);
  font-style: italic;
  text-align: right;
`;

const AppointmentsContainer = styled.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  gap: 3em;
  padding-top: 1em;
`;

const WeekGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  border-left: 1px solid #e5e7eb;
  border-top: 1px solid #e5e7eb;
`;

const DayCol = styled.div`
  background: #fff;
  border-right: 1px solid #e5e7eb;
  border-bottom: 1px solid #e5e7eb;

  min-height: 500px;
  display: flex;
  flex-direction: column;
`;

/* ------------------------------- Component ---------------------------- */

interface WeeklyProps {
  anchor: Date;
  appointments: Appointment[];
  maxPerDay?: number; // default 3
}

export default function Weekly({
  anchor,
  appointments,
  maxPerDay = 3,
}: WeeklyProps) {
  const start = startOfWeek(anchor);
  const days = Array.from({ length: 7 }).map((_, i) => addDays(start, i));

  return (
    <WeekGrid>
      {days.map((d) => {
        const items = appointments.filter(
          (a) => new Date(a.start).toDateString() === d.toDateString()
        );
        const visible = items.slice(0, maxPerDay);
        const hiddenCount = items.length - visible.length;

        return (
          <DayCol key={d.toISOString()}>
            <ColHeaderDay today={isToday(d)}>{format(d, "EEE")}</ColHeaderDay>
            <ColHeader today={isToday(d)}>{format(d, "dd")}</ColHeader>

            <AppointmentsContainer>
              {visible.map((a) => (
                <Small key={a.id}>
                  {a.service} - {format(parseISO(a.start), "HH:mm")} AM
                </Small>
              ))}
              {hiddenCount > 0 && (
                <MoreIndicator>+{hiddenCount} more</MoreIndicator>
              )}
            </AppointmentsContainer>
          </DayCol>
        );
      })}
    </WeekGrid>
  );
}

/* ---------------------------- Example Usage ---------------------------- */

export const MOCK_WEEKLY_APPOINTMENTS: Appointment[] = [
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
      status: i % 3 === 0 ? "Canceled" : i % 2 === 0 ? "Upcoming" : "Completed",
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

/* Example wrapper */
export function WeeklyView() {
  const [anchor] = React.useState(new Date());
  return <Weekly anchor={anchor} appointments={MOCK_WEEKLY_APPOINTMENTS} />;
}
