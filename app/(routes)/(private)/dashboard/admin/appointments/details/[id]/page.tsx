"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import HealthOne from "@/public/dashboard/patient/patient-details/HealthOne.svg";
import HealthTwo from "@/public/dashboard/patient/patient-details/HealthTwo.svg";
import HealthThree from "@/public/dashboard/patient/patient-details/HealthThree.svg";
import HealthFour from "@/public/dashboard/patient/patient-details/HealthFour.svg";
import ProfileIcon from "@/public/dashboard/patient/patient-details/ProfileIcon.svg";
import Buttons from "@/app/components/dashboard/patient/ButtonContainer";
import Doctor from "@/public/dashboard/appointment/profile/Doctor.svg";
import { GiSandsOfTime } from "react-icons/gi";
import { MdOutlinePayment } from "react-icons/md";
import { IoIosAdd } from "react-icons/io";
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
import { GENDER_OPTIONS, BLOOD_GROUP_OPTIONS } from "@/app/utils/constants";
import { DeleteConfirmModal } from "@/app/components/dashboard/patient/DeleteConfirmModal";
import { useForm } from "react-hook-form";
import { capitalizeFirst } from "@/app/utils/capitalizeFirst";
import { toast } from "react-toastify";

// Redux imports
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "@/app/store/store";
import {
  fetchAppointmentDetails,
  updateAppointmentDetails,
  deleteAppointment,
  selectAppointmentDetails,
  selectAppointmentDetailsStatus,
  selectAppointmentDetailsError,
  clearAppointmentDetails,
} from "@/app/store/slices/appointmentDetailsSlice"; // Adjust path as needed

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
  BoxRowThree,
  Badge,
  Form,
  FormRowOne,
  FormRowTwo,
  FormRowThree,
  FormRowFour,
  Label,
  Input,
  InputSmall,
  InputWithFlagWrapper,
  InputWithFlag,
  FlagIcon,
  Select,
  SelectSmall,
  TextArea,
  NotesTextArea,
  HealthProblemRow,
  HealthProblemTitle,
  HealthProblemRowInner,
  HealthIconContainer,
  HealthIconLabel,
  TreatmentDetails,
  TreatmentDuration,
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
  AppointmentDoctorSpecialty,
  AppointmentDoctorDetails,
  AppointmentDoctorTime,
  AppointmentDoctorServed,
  AppointmentBadge,
  AppointmentDate,
  AppointmentTime,
  SectionBreaker,
  AddContainer,
  SecText,
  StatusBadge,
  BottomUploadContainer,
  UploadBox,
  UploadLabel,
  BottomTextContainer,
  BottomButtonContainer,
  NotesLabel,
  BookedDetails,
  BookedPerson,
} from "./AppointmentDetails.styles";

interface FormData {
  fullName: string;
  mobile: string;
  email: string;
  gender: string;
  age: number;
  remarks: string;
  bloodGroup: string;
  healthProblems: string[];
}

