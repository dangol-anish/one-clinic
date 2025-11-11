"use client";
import React from "react";
import styled from "@emotion/styled";
import Image from "next/image";
import { parseISO, differenceInDays, differenceInHours, differenceInMinutes } from "date-fns";
import {
  AiOutlineCalendar,
  AiOutlineClockCircle,
  AiOutlineUser,
} from "react-icons/ai";
import AppointmentBanner from "@/public/dashboard/appointment/Banner.svg";
import { getAvatarSrc } from "@/app/utils/imageUtils";
import ServiceRequestBox from "../../shared/ServiceRequestBox";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1em;
`;

const BottomRow = styled.div`
  display: flex;
  gap: 1em;
  margin-top: 1em;
`;

const LeftSection = styled.div`
  width: 100%;
  display: flex;
  gap: 1em;
`;

const LeftPart = styled.div`
  width: 65%;
  display: flex;
  flex-direction: column;
`;

const AppointmentSchedule = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5em;
`;

const AppointmentTitle = styled.div`
  font-size: 20px;
`;

const HighlightText = styled.span`
  color: var(--color-highlight);
`;

const AppointmentCard = styled.div`
  display: flex;
  margin-top: 1em;
  padding: 0.5em;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  align-items: center;
  justify-content: space-between;
  gap: 1em;
`;

const AppointmentDetails = styled.div`
  display: flex;
  gap: 1em;
  align-items: center;
`;

const ImageSection = styled.div`
  border-radius: 50%;
  overflow: hidden;
  width: 50px;
  height: 50px;
`;
const LeftAppointmentCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1em;
`;

const AppointmentName = styled.div``;
const MainLeftPart = styled.div`
  display: flex;
  gap: 1em;
`;

const SectionBreaker = styled.div`
  display: flex;
  flex-direction: column;
`;

const AppointmentBadge = styled.div`
  background: var(--color-secondary);
  padding: 0.2em 0.5em;
  border-radius: 8px;
  color: var(--color-primary);
  display: flex;
  gap: 1em;
  font-size: 14px;
`;

const AppointmentDate = styled.div`
  display: flex;
  align-items: center;
`;

const AppointmentTime = styled.div`
  display: flex;
  align-items: center;
`;

const AppointmentCardDoctor = styled.div`
  display: flex;
  gap: 1em;
  border: 1px solid var(--stroke);
  padding: 0.5em;
  border-radius: 12px;
  background: var(--stroke);
  min-width: 200px;
`;

const DoctorImageWrapper = styled.div`
  border-radius: 50%;
  overflow: hidden;
  width: 50px;
  height: 50px;
`;

const AppointmentLeft = styled.div``;

const AppointmentRight = styled.div`
  display: flex;
  flex-direction: column;
`;

const AppointmentDoctorName = styled.div`
  font-size: 14px;
`;

const AppointmentDoctorSpecialty = styled.div`
  font-size: 12px;
  color: var(--text-secondary);
`;

const AppointmentDoctorDetails = styled.div`
  display: flex;
  font-size: 12px;
`;

const AppointmentDoctorTime = styled.div`
  display: flex;
  font-size: 12px;
  color: var(--color-primary);
  align-items: center;
`;

const AppointmentDoctorServed = styled.div`
  display: flex;
  align-items: center;
  padding-left: 0.5em;
  color: var(--color-primary);
`;

const BannerSection = styled.div`
  background: #feedde;
  width: 35%;
  border-radius: 24px;
  padding: 16px 24px;
  display: flex;
  justify-content: center;
  gap: 24px;
  flex-direction: column;
`;

const BannerText = styled.div`
  display: flex;
  gap: 1em;
`;

const BannerHeadingText = styled.div`
  font-size: 20px;
  font-weight: 600;
  color: var(--color-highlight);
  text-align: center;
`;

const BannerHeadingDescription = styled.div`
  font-size: 14px;
  font-weight: 400;
  color: var(--text-secondary);
`;

const BannerColumn = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.5em;
`;

const BannerButton = styled.div`
  margin-top: 1em;
  padding: 8px 16px;
  background: white;
  border-radius: 16px;
  border: 1px solid var(--color-primary);
  color: var(--color-primary);
  font-weight: 400;
  font-size: 16px;
  text-align: center;
  cursor: pointer;
`;

const RightMeta = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5em;
  justify-content: space-between;
  height: 90px;
