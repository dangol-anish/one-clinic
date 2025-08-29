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
const WeekGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 10px;
`;

const DayCol = styled.div`
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  min-height: 180px;
  padding: 8px;
  display: flex;
  flex-direction: column;
`;

const ColHeader = styled.div<{ today?: boolean }>`
  font-weight: 700;
  font-size: 12px;
  margin-bottom: 8px;
  color: ${(p) => (p.today ? "#7C3AED" : "#0F172A")};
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
`;

const Small = styled.div`
  font-size: 12px;
  color: #64748b;
`;

const MoreIndicator = styled.div`
  font-size: 11px;
  color: #64748b;
  margin-top: 4px;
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
            <ColHeader today={isToday(d)}>{format(d, "EEE dd")}</ColHeader>
            {visible.length > 0 ? (
              visible.map((a) => (
                <Chip key={a.id}>
                  <b>{a.service}</b> • {format(parseISO(a.start), "hh:mm a")}
                </Chip>
              ))
            ) : (
              <Small>—</Small>
            )}
            {hiddenCount > 0 && (
              <MoreIndicator>+{hiddenCount} more</MoreIndicator>
            )}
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
