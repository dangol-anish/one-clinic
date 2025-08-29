"use client";

import React from "react";
import styled from "@emotion/styled";
import Image from "next/image";

// Appointment type
interface Appointment {
  id: number;
  patientName: string;
  treatment: string;
  duration: string;
  doctor: string;
  time: string; // HH:mm
  status: "Upcoming" | "Completed" | "Cancelled";
  price: string;
  paid: boolean;
  avatar: string;
}

// Mock data: 10 appointments for Aug 29
const mockAppointments: Appointment[] = [
  {
    id: 1,
    patientName: "Patient Name",
    treatment: "Botox",
    duration: "4 - 8 Hrs",
    doctor: "Dr. Cameron Williamson",
    time: "09:23",
    status: "Upcoming",
    price: "Rs.500",
    paid: true,
    avatar: "/dashboard/admin/doctor-list/DoctorOne.svg",
  },
  {
    id: 2,
    patientName: "Patient Name",
    treatment: "Botox",
    duration: "2 - 4 Hrs",
    doctor: "Dr. Cameron Williamson",
    time: "09:23",
    status: "Upcoming",
    price: "Rs.500",
    paid: true,
    avatar: "/dashboard/admin/doctor-list/DoctorTwo.svg",
  },
  {
    id: 3,
    patientName: "Patient Name",
    treatment: "Botox",
    duration: "1 Hr",
    doctor: "Dr. Cameron Williamson",
    time: "10:00",
    status: "Upcoming",
    price: "Rs.500",
    paid: true,
    avatar: "/dashboard/admin/doctor-list/DoctorThree.svg",
  },
  {
    id: 4,
    patientName: "Patient Name",
    treatment: "Botox",
    duration: "3 Hrs",
    doctor: "Dr. Cameron Williamson",
    time: "11:30",
    status: "Upcoming",
    price: "Rs.500",
    paid: true,
    avatar: "/dashboard/admin/doctor-list/DoctorFour.svg",
  },
  {
    id: 5,
    patientName: "Patient Name",
    treatment: "Botox",
    duration: "2 Hrs",
    doctor: "Dr. Cameron Williamson",
    time: "12:15",
    status: "Upcoming",
    price: "Rs.500",
    paid: true,
    avatar: "/dashboard/admin/doctor-list/DoctorOne.svg",
  },
  {
    id: 6,
    patientName: "Patient Name",
    treatment: "Botox",
    duration: "5 Hrs",
    doctor: "Dr. Cameron Williamson",
    time: "13:45",
    status: "Upcoming",
    price: "Rs.500",
    paid: true,
    avatar: "/dashboard/admin/doctor-list/DoctorTwo.svg",
  },
  {
    id: 7,
    patientName: "Patient Name",
    treatment: "Botox",
    duration: "2 Hrs",
    doctor: "Dr. Cameron Williamson",
    time: "14:00",
    status: "Upcoming",
    price: "Rs.500",
    paid: true,
    avatar: "/dashboard/admin/doctor-list/DoctorThree.svg",
  },
  {
    id: 8,
    patientName: "Patient Name",
    treatment: "Botox",
    duration: "1 Hr",
    doctor: "Dr. Cameron Williamson",
    time: "15:20",
    status: "Upcoming",
    price: "Rs.500",
    paid: true,
    avatar: "/dashboard/admin/doctor-list/DoctorFour.svg",
  },
  {
    id: 9,
    patientName: "Patient Name",
    treatment: "Botox",
    duration: "1 Hr",
    doctor: "Dr. Cameron Williamson",
    time: "16:40",
    status: "Upcoming",
    price: "Rs.500",
    paid: true,
    avatar: "/dashboard/admin/doctor-list/DoctorOne.svg",
  },
  {
    id: 10,
    patientName: "Patient Name",
    treatment: "Botox",
    duration: "2 Hrs",
    doctor: "Dr. Cameron Williamson",
    time: "18:00",
    status: "Upcoming",
    price: "Rs.500",
    paid: true,
    avatar: "/dashboard/admin/doctor-list/DoctorTwo.svg",
  },
];

// Helper function to convert time to minutes for positioning
const timeToMinutes = (time: string): number => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

// Helper function to calculate position based on time
const getTimePosition = (time: string): number => {
  const minutes = timeToMinutes(time);
  const startOfDay = 0; // 00:00
  const pixelsPerMinute = 3; // Adjust this to control spacing
  return (minutes - startOfDay) * pixelsPerMinute;
};

