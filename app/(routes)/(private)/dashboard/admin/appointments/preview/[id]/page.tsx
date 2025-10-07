"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import HealthOne from "@/public/dashboard/patient/patient-details/HealthOne.svg";
import HealthTwo from "@/public/dashboard/patient/patient-details/HealthTwo.svg";
import HealthThree from "@/public/dashboard/patient/patient-details/HealthThree.svg";
import HealthFour from "@/public/dashboard/patient/patient-details/HealthFour.svg";
import ProfileIcon from "@/public/dashboard/patient/patient-details/ProfileIcon.svg";
import Doctor from "@/public/dashboard/appointment/profile/Doctor.svg";
import { GiSandsOfTime } from "react-icons/gi";
import { MdOutlinePayment } from "react-icons/md";
import {
  AiOutlineCalendar,
  AiOutlineClockCircle,
  AiOutlineUser,
} from "react-icons/ai";
import Profile from "@/public/dashboard/appointment/profile/Profile.svg";
import { AppointmentHistoryItem } from "@/app/components/dashboard/admin/appointment/table/AppointmentHistoryTable";
import { useParams } from "next/navigation";
import { format } from "date-fns";
import NepalFlag from "@/public/dashboard/NepalFlag.svg";
import { capitalizeFirst } from "@/app/utils/capitalizeFirst";
import { toast } from "react-toastify";
import { getAppointmentDetails } from "@/app/services/appointmentService";

// Redux imports
import { useSelector } from "react-redux";
import { RootState } from "@/app/store/store";

// Import styled components from the original file
import {
  Container,
  LeftContainer,
  TopPart,
  BottomPart,
  RightContainer,
  TopRow,
  FilterRow,
  BottomRow,
  BadgeRow,
  FiltersContainer,
  Filter,
  HeadingText,
  PatientDetails,
  PatientCode,
  PatientStatus,
  AppointmentStatus,
  AppointmentCard,
  AppointmentDetails,
  AppointmentCardDoctor,
  BoxSection,
  Box,
  BoxWrapper,
  BoxRowOne,
  BoxRowTwo,
  Badge,
  Form,
  FormRowOne,
  FormRowTwo,
  FormRowThree,
  FormRowFour,
  Label,
  Input,
  InputWithFlagWrapper,
  InputWithFlag,
  FlagIcon,
  TextArea,
  NotesTextArea,
  HealthProblemRow,
  HealthProblemTitle,
  HealthProblemRowInner,
  HealthIconContainer,
  HealthIconLabel,
  TreatmentDetails,
  PaymentDetails,
  PaymentBox,
  PaymentIcon,
  PaymentInfo,
  PaymentAmount,
  PaymentStatus,
  ImageSection,
  AppointmentName,
  AppointmentLeft,
  AppointmentRight,
  AppointmentDoctorName,
  AppointmentDoctorDetails,
  AppointmentDoctorTime,
  AppointmentDoctorServed,
  AppointmentBadge,
  AppointmentDate,
  AppointmentTime,
  SectionBreaker,
  SecText,
  StatusBadge,
  NotesLabel,
  BookedDetails,
  BookedPerson,
  InputSmall,
} from "./AppointmentDetails.styles";

// Additional styled components for preview-specific elements
import styled from "@emotion/styled";

const ImageGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
  margin-top: 16px;
`;

const TreatmentDuration = styled.div`
  color: var(--color-highlight);
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%;
  display: flex;
  align-items: center;
`;

const ImageContainer = styled.div`
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  background: white;
`;

const PreviewImage = styled.img`
  width: 100%;
  height: 150px;
  object-fit: cover;
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.02);
  }
`;

const ImageDescription = styled.div`
  padding: 8px 12px;
  font-size: 14px;
  color: #666;
  background: #f8f9fa;
  border-top: 1px solid #e9ecef;
`;

const NoDocumentsText = styled.div`
  text-align: center;
  color: #666;
  font-style: italic;
  padding: 32px;
  background: #f8f9fa;
  border-radius: 8px;
  margin-top: 16px;
