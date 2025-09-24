import styled from "@emotion/styled";
import { useMemo } from "react";
import Image from "next/image";
import { GiSandsOfTime } from "react-icons/gi";
import { format, parseISO, isSameDay, isValid } from "date-fns";
import DefaultImage from "@/public/NotFound.svg";

type Status =
  | "SCHEDULED"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED"
  | "RESCHEDULED"
  | "IN_PROGRESS";
type PaymentStatus = "PAID" | "UNPAID" | "PENDING";
type ServiceType = "PROCEDURE" | "LAB_TEST" | "PRODUCT";

type Appointment = {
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

interface DailyViewProps {
  appointments: Appointment[];
  anchor: Date;
}

// ---------------- Styled Components ----------------

const MainContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
`;

const Header = styled.div`
  position: sticky;
  top: 0;
  z-index: 10;
  background: #ffffff;
  padding-top: 0.5em;
  font-weight: bold;
  font-size: 16px;
  color: #000;
  font-family: Urbanist;
  font-size: 28px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%;
`;

const Container = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 1em 0;
  position: relative;
  margin-top: 0;
`;

const HourRow = styled.div<{ dynamicHeight: number }>`
  display: flex;
  align-items: flex-start;
  position: relative;
  min-height: ${({ dynamicHeight }) => dynamicHeight}px;
  padding-left: 120px;
`;

const TimeLabel = styled.span`
  position: absolute;
  left: 0;
  font-size: 12px;
  font-weight: 500;
  color: #666;
  top: 8px;
  width: 60px;
  text-align: right;
  color: #000;
  text-align: center;
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%;
  padding-top: 0.2em;
`;

const Dot = styled.span`
  position: absolute;
  left: 80px;
  top: 12px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--stroke, #9e9e9e);
  transform: translateX(-50%);
  z-index: 2;
`;

const LineSegment = styled.div`
  position: absolute;
  left: 80px;
  top: 28px;
  bottom: -6px;
  width: 2px;
  background: var(--stroke, #e0e0e0);
  z-index: 1;
`;

const AppointmentsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5em;
  margin-top: 4px;
  width: 100%;
`;

const AppointmentCard = styled.div`
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 0 10px var(--stroke);
  padding: 12px;
  margin: 0 1em;
  display: flex;
  flex-direction: column;
  gap: 0.5em;
  &:hover {
    background: var(--stroke);
  }
`;

const TopRow = styled.div``;

const Details = styled.div``;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1em;
`;

const LinksContainer = styled.div`
  display: flex;
  justify-content: right;
  gap: 0.5em;
`;

const LinkButton = styled.button`
  font-size: 12px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  background: none;
  color: var(--color-primary);
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%;
`;

const AppointmentTitle = styled.div`
  color: #000;
  text-align: left;
  font-family: Urbanist;
  font-size: 20px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%;
  padding-left: 2em;
`;

const StatusButton = styled.div<{ status: Status }>`
  border-radius: 8px;
  border: 1px solid ${(props) => getStatusBorderColor(props.status)};
  background: ${(props) => getStatusBackgroundColor(props.status)};
  color: ${(props) => getStatusTextColor(props.status)};
  display: flex;
  height: 35px;
  padding: 10px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 600;
`;

const LeftContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1em;
`;

const ImageContainer = styled.div`
  padding-left: 2em;
`;

const TreatmentDetails = styled.div``;

const TreatmentName = styled.div`
  color: var(--Primary-Text, #342945);
  font-family: Urbanist;
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%;
`;

const TreatmentDuration = styled.div`
  color: var(--Highlight, #f59080);
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%;
  display: flex;
  align-items: center;
  gap: 0.5em;
`;

const TreatmentDoctor = styled.div`
  color: #666;
  font-family: Urbanist;
  font-size: 14px;
`;

const RightContainer = styled.div`
  display: flex;
  gap: 0.5em;
  align-items: center;
`;

const PaymentAmount = styled.div`
  color: #000;
  font-family: Urbanist;
  font-size: 16px;
  font-weight: 600;
`;

const PaymentDetails = styled.div<{ paymentStatus: PaymentStatus }>`
  border-radius: 8px;
  background: ${(props) => getPaymentBackgroundColor(props.paymentStatus)};
  color: ${(props) => getPaymentTextColor(props.paymentStatus)};
  padding: 0.2em 1em;
  font-size: 12px;
  font-weight: 600;
`;

const EmptyState = styled.div`
  text-align: center;
  color: #666;
  padding: 2rem;
  font-family: Urbanist;
`;

const EmptyHour = styled.div`
  height: 80px; /* Minimized height */
  border-bottom: 1px dashed #e0e0e0;
  margin: 0 1em;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ccc;
  font-size: 14px;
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

function getPaymentBackgroundColor(status: PaymentStatus): string {
  switch (status) {
    case "PAID":
      return "#dcfce7";
    case "UNPAID":
      return "#fee2e2";
    case "PENDING":
      return "#fef3c7";
    default:
      return "#f3f4f6";
  }
}

function getPaymentTextColor(status: PaymentStatus): string {
  switch (status) {
    case "PAID":
      return "#166534";
    case "UNPAID":
      return "#b91c1c";
    case "PENDING":
      return "#d97706";
    default:
      return "#374151";
  }
}

// Format duration for display
function formatDuration(duration: string | number | null): string {
  if (!duration) return "Not specified";
  if (typeof duration === "number") {
    return `${duration} days`;
  }
  return duration;
}

// Format time slot for display
function formatTimeSlot(timeSlot: string | null): string {
  if (!timeSlot) return "All day";
  // Remove seconds if present (e.g., "09:00:00 - 10:00:00" -> "09:00 - 10:00")
  return timeSlot.replace(/:\d{2}(?=\s|$|-)/g, "");
}

// Get hour from time slot or default to 9 AM
function getHourFromTimeSlot(timeSlot: string | null): number {
  if (!timeSlot) return 9; // Default to 9 AM
  const match = timeSlot.match(/(\d{1,2}):/);
  return match ? parseInt(match[1]) : 9;
}

// Check if date is valid (not 1970-01-01 which represents null)
function isValidAppointmentDate(dateString: string): boolean {
  if (!dateString || dateString === "1970-01-01") return false;
  return isValid(parseISO(dateString));
}

// ---------------- Utils ----------------
function formatHour(hour: number) {
  const ampm = hour >= 12 ? "PM" : "AM";
  const hr = hour % 12 === 0 ? 12 : hour % 12;
  return `${hr}:00 ${ampm}`;
}

const links = ["Reschedule", "Cancel", "Mark Complete"];

// ---------------- Component ----------------
export default function DailyView({ appointments, anchor }: DailyViewProps) {
  const appointmentsByHour = useMemo(() => {
    const map: Record<number, Appointment[]> = {};

    appointments.forEach((appt) => {
      // Only process appointments with valid dates that match the anchor date
      if (!isValidAppointmentDate(appt.date)) return;

      const apptDate = parseISO(appt.date);
      if (!isSameDay(apptDate, anchor)) return;

      const hour = getHourFromTimeSlot(appt.timeSlot);
      if (!map[hour]) map[hour] = [];
      map[hour].push(appt);
    });

    return map;
  }, [appointments, anchor]);

  const dayName = format(anchor, "EEEE");
  const hasAppointments = Object.keys(appointmentsByHour).length > 0;

  if (!hasAppointments) {
    return (
      <MainContainer>
        <Header>{dayName}</Header>
        <EmptyState>
          No appointments scheduled for {format(anchor, "MMMM d, yyyy")}
        </EmptyState>
      </MainContainer>
    );
  }

  return (
    <MainContainer>
      <Header>{dayName}</Header>
      <Container>
        {Array.from({ length: 24 }).map((_, hour) => {
          const appts = appointmentsByHour[hour] || [];
          const dynamicHeight = Math.max(80, appts.length * 120);
          return (
            <HourRow key={hour} dynamicHeight={dynamicHeight}>
              <TimeLabel>{formatHour(hour)}</TimeLabel>
              <Dot />
              {hour < 23 && <LineSegment />}
              {appts.length > 0 ? (
                <AppointmentsWrapper>
                  {appts.map((appt) => (
                    <AppointmentCard
                      key={`${appt.id}-${appt.date}-${appt.timeSlot}`}
                    >
                      <TopRow>
                        <LinksContainer>
                          {links.map((link) => (
                            <LinkButton key={link}>{link}</LinkButton>
                          ))}
                        </LinksContainer>
                      </TopRow>
                      <Details>
                        <Row>
                          <AppointmentTitle>
                            {appt.patientName}
                          </AppointmentTitle>
                          <StatusButton status={appt.status}>
                            {appt.status}
                          </StatusButton>
                        </Row>
                        <Row>
                          <LeftContainer>
                            <ImageContainer>
                              <Image
                                src={DefaultImage}
                                height={40}
                                width={40}
                                alt={appt.serviceName || "Service"}
                                style={{ borderRadius: "8px" }}
                              />
                            </ImageContainer>
                            <TreatmentDetails>
                              <Row>
                                <TreatmentName>
                                  {appt.serviceName || "Unknown Service"}
                                </TreatmentName>
                                <TreatmentDuration>
                                  <GiSandsOfTime />
                                  {formatDuration(appt.estimatedDuration)}
                                </TreatmentDuration>
                              </Row>
                              <TreatmentDoctor>
                                {appt.doctorName || "No doctor assigned"}
                              </TreatmentDoctor>
                              <div
                                style={{
                                  fontSize: "12px",
                                  color: "#666",
                                  marginTop: "4px",
                                }}
                              >
                                {formatTimeSlot(appt.timeSlot)}
                              </div>
                            </TreatmentDetails>
                          </LeftContainer>
                          <RightContainer>
                            <PaymentAmount>Rs. {appt.price || 0}</PaymentAmount>
                            <PaymentDetails paymentStatus={appt.paymentStatus}>
                              {appt.paymentStatus}
                            </PaymentDetails>
                          </RightContainer>
                        </Row>
                      </Details>
                    </AppointmentCard>
                  ))}
                </AppointmentsWrapper>
              ) : (
                <EmptyHour></EmptyHour>
              )}
            </HourRow>
          );
        })}
      </Container>
    </MainContainer>
  );
}
