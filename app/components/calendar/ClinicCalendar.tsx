"use client";
import React, { useEffect, useMemo, useState } from "react";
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
import { AiOutlineSearch } from "react-icons/ai";
import { GoPlusCircle } from "react-icons/go";
import DailyCalendar from "./DailyView";
import MonthlyCalendar from "./MonthlyView";
import { WeeklyView } from "./WeeklyView";
import DailyView from "./DailyView";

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
  width: 80%;

  padding: 16px;
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 1em;
`;

const Headline = styled.div`
  color: var(--Primary-Text, #342945);
  font-family: Urbanist;
  font-size: 32px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
`;

const SearchBarContainer = styled.div`
  display: flex;
  align-items: center;

  border: 1px solid var(--stroke);
  border-radius: 12px;

  width: 300px;
`;

const SearchInput = styled.input`
  flex: 1;
  border: none;
  outline: none;

  font-size: 14px;
  border-radius: 12px 0 0 12px;
  background: transparent;
`;

const SearchButton = styled.button`
  background: var(--color-primary);
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 0 12px 12px 0;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  height: 45px
  &:hover {
    opacity: 0.9;
  }
`;

const SearchIconWrapper = styled.div`
  display: flex;
  align-items: center;
  padding: 0 8px;
  color: #7e7e7e;
`;

const TopBar = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  border: 1px solid var(--stroke);
  padding: 1em;
  border-top-left-radius: 24px;
  border-top-right-radius: 24px;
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

  width: 100%;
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

  width: 100%;
  justify-content: space-between;
`;

const Btn = styled.button<{ variant?: "primary" | "ghost" }>`
  appearance: none;
  border: 1px solid
    ${(p) => (p.variant === "primary" ? "var(--color-primary)" : COLORS.border)};
  background: ${(p) =>
    p.variant === "primary" ? "var(--color-primary)" : COLORS.white};
  color: ${(p) => (p.variant === "primary" ? "#fff" : COLORS.text)};
  border-radius: 10px;
  padding: 8px 12px;
  font-size: 12px;
  cursor: pointer;
  transition: 120ms ease;
  &:hover {
    filter: brightness(0.98);
  }

  color: var(--White, #fff);
  text-align: center;
  display: flex;
  align-items: center;
  gap: 0.5em;
  font-size: 16px;

  font-style: normal;
  font-weight: 500;
  line-height: normal;
`;

const Segmented = styled.div`
  display: flex;
  gap: 0.5em;
`;

const RightContainer = styled.div`
  display: flex;
  gap: 1em;
`;

const DateContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5em;
`;

const SegBtn = styled.button<{ active?: boolean }>`
  background: ${(p) => (p.active ? "var(--foundation)" : "white")};
  color: ${(p) =>
    p.active ? "var(--color-primary)" : "var(--text-secondary)"};
  border: ${(p) =>
    p.active ? "1px solid var(--color-primary)" : "1px solid var(--stroke)"};
  padding: 4px 8px;
  border-radius: 12px;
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

const CurrentDayContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  border: 1px solid var(--stroke);
  border-radius: 8px;
`;
const CurrentMonth = styled.div`
  background: #f6f6f6;

  color: var(--Sec-text, #8b8b8b);
  text-align: center;
  padding: 8px;
  /* Button */
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 22.4px */
`;
const CurrentDate = styled.div`
  color: #000;
  text-align: center;
  font-family: Urbanist;
  font-size: 24px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
`;
const MonthRight = styled.div``;
const MonthContainer = styled.div`
  color: #000;

  /* H3 */
  font-family: Urbanist;
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 28px */
`;
const MonthRangeContainer = styled.div`
  color: var(--Sec-text, #8b8b8b);
  text-align: center;

  /* Button */
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 22.4px */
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

  const [currentData, setCurrentData] = useState({
    currentMonth: "",
    currentDate: "",
    monthYear: "",
    monthRange: "",
  });

  useEffect(() => {
    const today = new Date();
    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    const currentMonth = months[today.getMonth()];
    const currentDate = today.getDate();
    const monthYear = `${currentMonth} ${today.getFullYear()}`;

    const startOfMonth = 1;
    const endOfMonth = new Date(
      today.getFullYear(),
      today.getMonth() + 1,
      0
    ).getDate();
    const monthRange = `${currentMonth} ${startOfMonth} to ${currentMonth} ${endOfMonth}`;

    setCurrentData({
      currentMonth,
      currentDate: currentDate.toString(), // convert number to string
      monthYear,
      monthRange: monthRange.toString(), // optional, but safe
    });
  }, []);

  return (
    <Wrapper>
      <Row>
        <Headline>Calendar</Headline>
        <SearchBarContainer>
          <SearchIconWrapper>
            <AiOutlineSearch size={18} />
          </SearchIconWrapper>
          <SearchInput placeholder="Search for anything" />
          <SearchButton>Search</SearchButton>
        </SearchBarContainer>
      </Row>
      <TopBar>
        <TopCluster>
          <Controls>
            <DateContainer>
              <CurrentDayContainer>
                <CurrentMonth>{currentData.currentMonth}</CurrentMonth>
                <CurrentDate>{currentData.currentDate}</CurrentDate>
              </CurrentDayContainer>
              <MonthRight>
                <MonthContainer>{currentData.monthYear}</MonthContainer>
                <MonthRangeContainer>
                  {currentData.monthRange}
                </MonthRangeContainer>
              </MonthRight>
            </DateContainer>
            <RightContainer>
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
              <Btn variant="primary">
                {" "}
                <GoPlusCircle />
                New Appointment
              </Btn>
            </RightContainer>
          </Controls>
        </TopCluster>
        {view === "daily" && <DateNavigator anchor={date} onChange={setDate} />}
      </TopBar>

      {view === "daily" && <DailyView />}
      {view === "weekly" && <WeeklyView />}
      {view === "monthly" && <MonthlyCalendar />}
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
  const todays = byDay(anchor, appointments);

  return (
    <div>
      <DailyHeader>{format(anchor, "EEEE")}</DailyHeader>

      <TimelineWrapper>
        {todays.map((a, idx) => {
          const startTime = format(parseISO(a.start), "hh:mm");
          const startMeridian = format(parseISO(a.start), "a");

          return (
            <TimelineRow key={a.id}>
              {/* Left time column */}
              <TimeColumn>
                <TimeValue>{startTime}</TimeValue>
                <TimeMeridian>{startMeridian}</TimeMeridian>
                <Dot />
                {idx !== todays.length - 1 && <Line />}
              </TimeColumn>

              {/* Right card */}
              <CardWrapper highlighted={idx === 0}>
                <CardHeader>
                  <PatientName>{a.patient}</PatientName>
                  <Actions>
                    <ActionLink>Reschedule</ActionLink>
                    <ActionLink>Cancel</ActionLink>
                    <ActionLink>Mark Complete</ActionLink>
                  </Actions>
                </CardHeader>

                <CardBody>
                  <AvatarImg />
                  <CardDetails>
                    <ServiceLine>
                      {a.service} <Duration>⏰ 4–8 Hrs</Duration>
                    </ServiceLine>
                    <Doctor>{a.doctor}</Doctor>
                  </CardDetails>
                  <RightInfo>
                    <StatusPill status={a.status}>{a.status}</StatusPill>
                    <Fee>Rs.500</Fee>
                  </RightInfo>
                </CardBody>
              </CardWrapper>
            </TimelineRow>
          );
        })}
      </TimelineWrapper>
    </div>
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

const TimelineWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const DailyHeader = styled.div`
  color: #000;

  /* H2 */
  font-family: Urbanist;
  font-size: 28px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 39.2px */
`;

const TimelineRow = styled.div`
  display: grid;
  grid-template-columns: 80px 1fr;
  gap: 16px;
`;

const TimeColumn = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
`;

const TimeValue = styled.div`
  font-size: 12px;
  font-weight: 500;
  color: #000;
`;

const TimeMeridian = styled.div`
  font-size: 10px;
  color: #888;
`;

const Dot = styled.div`
  width: 10px;
  height: 10px;
  background: #7c3aed;
  border-radius: 50%;
  margin: 6px 0;
`;

const Line = styled.div`
  flex: 1;
  width: 2px;
  background: #e5e7eb;
`;

const CardWrapper = styled.div<{ highlighted?: boolean }>`
  background: ${(p) => (p.highlighted ? "#F8F6FC" : "#fff")};
  border: 1px solid #eee;

  padding: 16px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
`;

const PatientName = styled.div`
  font-size: 16px;
  font-weight: 600;
`;

const Actions = styled.div`
  display: flex;
  gap: 12px;
  font-size: 12px;
  color: #7c3aed;
  cursor: pointer;
`;

const ActionLink = styled.span`
  &:hover {
    text-decoration: underline;
  }
`;

const CardBody = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const AvatarImg = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #ddd;
`;

const CardDetails = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const ServiceLine = styled.div`
  font-size: 14px;
  font-weight: 500;
`;

const Duration = styled.span`
  font-size: 12px;
  color: red;
  margin-left: 6px;
`;

const Doctor = styled.div`
  font-size: 12px;
  color: #555;
`;

const RightInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
`;

const StatusPill = styled.div<{ status: Status }>`
  font-size: 12px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 8px;
  background: ${(p) =>
    p.status === "Upcoming"
      ? "#FEE2E2"
      : p.status === "Completed"
      ? "#DCFCE7"
      : "#F3F4F6"};
  color: ${(p) =>
    p.status === "Upcoming"
      ? "#B91C1C"
      : p.status === "Completed"
      ? "#166534"
      : "#6B7280"};
`;

const Fee = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #000;
`;
