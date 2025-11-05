"use client";
import React from "react";
import styled from "@emotion/styled";
import { AiOutlinePlus } from "react-icons/ai";
import Image from "next/image";
import DoctorBanner from "@/public/dashboard/admin/doctor-banner/DoctorBanner.svg";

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
  font-size: 16px;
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
`;

const DoctorName = styled.div`
  font-size: 16px;
  font-weight: 400;
  color: var(--text-primary);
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
  width: 50%;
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

const StatTitle = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
`;

const StatValue = styled.div`
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
`;

const PatientDashboardStats = () => {
  return (
    <Wrapper>
      <TopRow>
        <GreetingText>
          <GreetingTextHeading>Good Morning, Anish!</GreetingTextHeading>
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
                <StatTitle>Upcoming Appointments</StatTitle>
                <StatValue>3</StatValue>
              </StatBox>
              <StatBox>
                <StatTitle>Past Appointments</StatTitle>
                <StatValue>12</StatValue>
              </StatBox>
              <StatBox>
                <StatTitle>Total Spent</StatTitle>
                <StatValue>$ 1,200</StatValue>
              </StatBox>
            </StatsRow>
            <StatsRow>
              <StatBox>
                <StatTitle>Health Records</StatTitle>
                <StatValue>5</StatValue>
              </StatBox>
              <StatBox>
                <StatTitle>Prescriptions</StatTitle>
                <StatValue>2</StatValue>
              </StatBox>
              <StatBox>
                <StatTitle>Lab Results</StatTitle>
                <StatValue>4</StatValue>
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
            <HeadingSmall>Your Next Appointment</HeadingSmall>
            <NextAppointmentBox>
              <DoctorInfo>
                <DoctorImageContainer>
                  <Image
                    src={"/dashboard/admin/photo/Photo.svg"}
                    alt={"Dr. John Doe"}
                    width={48}
                    height={48}
                    style={{ objectFit: "cover", width: "100%", height: "100%" }}
                  />
                </DoctorImageContainer>
                <DoctorDetails>
                  <DoctorName>Dr. John Doe</DoctorName>
                  <DoctorDesignation>
                    Cardiologist
                  </DoctorDesignation>
                </DoctorDetails>
              </DoctorInfo>
              <AppointmentDetails>
                <span>Date: Nov 10, 2025</span>
                <span>Time: 10:00 AM</span>
              </AppointmentDetails>
            </NextAppointmentBox>
          </ScheduleSection>
        </RightSection>
      </BottomRow>
    </Wrapper>
  );
};

export default PatientDashboardStats;