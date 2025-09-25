import React, { useEffect } from "react";
import styled from "@emotion/styled";
import { AiOutlinePlus } from "react-icons/ai";
import DoctorOne from "@/public/dashboard/admin/doctor-list/DoctorOne.svg";
import DoctorTwo from "@/public/dashboard/admin/doctor-list/DoctorTwo.svg";
import DoctorThree from "@/public/dashboard/admin/doctor-list/DoctorThree.svg";
import DoctorFour from "@/public/dashboard/admin/doctor-list/DoctorFour.svg";
import DoctorBanner from "@/public/dashboard/admin/doctor-banner/DoctorBanner.svg";
import Image from "next/image";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store/store";
import { useAppDispatch } from "@/app/hooks/useAppDispatch"; // New import
import {
  fetchMedicalTeamStatus,
  selectMedicalTeamStatus,
  selectDashboardStatus,
} from "@/app/store/slices/dashboardSlice";

import ServiceOne from "@/public/dashboard/admin/service/ServiceOne.svg";
import ServiceTwo from "@/public/dashboard/admin/service/ServiceTwo.svg";
import ServiceThree from "@/public/dashboard/admin/service/ServiceThree.svg";
import ServiceFour from "@/public/dashboard/admin/service/ServiceFour.svg";
import ServiceFive from "@/public/dashboard/admin/service/ServiceFive.svg";
import ServiceSix from "@/public/dashboard/admin/service/ServiceSix.svg";
import IndependentBoxSection from "../shared/IndependentBoxSection";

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

const BoxSection = styled.div`
  display: grid;
  grid-template-rows: repeat(2, 1fr); // 2 rows
  grid-auto-flow: column; // fill columns automatically
  gap: 1em;
  height: 300px; // fixed height
`;

const Box = styled.div`
  border: 1px solid var(--stroke);
  border-radius: 12px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const IconWrapper = styled.div`
  border: 1px solid black;
  border-radius: 8px;
  padding: 2px;
`;

const BoxWrapper = styled.div`
  display: flex;

  flex-direction: column;
  gap: 0.2em;
`;
const BoxRowOne = styled.div`
  display: flex;
  justify-content: space-between;
`;
const BoxRowTwo = styled.div`
  font-weight: 600;
`;
const BoxRowThree = styled.div`
  display: flex;
  justify-content: end;