`;

const StatusBadge = styled.div<{ tone?: "warning" | "success" | "info" }>`
  padding: 4px 8px;
  border-radius: 12px;
  border: 1px solid
    ${({ tone }) =>
      tone === "warning"
        ? "#ff9f7a"
        : tone === "success"
        ? "#7ad17a"
        : "#cfcfcf"};
  color: ${({ tone }) =>
    tone === "warning" ? "#ff6b3d" : tone === "success" ? "#1a8f1a" : "#666"};
  background: transparent;
  font-size: 14px;
`;

const PaymentPill = styled.div<{ tone?: "success" | "danger" | "neutral" }>`
  padding: 4px 8px;
  font-size: 12px;
  border-radius: 12px;
  background: ${({ tone }) =>
    tone === "success" ? "#d8f4dd" : tone === "danger" ? "#fde4e4" : "#eee"};
  color: ${({ tone }) =>
    tone === "success" ? "#1a8f1a" : tone === "danger" ? "#c0392b" : "#333"};
`;

const AmountText = styled.div`
  font-size: 14px;
  color: #111;
`;

const BottomPart = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  justify-content: space-between;
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const DurationText = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  color: #ea7a7a;
  font-weight: 500;
`;

const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1em;
  width: 100%;
  margin-bottom: 1em;
  background: red;
`;

const StatBox = styled.div`
  flex: 1;
  padding: 16px;
  border: 1px solid var(--stroke);
  border-radius: 18px;
  display: flex;
  flex-direction: column;
  gap: 0.5em;
`;

const StatRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const StatLogo = styled.div`
  padding: 0.2em;
  border: 1px solid black;
  border-radius: 4px;
`;

const StatTitle = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
`;

const StatValue = styled.div`
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
`;

type DoctorInfo = {
  name: string | null;
  image?: string | null;
  designation?: string | null;
};

export type NextAppointment = {
  id: number;
  name: string | null;
  image: string | null;
  doctor: DoctorInfo;
  date: string | null;
  time: string | null;
  amount: number | null;
  paymentStatus: string | null;
  status: string | null;
};

interface Props {
  nextAppointment: NextAppointment | null | undefined;
  numberOfProcedures?: number | null;
  numberOfProducts?: number | null;
  numberOfLabTests?: number | null;
  onCreateAppointment?: () => void;
  
}



