import styled from "@emotion/styled";
import { useMemo } from "react";
import Mock from "@/public/calendar/CalendarMock.svg";
import Image from "next/image";
import { GiSandsOfTime } from "react-icons/gi";

type Appointment = {
  id: string;
  service: string;
  start: string;
  status: "Upcoming" | "Completed" | "Canceled";
  patientName: string;
  treatmentName: string;
  image: string;
  duration: string; // e.g. "30 min"
  doctorName: string;
  price: number;
  paymentStatus: "Paid" | "Pending" | "Unpaid";
  isUpcomingLabel?: boolean;
};

// Mock data
export const MOCK_DAILY_APPOINTMENTS: Appointment[] = [
  {
    id: "m1",
    service: "Botox",
    start: new Date().setHours(9, 0, 0, 0).toString(),
    status: "Upcoming",
    patientName: "Alice Johnson",
    treatmentName: "Facial Botox",
    image: "https://via.placeholder.com/40",
    duration: "30 min",
    doctorName: "Dr. Smith",
    price: 250,
    paymentStatus: "Paid",
    isUpcomingLabel: true,
  },
  {
    id: "m2",
    service: "Consult",
    start: new Date().setHours(9, 30, 0, 0).toString(),
    status: "Completed",
    patientName: "Bob Lee",
    treatmentName: "Skin Consultation",
    image: "https://via.placeholder.com/40",
    duration: "20 min",
    doctorName: "Dr. Green",
    price: 100,
    paymentStatus: "Paid",
  },
  // Hour 1 → 5 appointments
  ...Array.from({ length: 5 }).map(
    (_, i): Appointment => ({
      id: `h1-${i}`,
      service: `Hour 1 Appt ${i + 1}`,
      start: new Date().setHours(1, 10 * i, 0, 0).toString(),
      status: i % 2 === 0 ? "Upcoming" : "Completed",
      patientName: `Patient H1-${i + 1}`,
      treatmentName: "Dental Cleaning",
      image: "https://via.placeholder.com/40",
      duration: `${20 + i * 5} min`,
      doctorName: "Dr. Adams",
      price: 150 + i * 20,
      paymentStatus: i % 2 === 0 ? "Paid" : "Pending",
      isUpcomingLabel: i === 0,
    })
  ),
  // Hour 2 → 10 appointments
  ...Array.from({ length: 10 }).map(
    (_, i): Appointment => ({
      id: `h2-${i}`,
      service: `Hour 2 Appt ${i + 1}`,
      start: new Date().setHours(2, 5 * i, 0, 0).toString(),
      status: i % 3 === 0 ? "Canceled" : "Upcoming",
      patientName: `Patient H2-${i + 1}`,
      treatmentName: "Teeth Whitening",
      image: "https://via.placeholder.com/40",
      duration: `${30 + i * 2} min`,
      doctorName: "Dr. Lee",
      price: 200 + i * 15,
      paymentStatus: i % 3 === 0 ? "Unpaid" : "Paid",
      isUpcomingLabel: i === 0,
    })
  ),
];

// ---------------- Styled ----------------

const MainContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
`;

const Header = styled.div`
  position: sticky; /* stays at top when scrolling */
  top: 0;
  z-index: 10;
  background: #ffffff;
  padding-top: 0.5em;
  font-weight: bold;
  font-size: 16px;
  color: #000;

  /* H2 */
  font-family: Urbanist;
  font-size: 28px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 39.2px */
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

  /* Button */
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 22.4px */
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

const StatusDot = styled.span<{
  status: "Upcoming" | "Completed" | "Canceled";
}>`
  width: 8px;
  height: 8px;

  border-radius: 50%;
  margin-right: 8px;
  flex-shrink: 0;
  background: ${({ status }) =>
    status === "Upcoming"
      ? "#4caf50"
      : status === "Completed"
      ? "#2196f3"
      : "#f44336"};
`;

// Container for the content inside each card
export const CardContent = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
`;

// Header of the card: patient name + payment status
export const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

// Patient Name
export const PatientName = styled.span`
  font-weight: 600;
  font-size: 14px;
  color: #333;
  font-family: "Urbanist", sans-serif;
`;

// Payment Status Badge
export const PaymentStatus = styled.span<{
  status: "Paid" | "Pending" | "Unpaid";
}>`
  font-size: 12px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 6px;
  color: ${({ status }) =>
    status === "Paid"
      ? "#4caf50"
      : status === "Pending"
      ? "#ff9800"
      : "#f44336"};
  background-color: ${({ status }) =>
    status === "Paid"
      ? "rgba(76, 175, 80, 0.1)"
      : status === "Pending"
      ? "rgba(255, 152, 0, 0.1)"
      : "rgba(244, 67, 54, 0.1)"};
