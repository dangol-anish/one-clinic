"use client";
import React, { useMemo, useState } from "react";
import styled from "@emotion/styled";
import {
  addDays,
  addMonths,
  addWeeks,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  getDay,
  isSameDay,
  isSameMonth,
  isToday,
  parseISO,
  set,
  startOfDay,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import DateNavigator from "./DateNavigator";

/* ----------------------------- Types & Mock ----------------------------- */

type Status = "Upcoming" | "Completed" | "Canceled";
export type Appointment = {
  id: string;
  patient: string;
  service: string;
  doctor: string;
  start: string; // ISO
  end: string; // ISO
  status: Status;
};

const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: "a1",
    patient: "Patient Name",
    service: "Botox",
    doctor: "Dr. Cameron Williamson",
    start: toISO(set(new Date(), { hours: 9, minutes: 0 })),
    end: toISO(set(new Date(), { hours: 9, minutes: 30 })),
    status: "Upcoming",
  },
  {
    id: "a2",
    patient: "Patient Name",
    service: "Botox",
    doctor: "Dr. Cameron Williamson",
    start: toISO(set(new Date(), { hours: 13, minutes: 0 })),
    end: toISO(set(new Date(), { hours: 13, minutes: 30 })),
    status: "Completed",
  },
  {
    id: "a3",
    patient: "Patient Name",
    service: "Botox",
    doctor: "Dr. Cameron Williamson",
    start: toISO(set(new Date(), { hours: 15, minutes: 0 })),
    end: toISO(set(new Date(), { hours: 15, minutes: 30 })),
    status: "Upcoming",
  },
  // sprinkle some across the week
  {
    id: "a4",
    patient: "Patient Name",
    service: "Filler",
    doctor: "Dr. Cameron Williamson",
    start: toISO(addDays(set(new Date(), { hours: 10, minutes: 30 }), 2)),
    end: toISO(addDays(set(new Date(), { hours: 11, minutes: 0 }), 2)),
    status: "Upcoming",
  },
  {
    id: "a5",
    patient: "Patient Name",
    service: "Consult",
    doctor: "Dr. Cameron Williamson",
    start: toISO(addDays(set(new Date(), { hours: 16, minutes: 0 }), 4)),
    end: toISO(addDays(set(new Date(), { hours: 16, minutes: 30 }), 4)),
    status: "Canceled",
  },
];

type View = "daily" | "weekly" | "monthly";

/* --------------------------------- UI ---------------------------------- */

const COLORS = {
  purple: "#7C3AED",
  purpleSoft: "#F3E8FF",
  text: "#0F172A",
  subtext: "#64748B",
  border: "#E5E7EB",
  bg: "#FAFAFB",
  white: "#FFFFFF",
  greenSoft: "#DCFCE7",
  greenText: "#166534",
  blueSoft: "#DBEAFE",
  blueText: "#1D4ED8",
  redSoft: "#FEE2E2",
  redText: "#B91C1C",
};

const Wrapper = styled.div`
  width: 100%;
  background: ${COLORS.bg};
  border: 1px solid ${COLORS.border};
  border-radius: 16px;
  padding: 16px;
`;

const TopBar = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
`;

const LeftCluster = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const TopCluster = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 18px;
  color: ${COLORS.text};
  font-weight: 700;
`;

const CalendarPill = styled.div`
  padding: 6px 10px;
  background: ${COLORS.white};
  border: 1px solid ${COLORS.border};
  border-radius: 10px;
  font-size: 12px;
  color: ${COLORS.subtext};
`;

const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Btn = styled.button<{ variant?: "primary" | "ghost" }>`
  appearance: none;
  border: 1px solid
    ${(p) => (p.variant === "primary" ? COLORS.purple : COLORS.border)};
  background: ${(p) =>
    p.variant === "primary" ? COLORS.purple : COLORS.white};
  color: ${(p) => (p.variant === "primary" ? "#fff" : COLORS.text)};
  border-radius: 10px;
  padding: 8px 12px;
  font-size: 12px;
  cursor: pointer;
  transition: 120ms ease;
  &:hover {
    filter: brightness(0.98);
  }
`;

const Segmented = styled.div`
  display: inline-flex;
  background: ${COLORS.white};
  border: 1px solid ${COLORS.border};
  border-radius: 10px;
  overflow: hidden;
`;

const SegBtn = styled.button<{ active?: boolean }>`
  border: none;
  background: ${(p) => (p.active ? COLORS.purple : "transparent")};
  color: ${(p) => (p.active ? "#fff" : COLORS.text)};
  padding: 8px 12px;
  font-size: 12px;
  cursor: pointer;
  &:not(:last-of-type) {
    border-right: 1px solid ${COLORS.border};
  }
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid ${COLORS.border};
  margin: 12px -16px 16px;
`;

/* Daily styles */
const DayContainer = styled.div`
  display: grid;
  grid-template-columns: 56px 1fr;
  gap: 16px;
`;