`;

interface AppointmentData {
  appointmentData: any;
  patientData: any;
  doctorData: any;
  serviceData: any;
  appointmentHistory: any[];
  familyMembersData: any[];
}

export default function AppointmentPreviewComponent() {
  const params = useParams();
  const appointmentId = params?.id as string;
  const clinic = useSelector((state: RootState) => state.clinic);

  // Local state
  const [appointmentDetails, setAppointmentDetails] =
    useState<AppointmentData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("Patient Report");
  const [selectedHistoryFilter, setSelectedHistoryFilter] =
    useState<string>("All");

  const filters: string[] = ["Patient Report", "Patient Record"];
  const appointment: string[] = ["All", "Procedure", "Lab Test", "Product"];

  // Fetch appointment details
  useEffect(() => {
    const fetchDetails = async () => {
      const clinicId = clinic?.clinic?.data?.id;

      if (!clinicId) {
        setError("Clinic ID not found");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const response = await getAppointmentDetails(
          appointmentId,
          String(clinicId)
        );

        if (response?.data?.success && response.data.data) {
          setAppointmentDetails(response.data.data);
        } else {
          setError("Failed to fetch appointment details");
        }
      } catch (error) {
        console.error("Error fetching appointment details:", error);
        setError("Failed to fetch appointment details");
        toast.error("Failed to fetch appointment details");
      } finally {
        setLoading(false);
      }
    };

    if (appointmentId) {
      fetchDetails();
    }
  }, [appointmentId, clinic]);

  // Helper functions
  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    try {
      return format(new Date(dateString), "MMM dd, yyyy");
    } catch (e) {
      console.error("Error formatting date:", dateString, e);
      return dateString;
    }
  };

  const formatTime = (timeSlot: string) => {
    if (!timeSlot) return "N/A";
    return timeSlot;
  };

  const getAuthenticatedFileUrl = (fileUrl: string): string => {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

    console.log(
      `This is the url: ${baseUrl}/uploads/${fileUrl}?token=${token}`
    );
    return `${baseUrl}/uploads/${fileUrl}?token=${token}`;
  };

  const base64ToDataUrl = (base64String: string): string => {
    if (!base64String) return "";
    return `data:image/jpeg;base64,${base64String}`;
  };

  const getServiceDetails = () => {
    if (!appointmentDetails?.serviceData) {
      return { name: "N/A", description: "N/A", type: "unknown" };
    }

    const service = appointmentDetails.serviceData;
    return {
      name: service.serviceName || "N/A",
      description: service.description || "N/A",
      type: service.serviceType || "unknown",
    };
  };

  const getCurrentDocuments = () => {
    if (!appointmentDetails?.appointmentHistory) return [];

    // Find the current appointment in history
    const currentAppointment = appointmentDetails.appointmentHistory.find(
      (item: any) => item.id === parseInt(appointmentId)
    );

    if (!currentAppointment) return [];

    return activeFilter === "Patient Report"
      ? currentAppointment.patientReports || []
      : currentAppointment.patientRecords || [];
  };

  const handleHistoryItemClick = async (historyAppointmentId: string) => {
    // Navigate to preview page for the selected appointment
    window.location.href = `/dashboard/admin/appointments/preview/${historyAppointmentId}`;
  };

  // Loading and error states
  if (loading) {
    return <Container>Loading appointment details...</Container>;
  }

  if (error) {
    return <Container>Error: {error}</Container>;
  }

  if (!appointmentDetails) {
    return <Container>No appointment details found.</Container>;
  }

  const {
    appointmentData: appt,
    patientData: pat,
    doctorData: doc,
    serviceData: service,
    appointmentHistory: apptHistory,
    familyMembersData,
  } = appointmentDetails;
  const serviceDetails = getServiceDetails();
  const currentDocuments = getCurrentDocuments();

  return (
    <Container>
      <LeftContainer>
        <TopPart>
          <TopRow>
            <HeadingText>Appointment Preview</HeadingText>
          </TopRow>
          <FilterRow>
            <PatientDetails>
              <PatientCode># {appt?.appointmentId || "N/A"}</PatientCode>
              <PatientStatus>
                {appt?.appointmentType
                  ? capitalizeFirst(appt.appointmentType)
                  : "N/A"}
              </PatientStatus>
            </PatientDetails>
            <AppointmentStatus>
              {appt?.appointmentStatus || "N/A"}
            </AppointmentStatus>
          </FilterRow>

          <AppointmentCard>
            <AppointmentDetails>
              <SectionBreaker>
                <ImageSection>
                  <Image
                    src={Profile}
                    height={50}
                    width={50}
                    alt="Patient Profile"
                  />
                </ImageSection>
                <TreatmentDetails>
                  <AppointmentName>
                    {serviceDetails.name || "N/A"}
                  </AppointmentName>
                  <TreatmentDuration>
                    <GiSandsOfTime /> {service?.serviceDuration || "N/A"}
                  </TreatmentDuration>
                </TreatmentDetails>
              </SectionBreaker>
              <SecText>Scheduled on</SecText>
              <AppointmentBadge>
                <AppointmentDate>
                  <AiOutlineCalendar
                    style={{ marginRight: 6, verticalAlign: "middle" }}
                  />
                  {formatDate(appt?.appointmentScheduleDate || "")}
                </AppointmentDate>
                <AppointmentTime>
                  <AiOutlineClockCircle
                    style={{ marginRight: 6, verticalAlign: "middle" }}
                  />
                  {formatTime(
                    appt?.appointmentScheduleTime || "12:00 - 1:30pm"
                  )}
                </AppointmentTime>
              </AppointmentBadge>
            </AppointmentDetails>

            <AppointmentCardDoctor>
              <AppointmentLeft>
                <Image
                  src={Doctor}
                  height={60}
                  width={60}
                  alt="Doctor Profile"
                />
              </AppointmentLeft>
              <AppointmentRight>
                <AppointmentDoctorName>
                  {doc?.doctorName || "N/A"}
                </AppointmentDoctorName>
                <AppointmentDoctorDetails>
                  <AppointmentDoctorTime>
                    <AiOutlineClockCircle
                      style={{ marginRight: 4, verticalAlign: "middle" }}
                    />
                    {doc?.doctorYearsOfExperience || 0} yrs
                  </AppointmentDoctorTime>
                  <AppointmentDoctorServed>
                    <AiOutlineUser
                      style={{ marginRight: 4, verticalAlign: "middle" }}
                    />
                    {doc?.doctorsNoOfPatientsServed || 0} served
                  </AppointmentDoctorServed>
                </AppointmentDoctorDetails>
              </AppointmentRight>
            </AppointmentCardDoctor>

            <PaymentDetails>
              <PaymentBox>
                <PaymentIcon>
                  <MdOutlinePayment style={{ color: "#4568D1" }} />
                </PaymentIcon>
                <PaymentInfo>
                  <PaymentAmount>
                    {service?.servicePrice || "0"}/-
                  </PaymentAmount>
                  <PaymentStatus>
                    {appt?.appointmentPaymentStatus || "N/A"}
                  </PaymentStatus>
                </PaymentInfo>
              </PaymentBox>
              <BookedDetails>
                Booked by
                <BookedPerson>
                  {clinic?.clinic?.data?.clinicName || "N/A"}
                </BookedPerson>
              </BookedDetails>
            </PaymentDetails>
          </AppointmentCard>

          <BottomRow>
            <FiltersContainer>
              {filters.map((filter) => (
                <Filter
                  key={filter}
                  active={activeFilter === filter}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </Filter>
              ))}
            </FiltersContainer>

            {/* Display Documents */}
            <div>
              {currentDocuments.length > 0 ? (
                <ImageGrid>
                  {currentDocuments.map((doc: any, index: number) => (
                    <ImageContainer key={doc.id || index}>
                      <PreviewImage
                        src={getAuthenticatedFileUrl(doc.fileUrl)}
                        alt={doc.description || `${activeFilter} ${index + 1}`}
                        onClick={() =>
                          window.open(
                            getAuthenticatedFileUrl(doc.fileUrl),
                            "_blank"
                          )
                        }
                      />
                    </ImageContainer>
                  ))}
                </ImageGrid>
              ) : (
                <NoDocumentsText>
                  No {activeFilter.toLowerCase()}s available for this
                  appointment
                </NoDocumentsText>
              )}
            </div>

            {/* Notes Section */}
            <div style={{ marginTop: "32px" }}>
              <NotesLabel>Notes</NotesLabel>
              <NotesTextArea
                value={appt?.appointmentRemarks || "No notes available"}
                readOnly
                style={{
                  backgroundColor: "#f5f5f5",
                  cursor: "default",
                  border: "1px solid #e5e5e5",
                }}
              />
            </div>
          </BottomRow>
        </TopPart>

        <BottomPart>
          <NotesLabel>Appointment History</NotesLabel>
          <FiltersContainer>
            {appointment.map((filter) => (
              <Filter
                key={filter}
                active={selectedHistoryFilter === filter}
                onClick={() => setSelectedHistoryFilter(filter)}
              >
                {filter}
              </Filter>
            ))}
          </FiltersContainer>

          {apptHistory && apptHistory.length > 0 ? (
            <AppointmentHistoryItem
              appointments={apptHistory.filter((item: any) => {
                if (selectedHistoryFilter === "All") return true;
                return (
                  item.serviceType ===
                  selectedHistoryFilter.toUpperCase().replace(/ /g, "_")
                );
              })}
              onAppointmentClick={handleHistoryItemClick}
            />
          ) : (
            <p>No appointment history available.</p>
          )}
        </BottomPart>
      </LeftContainer>

      <RightContainer>
        <TopRow>
          <HeadingText>Patient Information</HeadingText>
        </TopRow>
        <BadgeRow>
          <StatusBadge status={pat?.patientStatus || "Unknown"}>
            {appt?.appointmentStatus || "N/A"}
          </StatusBadge>
        </BadgeRow>

        <Form>
          <FormRowOne>
            <Label>
              Full name
              <Input
                value={pat?.patientName || pat?.fullName || "N/A"}
                readOnly
                style={{ backgroundColor: "#f5f5f5", cursor: "default" }}
              />
            </Label>
            <Label>
              Mobile Number
              <InputWithFlagWrapper>
                <FlagIcon>
                  <Image
                    src={NepalFlag}
                    alt="Nepal Flag"
                    width={24}
                    height={18}
                  />
                </FlagIcon>
                <InputWithFlag
                  value={pat?.patientPhoneNumber || pat?.mobileNumber || "N/A"}
                  readOnly
                  style={{ backgroundColor: "#f5f5f5", cursor: "default" }}
                />
              </InputWithFlagWrapper>
            </Label>
          </FormRowOne>

          <FormRowTwo>
            <Label>
              Email
              <Input
                value={pat?.patientEmail || pat?.email || "N/A"}
                readOnly
                style={{ backgroundColor: "#f5f5f5", cursor: "default" }}
              />
            </Label>
            <Label>
              Gender
              <Input
                value={
                  capitalizeFirst(pat?.patientGender || pat?.gender) || "N/A"
                }
                readOnly
                style={{ backgroundColor: "#f5f5f5", cursor: "default" }}
              />
            </Label>
            <Label>
              Age
              <Input
                value={
                  pat?.patientAge?.toString() || pat?.age?.toString() || "N/A"
                }
                readOnly
                style={{ backgroundColor: "#f5f5f5", cursor: "default" }}
              />
            </Label>
          </FormRowTwo>

          <FormRowThree>
            <Label>
              Remarks
              <TextArea
                value={pat?.remarks || appt?.patientRemarks || "N/A"}
                readOnly
                rows={3}
                style={{ backgroundColor: "#f5f5f5", cursor: "default" }}
              />
            </Label>
          </FormRowThree>

          <FormRowFour>
            <Label>
              Blood Group
              <InputSmall
                value={pat?.bloodGroup || "N/A"}
                readOnly
                style={{ backgroundColor: "#f5f5f5", cursor: "default" }}
              />
            </Label>
            <HealthProblemRow>
              <HealthProblemTitle>Health Problems</HealthProblemTitle>
              <HealthProblemRowInner>
                {pat?.healthProblems && pat.healthProblems.length > 0 ? (
                  pat.healthProblems.map((problem: any, index: number) => (
                    <HealthIconContainer
                      key={index}
                      isSelected={false}
                      isEditable={false}
                      style={{ cursor: "default", opacity: 0.7 }}
                    >
                      <Image
                        src={HealthOne}
                        alt={problem}
                        width={40}
                        height={40}
                        style={{ borderRadius: "100%" }}
                      />
                      <HealthIconLabel isSelected={false}>
                        {capitalizeFirst(problem)}
                      </HealthIconLabel>
                    </HealthIconContainer>
                  ))
                ) : (
                  <p style={{ fontSize: "14px", color: "#666" }}>
                    No health problems recorded
                  </p>
                )}
              </HealthProblemRowInner>
            </HealthProblemRow>
          </FormRowFour>
        </Form>

        <BottomRow>
          <HeadingText>Family Members</HeadingText>
          <BoxSection>
            {familyMembersData && familyMembersData.length > 0 ? (
              familyMembersData.map((member: any, index: number) => (
                <Box key={`family-member-${index}`} isEditable={false}>
                  <Image
                    src={ProfileIcon}
                    alt="Family Member"
                    height={50}
                    width={50}
                  />
                  <BoxWrapper>
                    <BoxRowOne>{member.familyName || "N/A"}</BoxRowOne>
                    <BoxRowTwo>{member.familyRelation || "N/A"}</BoxRowTwo>
                  </BoxWrapper>
                </Box>
              ))
            ) : (
              <p>No family members found for this patient.</p>
            )}
          </BoxSection>
        </BottomRow>
      </RightContainer>
    </Container>
  );
}
