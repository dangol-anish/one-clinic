import React, { useState, useEffect } from "react";
import styled from "@emotion/styled";
import {
  AiOutlinePlus,
  AiOutlineCalendar,
  AiOutlineClockCircle,
  AiOutlineUser,
} from "react-icons/ai";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchNextUpcomingAppointment,
  selectNextUpcomingAppointment,
  selectDashboardStatus,
} from "@/app/store/slices/dashboardSlice";
import { AppDispatch, RootState } from "@/app/store/store";
import AddAppointmentSearchModal from "./AddAppointmentSearchModal";
import AddAppointmentModal from "./AddAppointmentModal";
import AddPatientModal from "@/app/components/dashboard/patient/AddPatientModal";
import IndependentBoxSectionTop from "../../shared/IndependentBoxSectionTop";
import AppointmentBanner from "@/public/dashboard/appointment/Banner.svg";
import { base64ToDataUrl } from "@/app/utils/base64ToUrl";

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
  padding: 0.5em;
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
  color: ${({ gender }) => (gender === "female" ? "#e75480" : "#3498db")};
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
const DoctorImageWrapper = styled.div`
  border-radius: 50%;
  overflow: hidden;
  width: 50px;
  height: 50px;
`;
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
    color: white;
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
    color: white;
    border-color: var(--color-primary);
  }
  svg {
    transition: color 0.3s;
    color: inherit;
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
  width: 35%;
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
  grid-template-rows: repeat(1, 1fr);
  grid-auto-flow: column;
  gap: 1em;
  height: 160px;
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
  max-height: 335px;
  overflow-y: auto;
  border-radius: 8px;
  padding: 8px 0;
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
  background: white;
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
      border-color: white;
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
  const dispatch = useDispatch<AppDispatch>();
  const [activeModal, setActiveModal] = useState<
    "search" | "addPatient" | "addAppointment" | null
  >(null);
  const [selectedPatient, setSelectedPatient] = useState<any>(null);

  const nextAppointment = useSelector(selectNextUpcomingAppointment);
  const status = useSelector(selectDashboardStatus);
  const clinicId = useSelector(
    (state: RootState) => state.clinic.clinic?.data?.id || null
  );

  useEffect(() => {
    if (clinicId) {
      dispatch(fetchNextUpcomingAppointment(String(clinicId)));
    }
  }, [dispatch, clinicId]);

  useEffect(() => {
    if (nextAppointment) {
      console.log("Next upcoming appointment data:", nextAppointment);
    }
  }, [nextAppointment]);

  const handleSubmitPatient = (patientData: any) => {
    console.log("New Patient Data:", patientData);
    setActiveModal(null);
  };

  const handleContinue = () => {
    if (selectedPatient) {
      setActiveModal("addAppointment");
    }
  };

  const renderAppointmentCard = () => {
    if (status === "loading") {
      return <div>Loading...</div>;
    }

    if (
      !nextAppointment ||
      !nextAppointment.patient ||
      !nextAppointment.doctor
    ) {
      return <div>No upcoming appointments.</div>;
    }

    const { patient, doctor, appointmentDate, timeSlot, timeRemaining } =
      nextAppointment;

    return (
      <AppointmentCard>
        <AppointmentDetails>
          <ImageSection>
            <Image
              src={
                patient.image
                  ? base64ToDataUrl(patient.image)
                  : "/dashboard/appointment/profile/Profile.svg"
              }
              height={50}
              width={50}
              alt="Patient Image"
            />
          </ImageSection>
          <SectionBreaker>
            <AppointmentName>{patient.name}</AppointmentName>
            <PersonDetails>
              <PersonAge>{patient.age}</PersonAge>
              <PersonGender gender={patient.gender.toLowerCase()}>
                <span style={{ fontSize: 18 }}>
                  {patient.gender === "MALE" ? "♂" : "♀"}
                </span>
              </PersonGender>
              <PersonBloodGroup>{patient.bloodGroup}</PersonBloodGroup>
            </PersonDetails>
          </SectionBreaker>
        </AppointmentDetails>
        <AppointmentBadge>
          <AppointmentDate>
            <AiOutlineCalendar
              style={{ marginRight: 6, verticalAlign: "middle" }}
            />
            {appointmentDate}
          </AppointmentDate>
          <AppointmentTime>
            <AiOutlineClockCircle
              style={{ marginRight: 6, verticalAlign: "middle" }}
            />
            {timeSlot}
          </AppointmentTime>
        </AppointmentBadge>
        <AppointmentCardDoctor>
          <AppointmentLeft>
            <DoctorImageWrapper>
              <Image
                src={
                  doctor.image && doctor.image.length > 0
                    ? base64ToDataUrl(doctor.image[0])
                    : "/dashboard/appointment/profile/Doctor.svg"
                }
                height={50}
                width={50}
                alt="Doctor Image"
                objectFit="cover"
                style={{ width: '100%', height: '100%' }}
              />
            </DoctorImageWrapper>
          </AppointmentLeft>
          <AppointmentRight>
            <AppointmentDoctorName>{doctor.name}</AppointmentDoctorName>
            <AppointmentDoctorSpecialty>
              {doctor.specialization}
            </AppointmentDoctorSpecialty>
            <AppointmentDoctorDetails>
              <AppointmentDoctorTime>
                <AiOutlineClockCircle
                  style={{ marginRight: 4, verticalAlign: "middle" }}
                />
                {doctor.experience} yrs
              </AppointmentDoctorTime>
              <AppointmentDoctorServed>
                <AiOutlineUser
                  style={{ marginRight: 4, verticalAlign: "middle" }}
                />
                {doctor.patientsServed} served
              </AppointmentDoctorServed>
            </AppointmentDoctorDetails>
          </AppointmentRight>
        </AppointmentCardDoctor>
        <AppointmentButton>View</AppointmentButton>
      </AppointmentCard>
    );
  };

  return (
    <Wrapper>
      <BottomRow>
        <LeftSection>
          <LeftPart>
            <IndependentBoxSectionTop width="100%" />
            <AppointmentSchedule>
              <AppointmentTitle>
                Next Appointment in:{" "}
                <HighlightText>
                  {nextAppointment?.timeRemaining || "N/A"}
                </HighlightText>
              </AppointmentTitle>
              {renderAppointmentCard()}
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
                <AddPatientButton onClick={() => setActiveModal("search")}>
                  <AiOutlinePlus /> Create Appointment
                </AddPatientButton>
              </BannerColumn>
            </BannerText>
          </BannerSection>
        </LeftSection>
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

export default AppointmentDashboardStats;