`;

const SeeMoreText = styled.div`
  border: 1px solid var(--color-primary);
  color: var(--color-primary);
  padding: 4px;
  border-radius: 12px;

  &:hover {
    border: 1px solid var(--color-primary);
    color: var(--color-white);
    background: var(--color-primary);
  }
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
`;

const doctors = [
  {
    name: "Dr. Omar Bergson",
    designation: "Cardiologist",
    img: DoctorOne,
    availability: "Available",
  },
  {
    name: "Dr. Wilson Dias",
    designation: "Dermatologist",
    img: DoctorTwo,
    availability: "Available",
  },
  {
    name: "Dr. Simon Crowell",
    designation: "General Paediatrician",
    img: DoctorThree,
    availability: "Unavailable",
  },
  {
    name: "Dr. Cameron Williamson",
    designation: "Neurologist",
    img: DoctorFour,
    availability: "Unavailable",
  },
  {
    name: "Dr. Omar Bergson",
    designation: "Cardiologist",
    img: DoctorOne,
    availability: "Available",
  },
  {
    name: "Dr. Wilson Dias",
    designation: "Dermatologist",
    img: DoctorTwo,
    availability: "Available",
  },
  {
    name: "Dr. Simon Crowell",
    designation: "General Paediatrician",
    img: DoctorThree,
    availability: "Unavailable",
  },
  {
    name: "Dr. Cameron Williamson",
    designation: "Neurologist",
    img: DoctorFour,
    availability: "Unavailable",
  },
  {
    name: "Dr. Omar Bergson",
    designation: "Cardiologist",
    img: DoctorOne,
    availability: "Available",
  },
  {
    name: "Dr. Wilson Dias",
    designation: "Dermatologist",
    img: DoctorTwo,
    availability: "Available",
  },
  {
    name: "Dr. Simon Crowell",
    designation: "General Paediatrician",
    img: DoctorThree,
    availability: "Unavailable",
  },
  {
    name: "Dr. Cameron Williamson",
    designation: "Neurologist",
    img: DoctorFour,
    availability: "Unavailable",
  },
  {
    name: "Dr. Omar Bergson",
    designation: "Cardiologist",
    img: DoctorOne,
    availability: "Available",
  },
  {
    name: "Dr. Wilson Dias",
    designation: "Dermatologist",
    img: DoctorTwo,
    availability: "Available",
  },
  {
    name: "Dr. Simon Crowell",
    designation: "General Paediatrician",
    img: DoctorThree,
    availability: "Unavailable",
  },
  {
    name: "Dr. Cameron Williamson",
    designation: "Neurologist",
    img: DoctorFour,
    availability: "Unavailable",
  },
];

const servicesList = [
  {
    icon: ServiceOne,
    number: 10,
    serviceName: "Total Appointment",
    href: "",
  },
  {
    icon: ServiceTwo,
    number: 10,
    serviceName: "Total Doctors",
    href: "#",
  },
  {
    icon: ServiceThree,
    number: 10,
    serviceName: "Total Patients",
    href: "#",
  },
  {
    icon: ServiceFour,
    number: 10,
    serviceName: "Total Services",
    href: "#",
  },
  {
    icon: ServiceFive,
    number: 10,
    serviceName: "Active Consultation",
    href: "#",
  },
  {
    icon: ServiceSix,
    number: 10,
    serviceName: "Active Lab Test",
    href: "#",
  },
];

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

const DoctorImage = styled.img`
  width: 48px;
  height: 48px;
  border-radius: 50%;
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
    status === "Available"
      ? "green"
      : status === "Unavailable"
      ? "red"
      : "orange"};
  border: 1px solid
    ${({ status }) =>
      status === "Available"
        ? "green"
        : status === "Unavailable"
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
    status === "Available"
      ? "green"
      : status === "Unavailable"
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
  const dispatch = useAppDispatch();
  const clinicId = useSelector((state: RootState) => state.clinic.clinic?.data.id);
  const medicalTeamStatus = useSelector(selectMedicalTeamStatus);
  const dashboardStatus = useSelector(selectDashboardStatus);

  useEffect(() => {
    if (clinicId) {
      dispatch(fetchMedicalTeamStatus(String(clinicId)));
    }
  }, [dispatch, clinicId]);

  useEffect(() => {
    if (dashboardStatus === "succeeded" && medicalTeamStatus) {
      console.log("Medical Team Status:", medicalTeamStatus);
    }
  }, [dashboardStatus, medicalTeamStatus]);

  return (
    <Wrapper>
      <TopRow>
        <GreetingText>
          <GreetingTextHeading>Good Morning!</GreetingTextHeading>
          <GreetingTextDescription>
            Good luck for an Eventful Day Ahead
          </GreetingTextDescription>
        </GreetingText>
        <AddAppointmentButton>
          <AiOutlinePlus size={20} />
          New Appointment
        </AddAppointmentButton>
      </TopRow>
      <BottomRow>
        <LeftSection>
          {/* <BoxSection>
            {servicesList.map((service, index) => (
              <Box>
                <BoxWrapper>
                  <BoxRowOne>
                    <IconWrapper>
                      <Image
                        src={service.icon}
                        height={24}
                        width={24}
                        alt="Doctor Banner"
                      />
                    </IconWrapper>

                    <AvailabilityText>{service.number}</AvailabilityText>
                  </BoxRowOne>
                  <BoxRowTwo>{service.serviceName}</BoxRowTwo>
                </BoxWrapper>
                <BoxRowThree>
                  <SeeMoreText>See More</SeeMoreText>
                </BoxRowThree>
              </Box>
            ))}
          </BoxSection> */}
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
                {doctors.map((doctor, index) => (
                  <DoctorItem key={index}>
                    <DoctorInfo>
                      <DoctorImage src={doctor.img.src} alt={doctor.name} />
                      <DoctorDetails>
                        <DoctorName>{doctor.name}</DoctorName>
                        <DoctorDesignation>
                          {doctor.designation}
                        </DoctorDesignation>
                      </DoctorDetails>
                    </DoctorInfo>
                    <DoctorAvailability status={doctor.availability}>
                      <AvailabilityDot status={doctor.availability} />
                      {doctor.availability}
                    </DoctorAvailability>
                  </DoctorItem>
                ))}
              </ListContainer>
            </DoctorsList>
          </ScheduleSection>
        </RightSection>
      </BottomRow>
    </Wrapper>
  );
};

export default DashboardStats;
