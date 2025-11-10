import React from "react";
import styled from "@emotion/styled";
import Image from "next/image";
import {
  AiOutlineCalendar,
  AiOutlineClockCircle,
  AiOutlineUser,
} from "react-icons/ai";
import AppointmentBanner from "@/public/dashboard/appointment/Banner.svg";
import IndependentBoxSectionTop from "../../shared/IndependentBoxSectionTop";
import { getAvatarSrc } from "@/app/utils/imageUtils";
import { base64ToDataUrl } from "@/app/utils/base64ToUrl";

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

const PersonDetails = styled.div`
  display: flex;
  gap: 1em;
  justify-content: center;
`;

const PersonAge = styled.div``;

const PersonGender = styled.div<{ gender?: string }>`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 16px;
  color: ${({ gender }) =>
    gender?.toLowerCase() === "female" ? "#e75480" : "#3498db"};
`;

const PersonBloodGroup = styled.div``;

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

const AppointmentButton = styled.div`
  border: 1px solid var(--color-primary);
  padding: 8px 32px;
  border-radius: 12px;
  cursor: pointer;
  &:hover {
    background-color: var(--color-primary);
    color: white;
  }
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

type DoctorInfo = {
  name: string | null;
  image?: string | null;
  designation?: string | null;
  experience?: string | null;
  patientsServed?: string | null;
  specialization?: string | null;
};

type PatientInfo = {
  name: string | null;
  image?: string | null;
  age?: string | number | null;
  gender?: string | null;
  bloodGroup?: string | null;
};

export type NextAppointment = {
  id: number;
  name: string | null;
  image: string | null;
  duration: string | number | null;
  doctor: DoctorInfo;
  date: string | null;
  time: string | null;
  amount: number | null;
  paymentStatus: string | null;
  status: string | null;
  patient?: PatientInfo;
  timeRemaining?: string | null;
};

interface Props {
  nextAppointment: NextAppointment | null | undefined;
  onCreateAppointment?: () => void;
  totalAppointments?: number | null;
  activeAppointments?: number | null;
  pendingAppointments?: number | null;
}

const PatientAppointmentDashboardStats: React.FC<Props> = ({
  nextAppointment,
  onCreateAppointment,
  totalAppointments,
  activeAppointments,
  pendingAppointments,
}) => {
  React.useEffect(() => {
    console.log(
      "PatientAppointmentDashboardStats props.nextAppointment:",
      nextAppointment
    );
    console.log("KPI totals in PatientAppointmentDashboardStats:", {
      totalAppointments,
      activeAppointments,
      pendingAppointments,
    });
  }, [nextAppointment]);

  const safeText = (
    value: string | number | null | undefined,
    fallback = "N/A"
  ) => {
    if (value === null || value === undefined) return fallback;
    if (typeof value === "string" && value.trim() === "") return fallback;
    return String(value);
  };

  const toOrdinal = (n: number) => {
    const s = ["th", "st", "nd", "rd"];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  };

  const formatDatePretty = (iso: string | null | undefined) => {
    if (!iso) return "N/A";
    const d = new Date(iso);
    if (isNaN(d.getTime())) return "N/A";
    const weekday = new Intl.DateTimeFormat(undefined, {
      weekday: "short",
    }).format(d);
    const month = new Intl.DateTimeFormat(undefined, { month: "short" }).format(
      d
    );
    const day = toOrdinal(d.getDate());
    return `${weekday}, ${month} ${day}`;
  };

  const formatTimeRange = (range: string | null | undefined) => {
    if (!range) return "N/A";
    const [start, end] = range.split("-").map((s) => s?.trim());
    const to12h = (t?: string) => {
      if (!t) return "N/A";
      const [h, m] = t.split(":").map((x) => parseInt(x, 10));
      if (Number.isNaN(h) || Number.isNaN(m)) return "N/A";
      const suffix = h >= 12 ? "pm" : "am";
      const hr = ((h + 11) % 12) + 1;
      return `${hr}:${m.toString().padStart(2, "0")}${suffix}`;
    };
    const s = to12h(start);
    const e = to12h(end);
    if (s === "N/A" || e === "N/A") return "N/A";
    return `${s}-${e}`;
  };

  const computeTimeRemaining = React.useCallback(
    (dateStr?: string | null, timeRange?: string | null) => {
      if (!dateStr || !timeRange) return null;
      try {
        // Expecting timeRange like "09:30-10:00" -> take start "09:30"
        const startPart = String(timeRange).split("-")[0]?.trim();
        if (!startPart) return null;
        const [h, m] = startPart.split(":").map((v) => parseInt(v, 10));
        if (Number.isNaN(h) || Number.isNaN(m)) return null;
        const target = new Date(dateStr);
        // Set local time
        target.setHours(h, m, 0, 0);
        const now = new Date();
        const diffMs = target.getTime() - now.getTime();
        if (diffMs <= 0) return "Started";
        const minutes = Math.floor(diffMs / 60000);
        const days = Math.floor(minutes / (60 * 24));
        const hours = Math.floor((minutes % (60 * 24)) / 60);
        const mins = minutes % 60;
        if (days > 0) return `${days}d ${hours}h ${mins}m`;
        if (hours > 0) return `${hours}h ${mins}m`;
        return `${mins}m`;
      } catch {
        return null;
      }
    },
    []
  );

  const computedTimeRemaining = React.useMemo(() => {
    return computeTimeRemaining(
      nextAppointment?.date ?? null,
      nextAppointment?.time ?? null
    );
  }, [computeTimeRemaining, nextAppointment?.date, nextAppointment?.time]);

  React.useEffect(() => {
    console.log(
      "Computed next appointment time remaining:",
      computedTimeRemaining
    );
  }, [computedTimeRemaining]);

  const renderAppointmentCard = () => {
    if (!nextAppointment) {
      return <div>No upcoming appointments.</div>;
    }

    const appointmentTitle = safeText(nextAppointment.name, "Appointment");
    const durationText = safeText(nextAppointment.duration, "N/A");
    const prettyDate = formatDatePretty(nextAppointment.date);
    const prettyTime = formatTimeRange(nextAppointment.time);
    const doctorName = safeText(nextAppointment.doctor?.name, "N/A");
    const doctorSpec = safeText(
      nextAppointment.doctor?.designation ||
        nextAppointment.doctor?.specialization,
      "N/A"
    );
    const doctorExp = safeText(nextAppointment.doctor?.experience, "N/A");
    const doctorServed = safeText(
      nextAppointment.doctor?.patientsServed,
      "N/A"
    );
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
    const appointmentImageSrc = React.useMemo(() => {
      const src = getAvatarSrc(nextAppointment.image || undefined);
      try {
        console.log("Patient card image input/path:", nextAppointment.image);
        console.log("Patient card resolved image src:", src);
      } catch {}
      return src;
    }, [nextAppointment.image]);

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
                  <DurationText>
                    <span>⏱</span> {durationText} hrs
                  </DurationText>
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
              <AppointmentDoctorDetails>
                <AppointmentDoctorTime>
                  <AiOutlineClockCircle
                    style={{ marginRight: 4, verticalAlign: "middle" }}
                  />
                  {doctorExp} yrs
                </AppointmentDoctorTime>
                <AppointmentDoctorServed>
                  <AiOutlineUser
                    style={{ marginRight: 4, verticalAlign: "middle" }}
                  />
                  {doctorServed} served
                </AppointmentDoctorServed>
              </AppointmentDoctorDetails>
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
            <IndependentBoxSectionTop
              width="100%"
              totalAppointments={totalAppointments ?? null}
              activeAppointments={activeAppointments ?? null}
              pendingAppointments={pendingAppointments ?? null}
            />
            <AppointmentSchedule>
              <AppointmentTitle>
                Next Appointment in:{" "}
                <HighlightText>{computedTimeRemaining || "N/A"}</HighlightText>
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

export default PatientAppointmentDashboardStats;
