"use client";
import React from "react";
import styled from "@emotion/styled";
import { AiOutlinePlus } from "react-icons/ai";
import Image from "next/image";
import DoctorBanner from "@/public/dashboard/admin/doctor-banner/DoctorBanner.svg";
import { getAvatarSrc } from "@/app/utils/imageUtils";

import TotalAppointmentIcon from "@/public/dashboard/patient/dashboard/TotalAppointments.svg";
import LabTest from "@/public/dashboard/patient/dashboard/LabTest.svg";
import TotalPayment from "@/public/dashboard/patient/dashboard/TotalPayment.svg";
import TotalProducts from "@/public/dashboard/patient/dashboard/TotalProducts.svg";
import TotalServices from "@/public/dashboard/patient/dashboard/TotalServices.svg";
import HourGlass from "@/public/dashboard/patient/dashboard/GlassHouse.svg";
import { FaCalendar, FaClock } from "react-icons/fa";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1em;
`;

const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const BottomRow = styled.div`
  display: flex;
  gap: 1em;
`;

const GreetingText = styled.div``;

const GreetingTextHeading = styled.div`
  font-size: 32px;
  font-weight: 700;
  color: var(--text-primary);
`;

const GreetingTextDescription = styled.div`
  font-size: 16px;
  font-weight: 400;
  color: var(--text-secondary);
`;

const AddAppointmentButton = styled.div`
  border: 1px solid var(--color-primary);
  padding: 10px 16px;
  border-radius: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5em;
  color: var(--color-primary);
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background-color: var(--color-primary);
    color: white; /* text and icon color */
    border-color: var(--color-primary);
  }

  svg {
    transition: color 0.3s;
    color: inherit; /* inherit from text color */
  }
`;

const LeftSection = styled.div`
  width: 65%;
  display: flex;
  flex-direction: column;
  gap: 1em;
`;

const BannerSection = styled.div`
  background: #ecfae5;
  height: 200px;
  border-radius: 24px;
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
`;
const RightSection = styled.div`
  width: 35%;
  padding: 16px;
  border: 1px solid var(--stroke);
  border-radius: 18px;
`;
const ScheduleSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5em;
`;

const HeadingSmall = styled.div`
  font-size: 20px;
  font-weight: 600;
  padding-bottom: 0.1em;
  font-style: normal;
`;

const NextAppointmentBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1em;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  padding: 16px;
`;

const DoctorInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const DoctorImageContainer = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const DoctorDetails = styled.div`
  display: flex;
  flex-direction: column;

  width: 80%;
`;

const HistoryRow = styled.div`
  display: flex;

  justify-content: space-between;
  align-items: center;
  gap: 0.5em;
`;

const HistoryRowLeft = styled.div`
  background: #feedde;
  display: flex;
  gap: 0.5em;
  padding: 4px 8px;
  border-radius: 8px;
`;

const DoctorName = styled.div`
  font-size: 16px;
  font-weight: 400;
  color: var(--text-primary);
  display: flex;
  align-items: center;
`;

const DoctorStatus = styled.div`
  border: 1px solid var(--stroke);
  padding: 4px 8px;
  border-radius: 8px;
  font-size: 12px;
`;

const Duration = styled.div`
  color: #f59080;
  font-size: 14px;
  font-weight: 400;
  margin-left: 8px;
  display: flex;
  gap: 0.1em;
`;

const DoctorDesignation = styled.div`
  font-size: 14px;
  font-weight: 400;
  color: var(--text-secondary);
`;

const AppointmentDetails = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: var(--text-secondary);
`;

const DateText = styled.div`
  color: var(--color-primary);
  display: flex;
  align-items: center;
  gap: 0.3em;
`;

const DateTextNew = styled.div`
  color: black;
`;

const DateTextNewTwo = styled.div`
  background: #e9fff1;
  color: #22c55e;
  display: flex;
  align-items: center;
  padding: 4px 8px;
  border-radius: 8px;
`;

const BannerImage = styled.img`
  width: 100px;
  height: 100px;
  border-radius: 12px;
`;

const BannerText = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;
const BannerHeadingText = styled.div`
  font-size: 24px;
  font-weight: 600;
`;
const BannerHeadingDescription = styled.div`
  font-size: 16px;
  font-weight: 400;
  color: var(--text-secondary);
`;
const BannerButton = styled.div`
  margin-top: 1em;
  padding: 10px 16px;
  background: var(--color-primary);
  border-radius: 16px;
  color: white;
  font-weight: 600;
  width: 38%;
`;

const StatsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1em;
  width: 100%;
`;

const StatsRow = styled.div`
  display: flex;
  gap: 1em;
  width: 100%;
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

interface PatientDashboardStatsProps {
  stats: any;
  nextAppointment: any;
  patientName: string;
}