const DayTimeline = styled.div`
  position: relative;
  padding-top: 6px;
`;

const TimeTick = styled.div`
  height: 60px;
  position: relative;
  &:not(:last-of-type)::after {
    content: "";
    position: absolute;
    left: 22px;
    top: 0;
    bottom: 0;
    width: 2px;
    background: ${COLORS.border};
  }
`;

const TimeLabel = styled.div`
  font-size: 10px;
  color: ${COLORS.subtext};
  text-align: right;
  padding-right: 10px;
`;

const DayList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Card = styled.div`
  background: ${COLORS.white};
  border: 1px solid ${COLORS.border};
  border-radius: 14px;
  padding: 12px;
  display: grid;
  grid-template-columns: 40px 1fr auto;
  gap: 10px;
  align-items: center;
  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.04);
`;

const Avatar = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 999px;
  background: ${COLORS.purpleSoft};
`;

const CardMain = styled.div`
  display: grid;
  gap: 4px;
`;

const Small = styled.div`
  font-size: 12px;
  color: ${COLORS.subtext};
`;

const Strong = styled.div`
  font-size: 14px;
  font-weight: 700;
  color: ${COLORS.text};
`;

const Badge = styled.span<{ status: Status }>`
  justify-self: end;
  font-size: 11px;
  font-weight: 700;
  padding: 6px 8px;
  border-radius: 8px;
  background: ${(p) =>
    p.status === "Upcoming"
      ? COLORS.blueSoft
      : p.status === "Completed"
      ? COLORS.greenSoft
      : COLORS.redSoft};
  color: ${(p) =>
    p.status === "Upcoming"
      ? COLORS.blueText
      : p.status === "Completed"
      ? COLORS.greenText
      : COLORS.redText};
  border: 1px solid ${COLORS.border};
`;

/* Weekly */
const WeekGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 10px;
`;

const DayCol = styled.div`
  background: ${COLORS.white};
  border: 1px solid ${COLORS.border};
  border-radius: 12px;
  min-height: 180px;
  padding: 8px;
`;

const ColHeader = styled.div<{ today?: boolean }>`
  font-weight: 700;
  font-size: 12px;
  margin-bottom: 8px;
  color: ${(p) => (p.today ? COLORS.purple : COLORS.text)};
`;

const Chip = styled.div`
  border: 1px solid ${COLORS.border};
  border-radius: 8px;
  padding: 6px 8px;
  font-size: 12px;
  margin-bottom: 6px;
`;

/* Monthly */
const MonthGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 6px;
`;

const MonthCell = styled.div<{ muted?: boolean; today?: boolean }>`
  height: 92px;
  background: ${COLORS.white};
  border: 1px solid ${COLORS.border};
  border-radius: 10px;
  padding: 8px;
  position: relative;
  color: ${(p) => (p.muted ? COLORS.subtext : COLORS.text)};
  outline: ${(p) => (p.today ? `2px solid ${COLORS.purple}` : "none")};
  outline-offset: -2px;
`;

const CellDate = styled.div`
  font-size: 12px;
  text-align: right;
