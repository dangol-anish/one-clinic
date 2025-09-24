"use client";
import React from "react";
import styled from "@emotion/styled";
import {
  addDays,
  startOfWeek,
  isToday,
  parseISO,
  format,
  isSameDay,
  isValid,
} from "date-fns";

/* ------------------------------- Types --------------------------------- */
export type Status =
  | "SCHEDULED"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED"
  | "RESCHEDULED"
  | "IN_PROGRESS";
export type PaymentStatus = "PAID" | "UNPAID" | "PENDING";
export type ServiceType = "PROCEDURE" | "LAB_TEST" | "PRODUCT";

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

/* ------------------------------- Styles -------------------------------- */

const ColHeader = styled.div<{ today?: boolean }>`
  font-weight: 700;
  font-size: 12px;
  margin-bottom: 8px;
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 500;
  line-height: 140%;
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

const Small = styled.div<{ status?: Status }>`
  font-size: 11px;
  margin-top: 4px;
  color: ${(props) => getStatusTextColor(props.status || "SCHEDULED")};
  background: ${(props) =>
    getStatusBackgroundColor(props.status || "SCHEDULED")};
  border: 1px solid
    ${(props) => getStatusBorderColor(props.status || "SCHEDULED")};
  padding: 2px 4px;
  border-radius: 8px;
  margin: 0 1em 4px 1em;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    opacity: 0.8;
    transform: translateY(-1px);
  }
`;

const MoreIndicator = styled.div`
  font-size: 11px;
  color: #64748b;
  margin-top: auto;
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
  gap: 4px;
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

const EmptyDay = styled.div`
  padding: 1em;
  color: #ccc;
  font-size: 12px;
  text-align: center;
  font-style: italic;
`;

// Helper functions for styling
function getStatusBorderColor(status: Status): string {
  switch (status) {
    case "COMPLETED":
      return "#22c55e";
    case "SCHEDULED":
    case "CONFIRMED":
      return "#3b82f6";
    case "CANCELLED":
      return "#ef4444";
    case "RESCHEDULED":
      return "#f59e0b";
    case "IN_PROGRESS":
      return "#8b5cf6";
    default:
      return "#6b7280";
  }
}

function getStatusBackgroundColor(status: Status): string {
  switch (status) {
    case "COMPLETED":
      return "#dcfce7";
    case "SCHEDULED":
    case "CONFIRMED":
      return "#dbeafe";
    case "CANCELLED":
      return "#fee2e2";
    case "RESCHEDULED":
      return "#fef3c7";
    case "IN_PROGRESS":
      return "#ede9fe";
    default:
      return "#f3f4f6";
  }
}

function getStatusTextColor(status: Status): string {
  switch (status) {
    case "COMPLETED":
      return "#166534";
    case "SCHEDULED":
    case "CONFIRMED":
      return "#1d4ed8";
    case "CANCELLED":
      return "#b91c1c";
    case "RESCHEDULED":
      return "#d97706";
    case "IN_PROGRESS":
      return "#7c3aed";
    default:
      return "#374151";
  }
}

// Format time slot for display
function formatTimeSlot(timeSlot: string | null): string {
  if (!timeSlot) return "";
  // Remove seconds if present (e.g., "09:00:00 - 10:00:00" -> "09:00 - 10:00")
  return timeSlot.replace(/:\d{2}(?=\s|$|-)/g, "");
}

// Check if date is valid (not 1970-01-01 which represents null)
function isValidAppointmentDate(dateString: string): boolean {
  if (!dateString || dateString === "1970-01-01") return false;
  return isValid(parseISO(dateString));
}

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
        // Filter appointments for this day, excluding invalid dates
        const items = appointments.filter((a) => {
          if (!isValidAppointmentDate(a.date)) return false;
          return isSameDay(parseISO(a.date), d);
        });

        const visible = items.slice(0, maxPerDay);
        const hiddenCount = items.length - visible.length;

        return (
          <DayCol key={d.toISOString()}>
            <ColHeaderDay today={isToday(d)}>{format(d, "EEE")}</ColHeaderDay>
            <ColHeader today={isToday(d)}>{format(d, "dd")}</ColHeader>

            <AppointmentsContainer>
              {visible.length === 0 ? (
                <EmptyDay>No appointments</EmptyDay>
              ) : (
                <>
                  {visible.map((a) => (
                    <Small key={`${a.id}-${d.toISOString()}`} status={a.status}>
                      <div>
                        <div style={{ fontWeight: 600, marginBottom: 2 }}>
                          Service: {a.serviceName || "Unknown Service"}
                        </div>
                        <div style={{ fontSize: 10, opacity: 0.8 }}>
                          Patient: {a.patientName}
                        </div>
                        {a.timeSlot && (
                          <div style={{ fontSize: 10, marginTop: 2 }}>
                            {formatTimeSlot(a.timeSlot)}
                          </div>
                        )}
                      </div>
                    </Small>
                  ))}
                  {hiddenCount > 0 && (
                    <MoreIndicator>+{hiddenCount} more</MoreIndicator>
                  )}
                </>
              )}
            </AppointmentsContainer>
          </DayCol>
        );
      })}
    </WeekGrid>
  );
}

/* ---------------------------- Export Component ---------------------------- */

export function WeeklyView({
  appointments,
  anchor,
}: {
  appointments: Appointment[];
  anchor: Date;
}) {
  return <Weekly anchor={anchor} appointments={appointments} />;
}