export default function AppointmentDetailsComponent() {
  const params = useParams();
  const appointmentId = params?.id as string;
  const dispatch = useDispatch<AppDispatch>();

  // Redux state selectors
  const appointmentDetails = useSelector(selectAppointmentDetails);
  const loading = useSelector(selectAppointmentDetailsStatus) === "loading";
  const error = useSelector(selectAppointmentDetailsError);

  const clinic = useSelector((state: RootState) => state.clinic);

  // Local state variables
  const [activeFilter, setActiveFilter] = useState<string>("Patient Report");
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [selectedHealthProblems, setSelectedHealthProblems] = useState<
    string[]
  >([]);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);

  // Form setup
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormData>();

  // Available health problems
  const availableHealthProblems = [
    { id: "fever", label: "Fever", icon: HealthOne },
    { id: "digestion", label: "Digestion", icon: HealthTwo },
    { id: "skin", label: "Skin", icon: HealthThree },
    { id: "jointPain", label: "Joint Pain", icon: HealthFour },
  ];

  const filters: string[] = ["Patient Report", "Patient Record"];
  const appointment: string[] = ["Consultations", "Lab Record", "Medication"];

  const clinicId = clinic?.clinic?.data?.id;
  // Fetch appointment details on component mount
  useEffect(() => {
    if (clinicId) {
      dispatch(fetchAppointmentDetails({ appointmentId, clinicId }));
    } else {
      console.error("Clinic ID not found");
    }

    // Cleanup on unmount
    return () => {
      dispatch(clearAppointmentDetails());
    };
  }, [appointmentId, dispatch]);

  // Set form values when appointment details are loaded
  useEffect(() => {
    if (appointmentDetails?.patient) {
      const patient = appointmentDetails.patient;
      setValue("fullName", patient.fullName || "");
      setValue("mobile", patient.mobileNumber || "");
      setValue("email", patient.email || "");
      setValue("gender", patient.gender || "");
      setValue("age", patient.age || 0);
      setValue("bloodGroup", patient.bloodGroup || "");
      setValue("remarks", appointmentDetails.appointment?.remarks || "");
    }
  }, [appointmentDetails, setValue]);

  // Helper function to convert base64 to data URL
  const base64ToDataUrl = (base64String: string): string => {
    if (!base64String) return "";
    return `data:image/jpeg;base64,${base64String}`;
  };

  // Event Handlers
  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleSave = async (data: FormData) => {
    if (!appointmentDetails?.patient?.id) {
      toast.error("Patient information not found");
      return;
    }

    const updateData = {
      fullName: data.fullName,
      mobileNumber: data.mobile,
      email: data.email,
      gender: data.gender,
      age: Number(data.age),
      bloodGroup: data.bloodGroup,
      remarks: data.remarks,
      healthProblems: selectedHealthProblems,
    };

    try {
      const clinicId = getClinicId();
      await dispatch(
        updateAppointmentDetails({
          appointmentId,
          patientId: appointmentDetails.patient.id,
          updateData,
        })
      ).unwrap();

      toast.success("Patient information updated successfully");
      setIsEditing(false);

      // Refetch the data
      if (clinicId) {
        dispatch(fetchAppointmentDetails({ appointmentId, clinicId }));
      }
    } catch (error) {
      console.error("Error updating patient:", error);
      toast.error("Failed to update patient information");
    }
  };

  const handleDeleteClick = () => {
    setIsDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    try {
      await dispatch(deleteAppointment(appointmentId)).unwrap();
      toast.success("Appointment deleted successfully");
      setIsDeleteModalOpen(false);
      // Redirect to appointments list or dashboard
      window.location.href = "/dashboard/appointments";
    } catch (error) {
      console.error("Error deleting appointment:", error);
      toast.error("Failed to delete appointment");
    }
  };

  const handleHealthProblemClick = (problemId: string) => {
    if (!isEditing) return;

    setSelectedHealthProblems((prev) => {
      if (prev.includes(problemId)) {
        return prev.filter((id) => id !== problemId);
      } else {
        return [...prev, problemId];
      }
    });
  };

  // Helper function to format date
  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    try {
      return format(new Date(dateString), "MMM dd, yyyy");
    } catch (e) {
      console.error("Error formatting date:", dateString, e);
      return dateString;
    }
  };

  // Helper function to format time
  const formatTime = (timeSlot: string) => {
    if (!timeSlot) return "N/A";
    return timeSlot;
  };

  // Helper function to get service details
  const getServiceDetails = () => {
    if (!appointmentDetails)
      return { name: "N/A", description: "N/A", type: "unknown" };

    const { procedure, labTest, appointment, serviceData } = appointmentDetails;

    if (procedure) {
      return {
        name: procedure.procedureName,
        description: procedure.description,
        type: "procedure",
      };
    } else if (labTest) {
      return {
        name: labTest.testName || labTest.name,
        description: labTest.description,
        type: "labTest",
      };
    } else if (serviceData) {
      return {
        name: serviceData.serviceName || serviceData.name || "N/A",
        description: serviceData.description || "N/A",
        type: serviceData.serviceType || "unknown",
      };
    } else {
      return {
        name: appointment?.serviceName || "N/A",
        description: "N/A",
        type: "unknown",
      };
    }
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

  // Destructure relevant data from appointmentDetails
  const {
    appointment: appt,
    patient: pat,
    doctor: doc,
    appointmentHistory: apptHistory,
    familyMembersData,
    serviceData: service,
  } = appointmentDetails;

  console.log(appointmentDetails);

  const serviceDetails = getServiceDetails();

  return (
    <Container>
      <LeftContainer>
        <TopPart>
          <TopRow>
            <HeadingText>Appointment Details</HeadingText>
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
                    <GiSandsOfTime /> {service.serviceDuration || "N/A"}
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
                  src={
                    doc?.images && doc.images.length > 0
                      ? base64ToDataUrl(doc.images[0]) || Doctor
                      : Doctor
                  }
                  height={60}
                  width={60}
                  alt="Doctor Profile"
                />
              </AppointmentLeft>
              <AppointmentRight>
                <AppointmentDoctorName>
                  {doc?.doctorName || "N/A"}
                </AppointmentDoctorName>
                {/* <AppointmentDoctorSpecialty>
                  {doc?.doc ||
                    doc?.department ||
                    doc?.category ||
                    "N/A"}
                </AppointmentDoctorSpecialty> */}
                <AppointmentDoctorDetails>
                  <AppointmentDoctorTime>
                    <AiOutlineClockCircle
                      style={{ marginRight: 4, verticalAlign: "middle" }}
                    />
                    {doc.doctorYearsOfExperience} yrs
                  </AppointmentDoctorTime>
                  <AppointmentDoctorServed>
                    <AiOutlineUser
                      style={{ marginRight: 4, verticalAlign: "middle" }}
                    />
                    {doc.doctorsNoOfPatientsServed} served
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
                  <PaymentAmount>{service.servicePrice}/-</PaymentAmount>
                  <PaymentStatus>
                    {appt?.appointmentPaymentStatus || "N/A"}
                  </PaymentStatus>
                </PaymentInfo>
              </PaymentBox>
              <BookedDetails>
                Booked by
                <BookedPerson>{clinic?.clinic.data.clinicName}</BookedPerson>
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

            <BottomUploadContainer>
              {[1, 2, 3].map((item) => (
                <UploadBox key={item}>
                  <UploadLabel htmlFor={`upload-${item}`}>
                    <AddContainer>
                      <IoIosAdd
                        size={24}
                        style={{
                          color: "white",
                          backgroundColor: "var(--color-highlight)",
                          width: "25px",
                          height: "25px",
                          borderRadius: "50%",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      />
                    </AddContainer>
                    Upload File {item}
                  </UploadLabel>
                  <input
                    id={`upload-${item}`}
                    type="file"
                    style={{ display: "none" }}
                  />
                </UploadBox>
              ))}
            </BottomUploadContainer>

            <BottomTextContainer>
              <NotesLabel>Notes</NotesLabel>
              <NotesTextArea
                placeholder={appt?.appointmentRemarks || "Add notes..."}
              />
            </BottomTextContainer>

            <BottomButtonContainer>
              <Buttons
                isEditing={isEditing}
                onEdit={handleEditToggle}
                onSave={handleSubmit(handleSave)}
                onDelete={handleDeleteClick}
              />
            </BottomButtonContainer>
          </BottomRow>
        </TopPart>

        <BottomPart>
          <NotesLabel>Appointment History</NotesLabel>
          <FiltersContainer>
            {appointment.map((filter) => (
              <Filter
                key={filter}
                active={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </Filter>
            ))}
          </FiltersContainer>

          {apptHistory && apptHistory.length > 0 ? (
            <AppointmentHistoryItem appointments={apptHistory} />
          ) : (
            <p>No appointment history available.</p>
          )}
        </BottomPart>
      </LeftContainer>

      <RightContainer>
        <TopRow>
          <HeadingText>Patient List</HeadingText>
        </TopRow>
        <BadgeRow>
          <StatusBadge status={pat?.patientStatus || "Unknown"}>
            {pat?.patientStatus
              ? capitalizeFirst(pat.patientStatus)
              : "Unknown"}
          </StatusBadge>
        </BadgeRow>

        <Form onSubmit={handleSubmit(handleSave)}>
          <FormRowOne>
            <Label>
              Full name
              <Input
                placeholder={pat?.fullName || "Full Name"}
                isEditable={isEditing}
                readOnly={!isEditing}
                {...register("fullName", { required: "Full name is required" })}
              />
              {errors.fullName && (
                <span style={{ color: "red", fontSize: "12px" }}>
                  {errors.fullName.message}
                </span>
              )}
            </Label>
            <Label>
              Enter Mobile Number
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
                  placeholder={pat?.mobileNumber || "Mobile Number"}
                  isEditable={isEditing}
                  readOnly={!isEditing}
                  {...register("mobile", {
                    required: "Mobile number is required",
                  })}
                />
              </InputWithFlagWrapper>
              {errors.mobile && (
                <span style={{ color: "red", fontSize: "12px" }}>
                  {errors.mobile.message}
                </span>
              )}
            </Label>
          </FormRowOne>

          <FormRowTwo>
            <Label>
              Email
              <Input
                placeholder={pat?.email || "Email"}
                type="email"
                isEditable={isEditing}
                readOnly={!isEditing}
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Invalid email address",
                  },
                })}
              />
              {errors.email && (
                <span style={{ color: "red", fontSize: "12px" }}>
                  {errors.email.message}
                </span>
              )}
            </Label>
            <Label>
              Gender
              {isEditing ? (
                <Select
                  isEditable={isEditing}
                  {...register("gender", { required: "Gender is required" })}
                >
                  <option value="">Select Gender</option>
                  {GENDER_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {capitalizeFirst(option)}
                    </option>
                  ))}
                </Select>
              ) : (
                <Input
                  placeholder={capitalizeFirst(pat?.gender) || "Gender"}
                  isEditable={isEditing}
                  readOnly={!isEditing}
                  value={capitalizeFirst(pat?.gender) || ""}
                />
              )}
              {errors.gender && (
                <span style={{ color: "red", fontSize: "12px" }}>
                  {errors.gender.message}
                </span>
              )}
            </Label>
            <Label>
              Age
              <Input
                placeholder={pat?.age ? pat.age.toString() : "Age"}
                type="number"
                min="0"
                max="150"
                isEditable={isEditing}
                readOnly={!isEditing}
                {...register("age", {
                  required: "Age is required",
                  min: { value: 0, message: "Age must be positive" },
                  max: { value: 150, message: "Age must be less than 150" },
                })}
              />
              {errors.age && (
                <span style={{ color: "red", fontSize: "12px" }}>
                  {errors.age.message}
                </span>
              )}
            </Label>
          </FormRowTwo>

          <FormRowThree>
            <Label>
              Remarks
              <TextArea
                placeholder={appt?.remarks || "Add remarks..."}
                rows={3}
                isEditable={isEditing}
                readOnly={!isEditing}
                {...register("remarks")}
              />
            </Label>
          </FormRowThree>

          <FormRowFour>
            <Label>
              Blood Group
              {isEditing ? (
                <SelectSmall isEditable={isEditing} {...register("bloodGroup")}>
                  <option value="">Select Blood Group</option>
                  {BLOOD_GROUP_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </SelectSmall>
              ) : (
                <InputSmall
                  placeholder={pat?.bloodGroup || "Blood Group"}
                  isEditable={isEditing}
                  readOnly={!isEditing}
                  value={pat?.bloodGroup || ""}
                />
              )}
            </Label>
            <HealthProblemRow>
              <HealthProblemTitle>Health Problems</HealthProblemTitle>
              <HealthProblemRowInner>
                {availableHealthProblems.map((problem) => {
                  const isSelected = selectedHealthProblems.includes(
                    problem.id
                  );
                  return (
                    <HealthIconContainer
                      key={problem.id}
                      isSelected={isSelected}
                      isEditable={isEditing}
                      onClick={() => handleHealthProblemClick(problem.id)}
                      style={{
                        cursor: isEditing ? "pointer" : "default",
                        opacity: isEditing ? 1 : 0.7,
                      }}
                    >
                      <Image
                        src={problem.icon}
                        alt={problem.label}
                        width={40}
                        height={40}
                      />
                      <HealthIconLabel isSelected={isSelected}>
                        {problem.label}
                      </HealthIconLabel>
                    </HealthIconContainer>
                  );
                })}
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
                    <BoxRowOne>{member.fullName || "N/A"}</BoxRowOne>
                    <BoxRowTwo>{member.mobileNumber || "N/A"}</BoxRowTwo>
                    <BoxRowThree>
                      <Badge>{capitalizeFirst(member.relation) || "N/A"}</Badge>
                      <Badge>{capitalizeFirst(member.gender) || "N/A"}</Badge>
                      <Badge>{member.age || "N/A"}</Badge>
                      <Badge>{member.bloodGroup || "N/A"}</Badge>
                    </BoxRowThree>
                  </BoxWrapper>
                </Box>
              ))
            ) : (
              <p>No family members found for this patient.</p>
            )}
          </BoxSection>
        </BottomRow>

        <Buttons
          isEditing={isEditing}
          onEdit={handleEditToggle}
          onSave={handleSubmit(handleSave)}
          onDelete={handleDeleteClick}
        />
      </RightContainer>

      {isDeleteModalOpen && (
        <DeleteConfirmModal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={handleDelete}
          patientName={pat?.fullName || "this appointment"}
        />
      )}
    </Container>
  );
}