const PatientDashboardStats = ({
  stats,
  nextAppointment,
  patientName,
}: PatientDashboardStatsProps) => {
  const getUpcomingAppointmentsCount = () => {
    if (!stats || !stats.appointmentHistory) return 0;
    const today = new Date();
    return stats.appointmentHistory.filter(
      (appt: any) => new Date(appt.date) >= today
    ).length;
  };

  const getPastAppointmentsCount = () => {
    if (!stats || !stats.appointmentHistory) return 0;
    const today = new Date();
    return stats.appointmentHistory.filter(
      (appt: any) => new Date(appt.date) < today
    ).length;
  };

  console.log(nextAppointment);

  return (
    <Wrapper>
      <TopRow>
        <GreetingText>
          <GreetingTextHeading>
            Good Morning, {patientName || "Patient"}!
          </GreetingTextHeading>
          <GreetingTextDescription>
            Here's what's happening with your health today.
          </GreetingTextDescription>
        </GreetingText>
        <AddAppointmentButton>
          <AiOutlinePlus size={20} />
          New Appointment
        </AddAppointmentButton>
      </TopRow>
      <BottomRow>
        <LeftSection>
          <StatsContainer>
            <StatsRow>
              <StatBox>
                <StatRow>
                  <StatLogo>
                    <Image src={TotalAppointmentIcon} alt="" />
                  </StatLogo>

                  <StatValue>{stats?.totalAppointments || "N/A"}</StatValue>
                </StatRow>
                <StatTitle>Total Appointments</StatTitle>
              </StatBox>
              <StatBox>
                <StatRow>
                  <StatLogo>
                    <Image src={TotalServices} alt="" />
                  </StatLogo>

                  <StatValue>{stats?.totalServices || "N/A"}</StatValue>
                </StatRow>
                <StatTitle>Total Services</StatTitle>
              </StatBox>
              <StatBox>
                <StatRow>
                  <StatLogo>
                    <Image src={TotalAppointmentIcon} alt="" />
                  </StatLogo>
                  <StatValue>{stats?.totalProcedures || "N/A"}</StatValue>
                </StatRow>
                <StatTitle>Total Procedures</StatTitle>
              </StatBox>
            </StatsRow>
            <StatsRow>
              {" "}
              <StatBox>
                <StatRow>
                  <StatLogo>
                    <Image src={LabTest} alt="" />
                  </StatLogo>
                  <StatValue>{stats?.totalLabTests || "N/A"}</StatValue>
                </StatRow>
                <StatTitle>Active Lab Test</StatTitle>
              </StatBox>
              <StatBox>
                <StatRow>
                  <StatLogo>
                    <Image src={TotalProducts} alt="" />
                  </StatLogo>
                  <StatValue>{stats?.totalProducts || "N/A"}</StatValue>
                </StatRow>
                <StatTitle>Total Product Order</StatTitle>
              </StatBox>{" "}
              <StatBox>
                <StatRow>
                  <StatLogo>
                    <Image src={TotalPayment} alt="" />
                  </StatLogo>
                  <StatValue>
                    {stats?.totalTransactionAmount || "N/A"}
                  </StatValue>
                </StatRow>
                <StatTitle>Total Payments</StatTitle>
              </StatBox>
            </StatsRow>
          </StatsContainer>

          <BannerSection>
            <BannerText>
              <BannerHeadingText>
                Complete Your Patient Profile
              </BannerHeadingText>
              <BannerHeadingDescription>
                Help us get to know you better for a personalized experience.
              </BannerHeadingDescription>
              <BannerButton>Complete Profile</BannerButton>
            </BannerText>
            <Image
              src={DoctorBanner}
              height={200}
              width={200}
              alt="Doctor Banner"
            />
          </BannerSection>
        </LeftSection>
        <RightSection>
          <ScheduleSection>
            <HeadingSmall>Appointment History</HeadingSmall>
            <NextAppointmentBox>
              {nextAppointment ? (
                <>
                  <DoctorInfo>
                    <DoctorImageContainer>
                      <Image
                        src={getAvatarSrc(nextAppointment.image)}
                        alt={nextAppointment.doctor?.name || "Doctor"}
                        width={48}
                        height={48}
                        style={{
                          objectFit: "cover",
                          width: "100%",
                          height: "100%",
                        }}
                      />
                    </DoctorImageContainer>
                    <DoctorDetails>
                      <HistoryRow>
                        <DoctorName>
                          {nextAppointment.name || "N/A"}{" "}
                          <Duration>
                            <Image
                              src={HourGlass}
                              alt={nextAppointment.doctor?.name || "Doctor"}
                              width={12}
                              height={12}
                            />
                            {nextAppointment.duration} hrs
                          </Duration>
                        </DoctorName>

                        <DoctorStatus> {nextAppointment.status}</DoctorStatus>
                      </HistoryRow>

                      <DoctorDesignation>
                        {nextAppointment.doctor?.name || "N/A"}
                      </DoctorDesignation>
                    </DoctorDetails>
                  </DoctorInfo>
                  <AppointmentDetails>
                    <HistoryRowLeft>
                      <DateText>
                        <FaCalendar />
                        {nextAppointment.date}
                      </DateText>

                      <DateText>
                        {" "}
                        <FaClock />
                        {nextAppointment.time}
                      </DateText>
                    </HistoryRowLeft>

                    <HistoryRow>
                      <DateTextNew>Rs. {nextAppointment.amount}</DateTextNew>
                      <DateTextNewTwo>
                        {nextAppointment.paymentStatus}
                      </DateTextNewTwo>
                    </HistoryRow>
                  </AppointmentDetails>
                </>
              ) : (
                <div>No upcoming appointments</div>
              )}
            </NextAppointmentBox>
          </ScheduleSection>
        </RightSection>
      </BottomRow>
    </Wrapper>
  );
};

export default PatientDashboardStats;
