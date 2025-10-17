import React, { useState, useEffect } from "react";
import styled from "@emotion/styled";
import { AiOutlinePlus } from "react-icons/ai";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/app/store/store";
import {
  selectAdminDashboardData,
  selectDashboardStatus,
} from "@/app/store/slices/dashboardSlice";
import { getAvatarSrc } from "@/app/utils/imageUtils";
import AddAppointmentSearchModal from "../admin/appointment/AddAppointmentSearchModal";
import AddAppointmentModal from "../admin/appointment/AddAppointmentModal";
import AddPatientModal from "../patient/AddPatientModal";
import {
  fetchPatientsForAppointment,
  setSelectedPatient as setReduxSelectedPatient,
  setClinicId,
  Patient as ReduxPatient,
} from "@/app/store/slices/appointmentBookingSlice";
import { toast } from "react-toastify";

import IndependentBoxSection from "../shared/IndependentBoxSection";

import DefaultPerson from "@/public/dashboard/admin/photo/Photo.svg";
import { capitalizeFirst } from "@/app/utils/capitalizeFirst";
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

const AvailabilityBox = styled.div`
  display: flex;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  padding: 8px 36px;
  justify-content: space-between;
`;
const AvailableBox = styled.div`
  display: flex;
  flex-direction: column;
`;
const UnavailableBox = styled.div``;
const OnLeaveBox = styled.div``;
const DoctorsList = styled.div``;
const ListContainer = styled.div`
  min-height: 335px;
  max-height: 335px; // fixed height for scrolling
  overflow-y: auto; // makes it scrollable vertically

  border-radius: 8px;
  padding: 8px 0; // only top and bottom padding

  /* Hide scrollbar for Chrome, Safari and Opera */
  &::-webkit-scrollbar {
    display: none;
  }

  /* Hide scrollbar for IE, Edge and Firefox */
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
`;

const DoctorItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 16px;
  margin-bottom: 8px;
  background: white;

  border-bottom: 1px solid var(--stroke);
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background-color: #f5f5f5;
  }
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

const DoctorAvailability = styled.div<{ status: string }>`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 500;
  color: ${({ status }) =>
    status === "available"
      ? "green"
      : status === "unavailable"
      ? "red"
      : "orange"};
  border: 1px solid
    ${({ status }) =>
      status === "available"
        ? "green"
        : status === "unavailable"
        ? "red"
        : "orange"};
  border-radius: 16px;
  padding: 4px 8px;
`;

const AvailabilityDot = styled.span<{ status: string }>`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: ${({ status }) =>
    status === "available"
      ? "green"
      : status === "unavailable"
      ? "red"
      : "orange"};
`;