`;

/* ------------------------------- Helpers -------------------------------- */

function toISO(d: Date) {
  return new Date(d).toISOString();
}

function byDay(date: Date, list: Appointment[]) {
  return list.filter((a) => isSameDay(parseISO(a.start), date));
}

function formatRange(a: Appointment) {
  const s = parseISO(a.start);
  const e = parseISO(a.end);
  return `${format(s, "hh:mm a")} – ${format(e, "hh:mm a")}`;
}

/* ---------------------------- Main Component ---------------------------- */

export default function ClinicCalendar({
  initialView = "weekly",
  appointments = MOCK_APPOINTMENTS,
}: {
  initialView?: View;
  appointments?: Appointment[];
}) {
  const [view, setView] = useState<View>(initialView);
  const [anchor, setAnchor] = useState<Date>(startOfDay(new Date()));

  const title = useMemo(() => {
    if (view === "daily") return format(anchor, "MMMM d, yyyy");
    if (view === "weekly") {
      const s = startOfWeek(anchor);
      const e = endOfWeek(anchor);
      return `${format(s, "MMM d")} – ${format(e, "MMM d, yyyy")}`;
    }
    return format(anchor, "MMMM yyyy");
  }, [view, anchor]);

  const goPrev = () => {
    if (view === "daily") setAnchor(addDays(anchor, -1));
    if (view === "weekly") setAnchor(addWeeks(anchor, -1));
    if (view === "monthly") setAnchor(addMonths(anchor, -1));
  };
  const goNext = () => {
    if (view === "daily") setAnchor(addDays(anchor, 1));
    if (view === "weekly") setAnchor(addWeeks(anchor, 1));
    if (view === "monthly") setAnchor(addMonths(anchor, 1));
  };
  const goToday = () => setAnchor(startOfDay(new Date()));
  const [date, setDate] = useState(new Date());

  return (
    <Wrapper>
      <TopBar>
        <TopCluster>
          <LeftCluster>
            <Title>Calendar</Title>
            <CalendarPill>{title}</CalendarPill>
          </LeftCluster>

          <Controls>
            <Btn onClick={goPrev}>◀</Btn>
            <Btn onClick={goToday}>Today</Btn>
            <Btn onClick={goNext}>▶</Btn>

            <Segmented>
              <SegBtn
                active={view === "daily"}
                onClick={() => setView("daily")}
              >
                Daily
              </SegBtn>
              <SegBtn
                active={view === "weekly"}
                onClick={() => setView("weekly")}
              >
                Weekly
              </SegBtn>
              <SegBtn
                active={view === "monthly"}
                onClick={() => setView("monthly")}
              >
                Monthly
              </SegBtn>
            </Segmented>

            <Btn variant="primary">New Appointment</Btn>
          </Controls>
        </TopCluster>
        <DateNavigator anchor={date} onChange={setDate} />
      </TopBar>

      <Divider />

      {view === "daily" && (
        <Daily anchor={anchor} appointments={appointments} />
      )}
      {view === "weekly" && (
        <Weekly anchor={anchor} appointments={appointments} />
      )}
      {view === "monthly" && (
        <Monthly anchor={anchor} appointments={appointments} />
      )}
    </Wrapper>
  );
}

/* --------------------------------- Views -------------------------------- */

function Daily({
  anchor,
  appointments,
}: {
  anchor: Date;
  appointments: Appointment[];
}) {
  const hours = Array.from({ length: 10 }).map((_, i) =>
    set(anchor, { hours: 9 + i, minutes: 0, seconds: 0, milliseconds: 0 })
  );
  const todays = byDay(anchor, appointments);
  const [date, setDate] = useState(new Date());

  return (
    <DayContainer>
      <DayTimeline>
        {hours.map((h) => (
          <TimeTick key={h.toISOString()}>
            <TimeLabel>{format(h, "hh a")}</TimeLabel>
          </TimeTick>
        ))}
      </DayTimeline>

      <DayList>
        {todays.length === 0 && <Small>No appointments today</Small>}
        {todays.map((a) => (
          <Card key={a.id}>
            <Avatar />
            <CardMain>
              <Strong>{a.patient}</Strong>
              <Small>
                <b>{a.service}</b> • {formatRange(a)}
              </Small>
              <Small>{a.doctor}</Small>
            </CardMain>
            <Badge status={a.status}>{a.status}</Badge>
          </Card>
        ))}
      </DayList>
    </DayContainer>
  );
}

function Weekly({
  anchor,
  appointments,
}: {
  anchor: Date;
  appointments: Appointment[];
}) {
  const start = startOfWeek(anchor);
  const days = Array.from({ length: 7 }).map((_, i) => addDays(start, i));

  return (
    <WeekGrid>
      {days.map((d) => {
        const items = byDay(d, appointments);
        return (
          <DayCol key={d.toISOString()}>
            <ColHeader today={isToday(d)}>{format(d, "EEE dd")}</ColHeader>
            {items.map((a) => (
              <Chip key={a.id}>
                <b>{a.service}</b> • {format(parseISO(a.start), "hh:mm a")}
              </Chip>
            ))}
            {!items.length && (
              <Small style={{ color: COLORS.subtext }}>—</Small>
            )}
          </DayCol>
        );
      })}
    </WeekGrid>
  );
}

function Monthly({
  anchor,
  appointments,
}: {
  anchor: Date;
  appointments: Appointment[];
}) {
  // Build a 6-row month grid (Sun–Sat). Start from the grid's first Sunday.
  const monthStart = startOfMonth(anchor);
  const monthEnd = endOfMonth(anchor);
  const gridStart = startOfWeek(monthStart);
  const gridEnd = endOfWeek(monthEnd);
  const days = eachDayOfInterval({ start: gridStart, end: gridEnd });

  return (
    <>
      <WeekdayHeader />
      <MonthGrid>
        {days.map((d) => {
          const muted = !isSameMonth(d, anchor);
          return (
            <MonthCell key={d.toISOString()} muted={muted} today={isToday(d)}>
              <CellDate>{format(d, "d")}</CellDate>
              {/* show up to 2 tiny chips */}
              {byDay(d, appointments)
                .slice(0, 2)
                .map((a) => (
                  <Small key={a.id} style={{ marginTop: 6 }}>
                    • {a.service} {format(parseISO(a.start), "HH:mm")}
                  </Small>
                ))}
            </MonthCell>
          );
        })}
      </MonthGrid>
    </>
  );
}

/* Weekday labels for month view */
const WeekHeader = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  margin-bottom: 6px;
  padding: 0 2px;
`;
const WeekLabel = styled.div`
  font-size: 11px;
  color: ${COLORS.subtext};
  text-align: center;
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