const PatientServiceRequestDashboardStats: React.FC<Props> = ({
  nextAppointment,
  numberOfProcedures,
  numberOfProducts,
  numberOfLabTests,
  onCreateAppointment,
}) => {
  const safeText = (
    value: string | number | null | undefined,
    fallback = "N/A"
  ) => {
    if (value === null || value === undefined) return fallback;
    if (typeof value === "string" && value.trim() === "") return fallback;
    return String(value);
  };

  // Calculate time remaining
  let timeRemaining = "";
  if (nextAppointment && nextAppointment.date && nextAppointment.time) {
    const [hours, minutes] = nextAppointment.time.split(/[:-]/).map(Number);
    const [year, month, day] = nextAppointment.date.split('-').map(Number);
    const appointmentDateTime = new Date(year, month - 1, day, hours, minutes);
    const now = new Date();

    const days = differenceInDays(appointmentDateTime, now);
    const hoursRemaining = differenceInHours(appointmentDateTime, now) % 24;
    const minutesRemaining = differenceInMinutes(appointmentDateTime, now) % 60;

    if (days > 0) {
      timeRemaining += `${days} day${days > 1 ? "s" : ""}`;
    }
    if (hoursRemaining > 0) {
      timeRemaining += `${days > 0 ? ", " : ""}${hoursRemaining} hour${
        hoursRemaining > 1 ? "s" : ""
      }`;
    }
    if (minutesRemaining > 0) {
      timeRemaining += `${
        days > 0 || hoursRemaining > 0 ? ", " : ""
      }${minutesRemaining} minute${minutesRemaining > 1 ? "s" : ""}`;
    }
    if (timeRemaining === "" && appointmentDateTime > now) {
      timeRemaining = "less than a minute";
    } else if (appointmentDateTime < now) {
      timeRemaining = "ago";
    }
  }

  console.log("numberOfProcedures", numberOfProcedures);
  console.log("numberOfProducts", numberOfProducts);
  console.log("numberOfLabTests", numberOfLabTests);

  const renderAppointmentCard = () => {
    if (!nextAppointment) {
      return <div>No upcoming appointments.</div>;
    }

    const appointmentTitle = safeText(nextAppointment.name, "Appointment");
    const prettyDate = safeText(nextAppointment.date);
    const prettyTime = safeText(nextAppointment.time);
    const doctorName = safeText(nextAppointment.doctor?.name, "N/A");
    const doctorSpec = safeText(nextAppointment.doctor?.designation, "N/A");
    const statusTone =
      (nextAppointment.status || "").toUpperCase() === "SCHEDULED"
        ? "warning"
        : "info";
    const paymentTone =
      (nextAppointment.paymentStatus || "").toUpperCase() === "PAID"
        ? "success"
        : (nextAppointment.paymentStatus || "").toUpperCase() === "UNPAID"
        ? "danger"
        : "neutral";
    const paymentLabel = safeText(nextAppointment.paymentStatus, "N/A");
    const amountText =
      nextAppointment.amount != null
        ? `Rs.${nextAppointment.amount}`
        : "Rs.N/A";
    const appointmentImageSrc = getAvatarSrc(nextAppointment.image || undefined);

    return (
      <AppointmentCard>
        <MainLeftPart>
          <LeftAppointmentCard>
            <AppointmentDetails>
              <ImageSection>
                <Image
                  src={appointmentImageSrc}
                  height={50}
                  width={50}
                  alt="Appointment Image"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </ImageSection>
              <SectionBreaker>
                <TitleRow>
                  <AppointmentName>{appointmentTitle}</AppointmentName>
                </TitleRow>
              </SectionBreaker>
            </AppointmentDetails>
            <AppointmentBadge>
              <AppointmentDate>
                <AiOutlineCalendar
                  style={{ marginRight: 6, verticalAlign: "middle" }}
                />
                {prettyDate}
              </AppointmentDate>
              <AppointmentTime>
                <AiOutlineClockCircle
                  style={{ marginRight: 6, verticalAlign: "middle" }}
                />
                {prettyTime}
              </AppointmentTime>
            </AppointmentBadge>
          </LeftAppointmentCard>
          <AppointmentCardDoctor>
            <AppointmentLeft>
              <DoctorImageWrapper>
                <Image
                  src={getAvatarSrc(nextAppointment.doctor?.image || undefined)}
                  height={50}
                  width={50}
                  alt="Doctor Image"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </DoctorImageWrapper>
            </AppointmentLeft>
            <AppointmentRight>
              <AppointmentDoctorName>{doctorName}</AppointmentDoctorName>
              <AppointmentDoctorSpecialty>
                {doctorSpec}
              </AppointmentDoctorSpecialty>
            </AppointmentRight>
          </AppointmentCardDoctor>
        </MainLeftPart>
        <RightMeta>
          <StatusBadge tone={statusTone as any}>
            {safeText(nextAppointment.status, "N/A")}
          </StatusBadge>
          <BottomPart>
            <AmountText>{amountText}</AmountText>
            <PaymentPill tone={paymentTone as any}>{paymentLabel}</PaymentPill>
          </BottomPart>
        </RightMeta>
      </AppointmentCard>
    );
  };

  return (
    <Wrapper>
      <BottomRow>
        <LeftSection>
          <LeftPart>
            {/* <StatsContainer>
              <StatBox>
                <StatRow>
                  <StatValue>{numberOfProcedures ?? "N/A"}</StatValue>
                </StatRow>
                <StatTitle>Procedures</StatTitle>
              </StatBox>
              <StatBox>
                <StatRow>
                  <StatValue>{numberOfProducts ?? "N/A"}</StatValue>
                </StatRow>
                <StatTitle>Products</StatTitle>
              </StatBox>
              <StatBox>
                <StatRow>
                  <StatValue>{numberOfLabTests ?? "N/A"}</StatValue>
                </StatRow>
                <StatTitle>Lab Tests</StatTitle>
              </StatBox>
            </StatsContainer> */}


       
            <ServiceRequestBox width="100%" numberOfProcedures={numberOfProcedures} numberOfProducts={numberOfProducts} numberOfLabTests={numberOfLabTests} />
     
            <AppointmentSchedule>
              <AppointmentTitle>
                Next appointment in: <HighlightText>{timeRemaining}</HighlightText>
              </AppointmentTitle>
              {renderAppointmentCard()}
            </AppointmentSchedule>
          </LeftPart>
          <BannerSection>
            <BannerHeadingText>Book a New Appointment</BannerHeadingText>
            <BannerText>
              <Image
                src={AppointmentBanner}
                height={150}
                width={150}
                alt="Appointment Banner"
              />
              <BannerColumn>
                <BannerHeadingDescription>
                  A few more details for a complete experience
                </BannerHeadingDescription>
                <BannerButton onClick={onCreateAppointment}>
                  Create Appointment
                </BannerButton>
              </BannerColumn>
            </BannerText>
          </BannerSection>
        </LeftSection>
      </BottomRow>
    </Wrapper>
  );
};

export default PatientServiceRequestDashboardStats;
