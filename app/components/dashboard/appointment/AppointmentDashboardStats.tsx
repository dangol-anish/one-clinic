import styled from "@emotion/styled";
import {
  AiOutlinePlus,
  AiOutlineCalendar,
  AiOutlineClockCircle,
  AiOutlineUser,
} from "react-icons/ai";
import DoctorOne from "@/public/dashboard/admin/doctor-list/DoctorOne.svg";
import DoctorTwo from "@/public/dashboard/admin/doctor-list/DoctorTwo.svg";
import DoctorThree from "@/public/dashboard/admin/doctor-list/DoctorThree.svg";
import DoctorFour from "@/public/dashboard/admin/doctor-list/DoctorFour.svg";
import PatientBanner from "@/public/dashboard/patient/patient-banner/PatientBanner.svg";
import Image from "next/image";

import ServiceOne from "@/public/dashboard/admin/service/ServiceOne.svg";
import ServiceTwo from "@/public/dashboard/admin/service/ServiceTwo.svg";
import ServiceThree from "@/public/dashboard/admin/service/ServiceThree.svg";
import ServiceFour from "@/public/dashboard/admin/service/ServiceFour.svg";
import ServiceFive from "@/public/dashboard/admin/service/ServiceFive.svg";
import ServiceSix from "@/public/dashboard/admin/service/ServiceSix.svg";

import React, { useState } from "react";
import AddPatientModal from "@/app/components/dashboard/patient/AddPatientModal";
import AppointmentBanner from "@/public/dashboard/appointment/Banner.svg";
import App from "next/app";
import Profile from "@/public/dashboard/appointment/profile/Profile.svg";
import Doctor from "@/public/dashboard/appointment/profile/Doctor.svg";
import { useRouter } from "next/navigation";
import AddAppointmentSearchModal from "./AddAppointmentSearchModal";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1em;
`;

const AppointmentTitle = styled.div`
  font-size: 20px;
`;
const AppointmentCard = styled.div`
  display: flex;
  margin-top: 1em;
  padding: 0.5em 0.5em;
  border: 1px solid var(--stroke);
  border-radius: 12px;

  align-items: center;
  justify-content: space-between;
`;
const ImageSection = styled.div``;
const AppointmentDetails = styled.div`
  display: flex;
  gap: 1em;
`;
const AppointmentName = styled.div``;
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
    gender === "female"
      ? "#e75480" // pink
      : "#3498db"}; // blue for male or default
`;
const AppointmentBadge = styled.div`
  background: var(--color-secondary);
  padding: 0.5em 1em;
  border-radius: 12px;
  color: var(--color-primary);
`;
const PersonBloodGroup = styled.div``;
const AppointmentDate = styled.div`
  display: flex;
  align-items: center;
`;
const AppointmentTime = styled.div`
  display: flex;
  align-items: center;
`;

const SectionBreaker = styled.div`
  display: flex;
  flex-direction: column;
`;
const AppointmentLeft = styled.div``;
const AppointmentRight = styled.div`
  display: flex;
  flex-direction: column;
`;
const AppointmentDoctorName = styled.div`
  font-size: 14px;
`;
const AppointmentCardDoctor = styled.div`
  display: flex;
  gap: 1em;
  border: 1px solid var(--stroke);
  padding: 0.5em;
  border-radius: 12px;
  background: var(--stroke);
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
const AppointmentButton = styled.div`
  border: 1px solid var(--color-primary);
  padding: 8px 32px;
  border-radius: 12px;
  cursor: pointer;

  &:hover {
    background-color: var(--color-primary);
    color: white; /* text and icon color */
  }
`;
const HighlightText = styled.span`
  color: var(--color-highlight);
`;

const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const BottomRow = styled.div`
  display: flex;
  gap: 1em;
  margin-top: 1em;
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
  width: 100%;
  display: flex;

  gap: 1em;
`;

const LeftPart = styled.div`
  width: 65%;
  display: flex;
  flex-direction: column;
`;

const BannerSection = styled.div`
  background: #feedde;
  width: 33%;
  border-radius: 24px;
  padding: 16px 24px;
  display: flex;
  justify-content: center;
  gap: 24px;
  flex-direction: column;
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
  grid-template-rows: repeat(1, 1fr); // 2 rows
  grid-auto-flow: column; // fill columns automatically
  gap: 1em;
  height: 160px; // fixed height

  width: 100%;
