"use client";
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/app/store/store";
import { fetchCalendarEvents } from "@/app/store/slices/calendarSlice";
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
  isValid,
} from "date-fns";
import DateNavigator from "./DateNavigator";
import { AiOutlineSearch } from "react-icons/ai";
import { GoPlusCircle } from "react-icons/go";
import DailyView from "./DailyView";
import MonthlyCalendar from "./MonthlyView";
import { WeeklyView } from "./WeeklyView";
import DefaultImage from "@/public/NotFound.svg";

/* ----------------------------- Updated Types ----------------------------- */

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
  padding: 8px 12px;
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
  height: 45px;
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

const TopCluster = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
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
  cursor: pointer;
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
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%;
`;

const CurrentDate = styled.div`
  color: #000;
  text-align: center;
  font-family: Urbanist;
  font-size: 24px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  padding: 8px;
`;

const MonthRight = styled.div``;

const MonthContainer = styled.div`
  color: #000;
  font-family: Urbanist;
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%;
`;

const MonthRangeContainer = styled.div`
  color: var(--Sec-text, #8b8b8b);
  text-align: center;
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%;
`;

const LoadingMessage = styled.div`
  padding: 2rem;
  text-align: center;
  color: ${COLORS.subtext};
  font-size: 16px;
`;

const ErrorMessage = styled.div`
  padding: 2rem;
  text-align: center;
  color: ${COLORS.redText};
  background: ${COLORS.redSoft};
  border-radius: 8px;
  margin: 1rem 0;
`;

const EmptyMessage = styled.div`
  padding: 2rem;
  text-align: center;
  color: ${COLORS.subtext};
  font-size: 16px;
`;

/* ------------------------------- Helpers -------------------------------- */

function isValidDate(dateString: string): boolean {
  if (!dateString || dateString === "1970-01-01") return false;
  const date = parseISO(dateString);
  return isValid(date);
}

function byDay(date: Date, list: Appointment[]) {
  return list.filter((a) => {
    if (!isValidDate(a.date)) return false;
    return isSameDay(parseISO(a.date), date);
  });
}

function formatTimeSlot(timeSlot: string | null): string {
  if (!timeSlot) return "All day";

  // Handle formats like "09:00 - 10:00" or "09:00:00 - 10:00:00"
  const cleanTimeSlot = timeSlot.replace(/:\d{2}(?=\s|$)/g, ""); // Remove seconds
  return cleanTimeSlot;
}

function getStatusColor(status: Status): { bg: string; text: string } {
  switch (status) {
    case "COMPLETED":
      return { bg: COLORS.greenSoft, text: COLORS.greenText };
    case "SCHEDULED":
    case "CONFIRMED":
      return { bg: COLORS.blueSoft, text: COLORS.blueText };
    case "CANCELLED":
    case "RESCHEDULED":
      return { bg: COLORS.redSoft, text: COLORS.redText };
    case "IN_PROGRESS":
      return { bg: "#FEF3C7", text: "#D97706" };
    default:
      return { bg: "#F3F4F6", text: "#6B7280" };
  }
}

function getPaymentStatusColor(status: PaymentStatus): {
  bg: string;
  text: string;
} {
  switch (status) {
    case "PAID":
      return { bg: COLORS.greenSoft, text: COLORS.greenText };
    case "UNPAID":
      return { bg: COLORS.redSoft, text: COLORS.redText };
    case "PENDING":
      return { bg: "#FEF3C7", text: "#D97706" };
    default:
      return { bg: "#F3F4F6", text: "#6B7280" };
  }
}

/* ---------------------------- Main Component ---------------------------- */

export default function ClinicCalendar({
  initialView = "weekly",
}: {
  initialView?: View;
}) {
  const dispatch: AppDispatch = useDispatch();
  const {
    events: appointments,
    status,
    error,
  } = useSelector((state: RootState) => state.calendar);
  const clinic = useSelector((state: RootState) => state.clinic.clinic);
  const clinicId = clinic?.data?.id;

  const [view, setView] = useState<View>(initialView);
  const [anchor, setAnchor] = useState<Date>(startOfDay(new Date()));
  const [date, setDate] = useState(new Date());

  // Fetch calendar events when component mounts or clinicId changes
  useEffect(() => {
    if (clinicId) {
      console.log("Fetching calendar events for clinic:", clinicId);
      dispatch(
        fetchCalendarEvents({
          clinicId,
          // You can add date range filters here if needed
          // startDate: format(startOfMonth(anchor), 'yyyy-MM-dd'),
          // endDate: format(endOfMonth(anchor), 'yyyy-MM-dd')
        })
      );
    }
  }, [dispatch, clinicId]);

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

    const startOfMonthDay = 1;
    const endOfMonthDay = new Date(
      today.getFullYear(),
      today.getMonth() + 1,
      0
    ).getDate();
    const monthRange = `${currentMonth} ${startOfMonthDay} to ${currentMonth} ${endOfMonthDay}`;

    setCurrentData({
      currentMonth,
      currentDate: currentDate.toString(),
      monthYear,
      monthRange,
    });
  }, []);

  // Filter valid appointments (exclude those with invalid dates)
  const validAppointments = appointments.filter((appointment) =>
    isValidDate(appointment.date)
  );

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
                <GoPlusCircle />
                New Appointment
              </Btn>
            </RightContainer>
          </Controls>
        </TopCluster>
        {view === "daily" && <DateNavigator anchor={date} onChange={setDate} />}
      </TopBar>

      {status === "loading" && (
        <LoadingMessage>Loading appointments...</LoadingMessage>
      )}

      {status === "failed" && (
        <ErrorMessage>Error loading appointments: {error}</ErrorMessage>
      )}

      {status === "succeeded" && validAppointments.length === 0 && (
        <EmptyMessage>No appointments found for this period.</EmptyMessage>
      )}

      {status === "succeeded" && validAppointments.length > 0 && (
        <>
          {view === "daily" && (
            <DailyView appointments={validAppointments} anchor={date} />
          )}
          {view === "weekly" && (
            <WeeklyView appointments={validAppointments} anchor={anchor} />
          )}
          {view === "monthly" && (
            <MonthlyCalendar appointments={validAppointments} anchor={anchor} />
          )}
        </>
      )}
    </Wrapper>
  );
}
