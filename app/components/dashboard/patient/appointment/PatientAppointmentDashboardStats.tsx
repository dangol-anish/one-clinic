import React from "react";
import styled from "@emotion/styled";
import Image from "next/image";
import { AiOutlineCalendar, AiOutlineClockCircle } from "react-icons/ai";
import AppointmentBanner from "@/public/dashboard/appointment/Banner.svg";
import IndependentBoxSectionTop from "../../shared/IndependentBoxSectionTop";
import { getAvatarSrc } from "@/app/utils/imageUtils";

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
`;

const AppointmentDetails = styled.div`
  display: flex;
  gap: 1em;
`;

const ImageSection = styled.div``;

const AppointmentName = styled.div``;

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
  color: ${({ gender }) => (gender?.toLowerCase() === "female" ? "#e75480" : "#3498db")};
`;

const PersonBloodGroup = styled.div``;

const AppointmentBadge = styled.div`
  background: var(--color-secondary);
  padding: 0.5em 1em;
  border-radius: 12px;
  color: var(--color-primary);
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

  const computeTimeRemaining = React.useCallback((dateStr?: string | null, timeRange?: string | null) => {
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
  }, []);

  const computedTimeRemaining = React.useMemo(() => {
    return computeTimeRemaining(nextAppointment?.date ?? null, nextAppointment?.time ?? null);
  }, [computeTimeRemaining, nextAppointment?.date, nextAppointment?.time]);

  React.useEffect(() => {
    console.log("Computed next appointment time remaining:", computedTimeRemaining);
  }, [computedTimeRemaining]);

  const renderAppointmentCard = () => {
    if (!nextAppointment) {
      return <div>No upcoming appointments.</div>;
    }

    const patientName = nextAppointment.patient?.name || nextAppointment.name;
    const patientGender = nextAppointment.patient?.gender || undefined;
    const genderSymbol =
      patientGender && patientGender.toUpperCase() === "MALE" ? "♂" : "♀";

    return (
      <AppointmentCard>
        <AppointmentDetails>
          <ImageSection>
            <Image
              src={
                getAvatarSrc(nextAppointment.image || "/dashboard/appointment/profile/Profile.svg")
              }
              height={50}
              width={50}
              alt="Patient Image"
            />
          </ImageSection>
          <SectionBreaker>
            <AppointmentName>{patientName}</AppointmentName>
            <PersonDetails>
              {nextAppointment.patient?.age && (
                <PersonAge>{nextAppointment.patient.age}</PersonAge>
              )}
              {patientGender && (
                <PersonGender gender={patientGender}>
                  <span style={{ fontSize: 18 }}>{genderSymbol}</span>
                </PersonGender>
              )}
              {nextAppointment.patient?.bloodGroup && (
                <PersonBloodGroup>
                  {nextAppointment.patient.bloodGroup}
                </PersonBloodGroup>
              )}
            </PersonDetails>
          </SectionBreaker>
        </AppointmentDetails>
        <AppointmentBadge>
          <AppointmentDate>
            <AiOutlineCalendar
              style={{ marginRight: 6, verticalAlign: "middle" }}
            />
            {nextAppointment.date}
          </AppointmentDate>
          <AppointmentTime>
            <AiOutlineClockCircle
              style={{ marginRight: 6, verticalAlign: "middle" }}
            />
            {nextAppointment.time}
          </AppointmentTime>
        </AppointmentBadge>
        <AppointmentCardDoctor>
          <AppointmentLeft>
            <DoctorImageWrapper>
              <Image
                src={
                  getAvatarSrc(
                    nextAppointment.doctor?.image || "/dashboard/appointment/profile/Profile.svg"
                  )
                }
                height={50}
                width={50}
                alt="Doctor Image"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </DoctorImageWrapper>
          </AppointmentLeft>
          <AppointmentRight>
            <AppointmentDoctorName>
              {nextAppointment.doctor?.name}
            </AppointmentDoctorName>
            <AppointmentDoctorSpecialty>
              {nextAppointment.doctor?.designation ||
                nextAppointment.doctor?.specialization}
            </AppointmentDoctorSpecialty>
            <AppointmentDoctorDetails>
              {nextAppointment.doctor?.experience && (
                <AppointmentDoctorTime>
                  <AiOutlineClockCircle
                    style={{ marginRight: 4, verticalAlign: "middle" }}
                  />
                  {nextAppointment.doctor.experience}
                </AppointmentDoctorTime>
              )}
              {nextAppointment.doctor?.patientsServed && (
                <AppointmentDoctorServed>
                  {nextAppointment.doctor.patientsServed} served
                </AppointmentDoctorServed>
              )}
            </AppointmentDoctorDetails>
          </AppointmentRight>
        </AppointmentCardDoctor>
        <AppointmentButton onClick={() => console.log("View appointment", nextAppointment?.id)}>
          View
        </AppointmentButton>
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
                <HighlightText>
                  {computedTimeRemaining || "N/A"}
                </HighlightText>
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