const AvailabilityText = styled.div`
  font-size: 16px;
  font-weight: 400;
`;
const AvailabilityNumber = styled.div`
  font-size: 24px;
  font-weight: 400;
`;
const AvailabilitySubText = styled.div`
  font-size: 12px;
  color: var(--text-secondary);
  font-weight: 400;
  display: flex;
  align-items: center;
`;
const AvailabilityBottom = styled.div`
  display: flex;
  gap: 0.3em;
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

const DashboardStats = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [activeModal, setActiveModal] = useState<
    "search" | "addPatient" | "addAppointment" | null
  >(null);

  const adminDashboardData = useSelector(selectAdminDashboardData);
  const dashboardStatus = useSelector(selectDashboardStatus);

  const medicalTeamStatus = adminDashboardData?.medicalTeamStatus;
  const medicalTeamDetails = adminDashboardData?.medicalTeamDetails || [];

  const handleSubmitPatient = (patientData: any) => {
    console.log("New Patient Data:", patientData);
    setActiveModal(null);
  };

  return (
    <Wrapper>
      <TopRow>
        <GreetingText>
          <GreetingTextHeading>Good Morning!</GreetingTextHeading>
          <GreetingTextDescription>
            Good luck for an Eventful Day Ahead
          </GreetingTextDescription>
        </GreetingText>
        <AddAppointmentButton onClick={() => setActiveModal("search")}>
          <AiOutlinePlus size={20} />
          New Appointment
        </AddAppointmentButton>
      </TopRow>
      <BottomRow>
        <LeftSection>
          <IndependentBoxSection width="100%" />

          <BannerSection>
            <BannerText>
              <BannerHeadingText>
                Complete Your Clinic Profile
              </BannerHeadingText>
              <BannerHeadingDescription>
                A few more details for a complete experience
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
            <HeadingSmall>Doctor's Schedule</HeadingSmall>
            <AvailabilityBox>
              <AvailableBox>
                <AvailabilityText>Available</AvailabilityText>
                <AvailabilityBottom>
                  <AvailabilityNumber>
                    {medicalTeamStatus?.available || 0}
                  </AvailabilityNumber>
                  <AvailabilitySubText>Total</AvailabilitySubText>
                </AvailabilityBottom>
              </AvailableBox>
              <UnavailableBox>
                <AvailabilityText>Unavailable</AvailabilityText>
                <AvailabilityBottom>
                  <AvailabilityNumber>
                    {medicalTeamStatus?.unavailable || 0}
                  </AvailabilityNumber>
                  <AvailabilitySubText>Total</AvailabilitySubText>
                </AvailabilityBottom>
              </UnavailableBox>
              <OnLeaveBox>
                <AvailabilityText>On Leave</AvailabilityText>
                <AvailabilityBottom>
                  <AvailabilityNumber>
                    {medicalTeamStatus?.onLeave || 0}
                  </AvailabilityNumber>
                  <AvailabilitySubText>Total</AvailabilitySubText>
                </AvailabilityBottom>
              </OnLeaveBox>
            </AvailabilityBox>

            <DoctorsList>
              <HeadingSmall>List of Doctors</HeadingSmall>
              <ListContainer>
                {dashboardStatus === "loading" && <p>Loading doctors...</p>}
                {dashboardStatus === "succeeded" &&
                  medicalTeamDetails.length === 0 && <p>No doctors found.</p>}
                {dashboardStatus === "succeeded" &&
                  medicalTeamDetails.length > 0 &&
                  medicalTeamDetails.map((doctor, index) => (
                    <DoctorItem key={index}>
                      <DoctorInfo>
                        <DoctorImageContainer>
                          <Image
                            src={getAvatarSrc(doctor.image)}
                            alt={doctor.name}
                            width={48}
                            height={48}
                            style={{ objectFit: "cover", width: "100%", height: "100%" }}
                          />
                        </DoctorImageContainer>
                        <DoctorDetails>
                          <DoctorName>{doctor.name}</DoctorName>
                          <DoctorDesignation>
                            {doctor.speciality || "N/A"}
                          </DoctorDesignation>
                        </DoctorDetails>
                      </DoctorInfo>
                      <DoctorAvailability status={doctor.status.toLowerCase()}>
                        <AvailabilityDot status={doctor.status.toLowerCase()} />
                        {capitalizeFirst(doctor.status.toLowerCase())}
                      </DoctorAvailability>
                    </DoctorItem>
                  ))}
              </ListContainer>
            </DoctorsList>
          </ScheduleSection>
        </RightSection>
      </BottomRow>

      {activeModal === "search" && (
        <div>
          <div>
            <AddAppointmentSearchModal
              onClose={() => setActiveModal(null)}
              onOpenAddPatient={() => setActiveModal("addPatient")}
              onOpenAddAppointment={() => setActiveModal("addAppointment")}
            />
          </div>
        </div>
      )}
      {activeModal === "addPatient" && (
        <AddPatientModal
          isOpen={true}
          onClose={() => setActiveModal(null)}
          onSubmit={handleSubmitPatient}
        />
      )}
      {activeModal === "addAppointment" && (
        <AddAppointmentModal
          isOpen={true}
          onClose={() => setActiveModal(null)}
          patientId=""
          patientName=""
        />
      )}
    </Wrapper>
  );
};

export default DashboardStats;