`;

const AppointmentSchedule = styled.div``;

const Box = styled.div`
  border: 1px solid var(--stroke);
  border-radius: 12px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  max-height: 140px;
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
  letter-spacing: 140%;
  padding-bottom: 0.1em;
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
`;

const AddPatientButton = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5em;
  padding: 8px 16px;
  border: 1px solid var(--color-highlight);
  border-radius: 16px;
  cursor: pointer;
  font-weight: 500;
  font-size: 14px;
  color: var(--color-highlight);
  transition: all 0.3s;

  &:hover {
    background-color: var(--color-highlight);
    color: white;

    svg {
      color: white;
      border-color: white; /* Make the circle border white on hover */
    }
  }

  svg {
    width: 20px;
    height: 20px;
    border: 1px solid var(--color-highlight);
    border-radius: 50%;
    padding: 2px;
    transition: all 0.3s;
    color: var(--color-highlight);
  }
`;

const AppointmentDashboardStats = () => {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true); // opens the modal
  };
  const handleCloseModal = () => setIsModalOpen(false);

  const handleSubmitPatient = (patientData: any) => {
    console.log("New Patient Data:", patientData);
    // Here you can send data to API or update state
  };

  return (
    <Wrapper>
      <BottomRow>
        <LeftSection>
          <LeftPart>
            <BoxSection>
              {servicesList.map((service, index) => (
                <Box key={index}>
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
            </BoxSection>
            <AppointmentSchedule>
              <AppointmentTitle>
                Next Appointment in: <HighlightText>4hr 32min</HighlightText>
              </AppointmentTitle>
              <AppointmentCard>
                <AppointmentDetails>
                  <ImageSection>
                    <Image
                      src={Profile}
                      height={50}
                      width={50}
                      alt="Doctor Banner"
                    />
                  </ImageSection>
                  <SectionBreaker>
                    <AppointmentName>Cameron Williamson</AppointmentName>
                    <PersonDetails>
                      <PersonAge>34</PersonAge>
                      <PersonGender gender="male">
                        <span style={{ fontSize: 18 }}>
                          {/* Unicode male icon */}♂
                        </span>
                      </PersonGender>
                      <PersonBloodGroup>A+</PersonBloodGroup>
                    </PersonDetails>
                  </SectionBreaker>
                </AppointmentDetails>
                <AppointmentBadge>
                  <AppointmentDate>
                    <AiOutlineCalendar
                      style={{ marginRight: 6, verticalAlign: "middle" }}
                    />
                    Mon, Feb 3rd
                  </AppointmentDate>
                  <AppointmentTime>
                    <AiOutlineClockCircle
                      style={{ marginRight: 6, verticalAlign: "middle" }}
                    />
                    12:00 - 1:30pm
                  </AppointmentTime>
                </AppointmentBadge>
                <AppointmentCardDoctor>
                  <AppointmentLeft>
                    <Image
                      src={Doctor}
                      height={60}
                      width={60}
                      alt="Doctor Banner"
                    />
                  </AppointmentLeft>
                  <AppointmentRight>
                    <AppointmentDoctorName>
                      Dr. Jenny Shrestha
                    </AppointmentDoctorName>
                    <AppointmentDoctorSpecialty>
                      Specialization
                    </AppointmentDoctorSpecialty>
                    <AppointmentDoctorDetails>
                      <AppointmentDoctorTime>
                        <AiOutlineClockCircle
                          style={{
                            marginRight: 4,
                            verticalAlign: "middle",
                          }}
                        />
                        6 yrs
                      </AppointmentDoctorTime>
                      <AppointmentDoctorServed>
                        <AiOutlineUser
                          style={{
                            marginRight: 4,
                            verticalAlign: "middle",
                          }}
                        />
                        500 served
                      </AppointmentDoctorServed>
                    </AppointmentDoctorDetails>
                  </AppointmentRight>
                </AppointmentCardDoctor>
                <AppointmentButton>View</AppointmentButton>
              </AppointmentCard>
            </AppointmentSchedule>
          </LeftPart>

          <BannerSection>
            <BannerHeadingText>Create a New Appointment</BannerHeadingText>
            <BannerText>
              <Image
                src={AppointmentBanner}
                height={150}
                width={150}
                alt="Doctor Banner"
              />
              <BannerColumn>
                <BannerHeadingDescription>
                  A few more details for a complete experience
                </BannerHeadingDescription>
                <AddPatientButton onClick={handleOpenModal}>
                  <AiOutlinePlus />
                  Create Appointment
                </AddPatientButton>
              </BannerColumn>
            </BannerText>
          </BannerSection>
        </LeftSection>
      </BottomRow>
      {isModalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "white",
              borderRadius: "12px",
              padding: "24px",
              minWidth: "400px",
              maxWidth: "90%",
            }}
          >
            <AddAppointmentSearchModal onClose={handleCloseModal} />
          </div>
        </div>
      )}
    </Wrapper>
  );
};

export default AppointmentDashboardStats;