const DailyCalendar: React.FC = () => {
  // Sort appointments by time
  const sortedAppointments = [...mockAppointments].sort(
    (a, b) => timeToMinutes(a.time) - timeToMinutes(b.time)
  );

  return (
    <Wrapper>
      <DayHeader>Friday, Aug 29</DayHeader>
      <TimelineContainer>
        <VerticalLine />

        {/* Render time markers and appointments */}
        {sortedAppointments.map((appt, index) => (
          <TimelineItem key={appt.id} top={getTimePosition(appt.time)}>
            <TimeMarker>
              <TimeLabel>{appt.time}</TimeLabel>
              <TimePeriod>Am</TimePeriod>
              <Dot />
            </TimeMarker>

            <AppointmentCard>
              <TopRow>
                <span>{appt.patientName}</span>
                <Actions>
                  <ActionLink>Reschedule</ActionLink>
                  <ActionLink>Cancel</ActionLink>
                  <ActionLink>Mark Complete</ActionLink>
                </Actions>
              </TopRow>
              <MiddleRow>
                <Avatar>
                  <Image
                    src={appt.avatar}
                    alt="avatar"
                    width={40}
                    height={40}
                  />
                </Avatar>
                <Details>
                  <Treatment>
                    {appt.treatment} <Duration>⏳ {appt.duration}</Duration>
                  </Treatment>
                  <Doctor>{appt.doctor}</Doctor>
                </Details>
              </MiddleRow>
              <BottomRow>
                <Status upcoming={appt.status === "Upcoming"}>
                  {appt.status}
                </Status>
                <Price>
                  {appt.price} {appt.paid && <PaidTag>Paid</PaidTag>}
                </Price>
              </BottomRow>
            </AppointmentCard>
          </TimelineItem>
        ))}
      </TimelineContainer>
    </Wrapper>
  );
};

export default DailyCalendar;

// =================== styled =====================

const Wrapper = styled.div`
  padding: 1rem 2rem;
  font-family: "Inter", sans-serif;
`;

const DayHeader = styled.h2`
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 1rem;
`;

const TimelineContainer = styled.div`
  position: relative;
  min-height: 800px;
`;

const VerticalLine = styled.div`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 60px;
  width: 2px;
  background: #e5e5e5;
  z-index: 0;
`;

const TimelineItem = styled.div<{ top: number }>`
  position: absolute;
  top: ${({ top }) => top}px;
  left: 0;
  right: 0;
  display: flex;
  align-items: flex-start;
  z-index: 1;
`;

const TimeMarker = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 70px;
  position: relative;
`;

const TimeLabel = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin-bottom: 2px;
`;

const TimePeriod = styled.div`
  font-size: 10px;
  color: #999;
  margin-bottom: 8px;
`;

const Dot = styled.div`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #a78bfa;
  position: relative;
  z-index: 2;
  margin-left: 15px; /* Offset to align with vertical line */
`;

const AppointmentCard = styled.div`
  background: #f6f3ff;
  border-radius: 12px;
  border: 1px solid #eee;
  padding: 16px;
  margin-left: 20px;
  flex: 1;
  max-width: 400px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
`;

const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 12px;
`;

const Actions = styled.div`
  display: flex;
  gap: 12px;
`;

const ActionLink = styled.a`
  font-size: 12px;
  color: #6366f1;
  cursor: pointer;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const MiddleRow = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 12px;
`;

const Avatar = styled.div`
  margin-right: 12px;

  img {
    border-radius: 50%;
  }
`;

const Details = styled.div`
  display: flex;
  flex-direction: column;
`;

const Treatment = styled.div`
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 4px;
`;

const Duration = styled.span`
  color: #f87171;
  font-size: 12px;
  font-weight: 400;
  margin-left: 6px;
`;

const Doctor = styled.div`
  font-size: 12px;
  color: #666;
`;

const BottomRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Status = styled.div<{ upcoming?: boolean }>`
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 500;
  border: 1px solid ${({ upcoming }) => (upcoming ? "#f87171" : "#22c55e")};
  color: ${({ upcoming }) => (upcoming ? "#f87171" : "#22c55e")};
  background: ${({ upcoming }) => (upcoming ? "#fef2f2" : "#f0fdf4")};
`;

const Price = styled.div`
  font-size: 12px;
  font-weight: 500;
  color: #333;
`;

const PaidTag = styled.span`
  margin-left: 6px;
  color: #22c55e;
  font-weight: 500;
`;