`;

// Treatment / Service Name
export const Treatment = styled.span`
  font-size: 13px;
  color: #666;
  margin-top: 2px;
  font-family: "Urbanist", sans-serif;
`;

// Meta Info: duration, doctor, price
export const Meta = styled.span`
  font-size: 12px;
  color: #999;
  margin-top: 2px;
  font-family: "Urbanist", sans-serif;
`;

// Patient Image
export const PatientImage = styled.img`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  margin-right: 10px;
  flex-shrink: 0;
`;

// Optional Upcoming Tag / Ribbon
export const UpcomingTag = styled.span`
  font-size: 11px;
  font-weight: 600;
  color: #ffffff;
  background-color: #4caf50;
  padding: 2px 6px;
  border-radius: 4px;
  margin-left: 6px;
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
`;
const Link = styled.div``;

const LinkButton = styled.button`
  font-size: 12px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 4px;
  border: none;
  cursor: pointer;

  color: var(--color-primary);

  /* Caption */
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 16.8px */
`;

const AppointmentTitle = styled.div`
  color: #000;
  text-align: center;

  /* H4 */
  font-family: Urbanist;
  font-size: 20px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 28px */
  padding-left: 2em;
`;
const AppointmentButton = styled.div`
  border-radius: 8px;
  border: 1px solid var(--Highlight, #f59080);
  display: flex;
  height: 35px;
  padding: 10px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  color: var(--color-highlight);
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

  /* H3 */
  font-family: Urbanist;
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 28px */
`;
const TreatmentDuration = styled.div`
  color: var(--Highlight, #f59080);
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 16.8px */
  display: flex;
  align-items: center;
  gap: 0.5em;
`;
const TreatmentDoctor = styled.div``;
const RightContainer = styled.div`
  display: flex;
  gap: 0.5em;
  align-items: center;
`;
const PaymentAmount = styled.div``;
const PaymentDetails = styled.div`
  border-radius: 8px;
  background: #e9fff1;
  padding: 0.2em 1em;
  color: #22c55e;
`;

const links = ["Reschedule", "Cancel", "Mark Complete"];

// ---------------- Utils ----------------
function formatHour(hour: number) {
  const ampm = hour >= 12 ? "PM" : "AM";
  const hr = hour % 12 === 0 ? 12 : hour % 12;
  return `${hr}:00 ${ampm}`;
}

// ---------------- Component ----------------
export default function DailyCalendar() {
  const appointmentsByHour = useMemo(() => {
    const map: Record<number, Appointment[]> = {};
    MOCK_DAILY_APPOINTMENTS.forEach((appt) => {
      const date = new Date(Number(appt.start));
      const hour = date.getHours();
      if (!map[hour]) map[hour] = [];
      map[hour].push(appt);
    });
    return map;
  }, []);

  return (
    <MainContainer>
      <Header>Sunday</Header>
      <Container>
        {Array.from({ length: 24 }).map((_, hour) => {
          const appts = appointmentsByHour[hour] || [];
          const dynamicHeight = Math.max(80, appts.length * 40);

          return (
            <HourRow key={hour} dynamicHeight={dynamicHeight}>
              <TimeLabel>{formatHour(hour)}</TimeLabel>
              <Dot />
              {hour < 23 && <LineSegment />}
              <AppointmentsWrapper>
                {appts.map((appt) => (
                  <AppointmentCard key={appt.id}>
                    <TopRow>
                      <LinksContainer>
                        {links.map((link) => (
                          <LinkButton key={link}>{link}</LinkButton>
                        ))}
                      </LinksContainer>
                    </TopRow>
                    <Details>
                      <Row>
                        <AppointmentTitle>Patient Name</AppointmentTitle>
                        <AppointmentButton>{appt.status}</AppointmentButton>
                      </Row>
                      <Row>
                        <LeftContainer>
                          <ImageContainer>
                            <Image
                              src={Mock}
                              height={40}
                              width={40}
                              alt="Mock"
                            />
                          </ImageContainer>
                          <TreatmentDetails>
                            <Row>
                              {" "}
                              <TreatmentName>
                                {appt.treatmentName}
                              </TreatmentName>
                              <TreatmentDuration>
                                <GiSandsOfTime />
                                {appt.duration}
                              </TreatmentDuration>
                            </Row>

                            <TreatmentDoctor>
                              {" "}
                              {appt.doctorName}
                            </TreatmentDoctor>
                          </TreatmentDetails>
                        </LeftContainer>
                        <RightContainer>
                          <PaymentAmount>Rs. {appt.price}</PaymentAmount>
                          <PaymentDetails>{appt.paymentStatus}</PaymentDetails>
                        </RightContainer>
                      </Row>
                    </Details>
                  </AppointmentCard>
                ))}
              </AppointmentsWrapper>
            </HourRow>
          );
        })}
      </Container>
    </MainContainer>
  );
}
