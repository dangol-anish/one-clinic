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
import { useParams, useRouter } from "next/navigation";
import { format } from "date-fns";
import NepalFlag from "@/public/dashboard/NepalFlag.svg";
import { GENDER_OPTIONS, BLOOD_GROUP_OPTIONS } from "@/app/utils/constants";
import { DeleteConfirmModal } from "@/app/components/dashboard/patient/DeleteConfirmModal";
import { useForm } from "react-hook-form";
import { capitalizeFirst } from "@/app/utils/capitalizeFirst";
import { toast } from "react-toastify";
import { fileToBase64 } from "@/app/utils/fileUtils";

// Redux imports
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "@/app/store/store";
import { getAppointmentDetails } from "@/app/services/appointmentService";
import {
  fetchAppointmentDetails,
  updateAppointmentDocumentsThunk,
  deleteAppointment,
  selectAppointmentDetails,
  selectAppointmentDetailsStatus,
  selectAppointmentDetailsError,
  selectDocumentsStatus,
  selectDocumentsError,
  clearAppointmentDetails,
} from "@/app/store/slices/appointmentDetailsSlice";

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
  notes: string;
}

export default function AppointmentDetailsComponent() {
  const params = useParams();
  const appointmentId = params?.id as string;
  const dispatch = useDispatch<AppDispatch>();

  // Redux state selectors
  const appointmentDetails = useSelector(selectAppointmentDetails);
  const loading = useSelector(selectAppointmentDetailsStatus) === "loading";
  const error = useSelector(selectAppointmentDetailsError);
  const documentsLoading = useSelector(selectDocumentsStatus) === "loading";
  const documentsError = useSelector(selectDocumentsError);

  const clinic = useSelector((state: RootState) => state.clinic);

  // Local state variables
  const [activeFilter, setActiveFilter] = useState<string>("Patient Report");
  const [selectedHistoryFilter, setSelectedHistoryFilter] =
    useState<string>("All");
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);

  // File upload states - separate for each tab
  const [patientReportFiles, setPatientReportFiles] = useState<File[]>([]);
  const [patientRecordFiles, setPatientRecordFiles] = useState<File[]>([]);
  const [notes, setNotes] = useState<string>("");

  // File descriptions
  const [reportDescriptions, setReportDescriptions] = useState<string[]>([
    "",
    "",
    "",
  ]);
  const [recordDescriptions, setRecordDescriptions] = useState<string[]>([
    "",
    "",
    "",
  ]);

  // Helper function to get clinic ID
  const getClinicId = () => {
    return clinic?.clinic?.data?.id;
  };

  // Helper function to safely access patient data
  const getPatientData = () => {
    return appointmentDetails?.patientData || appointmentDetails?.patient || {};
  };

  // Helper function to safely access appointment data
  const getAppointmentData = () => {
    return appointmentDetails?.appointment || {};
  };

  // Helper function to safely access doctor data
  const getDoctorData = () => {
    return appointmentDetails?.doctorData || appointmentDetails?.doctor || {};
  };

  const router = useRouter();

  // Form setup for notes only
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>();

  const watchedNotes = watch("notes");

  const filters: string[] = ["Patient Report", "Patient Record"];
  const appointment: string[] = ["All", "Procedure", "Lab Test", "Product"];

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

  // Set notes when appointment details are loaded
  useEffect(() => {
    if (appointmentDetails?.appointment?.remarks) {
      const remarks =
        appointmentDetails.appointment.remarks ||
        appointmentDetails.appointment.appointmentRemarks ||
        "";
      setNotes(remarks);
      setValue("notes", remarks);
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

  // const handleHistoryItemClick = async (appointmentId: string) => {
  //   const clinicId = clinic?.clinic?.data?.id;

  //   if (!clinicId) {
  //     console.error("Clinic ID not found in component state.");
  //     toast.error("Could not find clinic ID to fetch details.");
  //     return;
  //   }

  //   try {
  //     console.log("Fetching details for:", appointmentId, "Clinic:", clinicId);
  //     const details = await getAppointmentDetails(
  //       appointmentId,
  //       String(clinicId)
  //     );
  //     console.log("Fetched Appointment Details:", details);
  //   } catch (error) {
  //     console.error("Error fetching appointment details:", error);
  //     toast.error("Failed to fetch appointment details.");
  //   }
  // };

  const handleHistoryItemClick = async (appointmentId: string) => {
    router.push(`/dashboard/admin/appointments/preview/${appointmentId}`);
  };
  const handleSave = async (data: FormData) => {
    try {
      const currentFiles = getCurrentFiles();
      const currentDescriptions =
        activeFilter === "Patient Report"
          ? reportDescriptions
          : recordDescriptions;

      // Prepare patient records and reports arrays
      const patientRecords: Array<{ base64: string; description?: string }> =
        [];
      const patientReports: Array<{ base64: string; description?: string }> =
        [];

      if (activeFilter === "Patient Record" && patientRecordFiles.length > 0) {
        for (let i = 0; i < patientRecordFiles.length; i++) {
          const file = patientRecordFiles[i];
          if (file) {
            try {
              const base64Data = await fileToBase64(file);
              const mimeType = file.type || "application/octet-stream";
              const fullBase64 = `data:${mimeType};base64,${base64Data}`;

              patientRecords.push({
                base64: fullBase64,
                description: recordDescriptions[i] || file.name,
              });
            } catch (fileError) {
              console.error(
                `Error converting file ${file.name} to base64:`,
                fileError
              );
              toast.error(`Failed to process file: ${file.name}`);
              return;
            }
          }
        }
      }

      if (activeFilter === "Patient Report" && patientReportFiles.length > 0) {
        for (let i = 0; i < patientReportFiles.length; i++) {
          const file = patientReportFiles[i];
          if (file) {
            try {
              const base64Data = await fileToBase64(file);
              const mimeType = file.type || "application/octet-stream";
              const fullBase64 = `data:${mimeType};base64,${base64Data}`;

              patientReports.push({
                base64: fullBase64,
                description: reportDescriptions[i] || file.name,
              });
            } catch (fileError) {
              console.error(
                `Error converting file ${file.name} to base64:`,
                fileError
              );
              toast.error(`Failed to process file: ${file.name}`);
              return;
            }
          }
        }
      }

      const updatePayload: any = {
        appointmentId,
      };

      // Only include notes if they've changed
      const currentNotes = watchedNotes || data.notes;
      if (
        currentNotes !==
        (appointmentDetails?.appointment?.remarks ||
          appointmentDetails?.appointment?.appointmentRemarks ||
          "")
      ) {
        updatePayload.remarks = currentNotes;
      }

      // Only include files if there are any to upload
      if (patientRecords.length > 0) {
        updatePayload.patientRecords = patientRecords;
      }

      if (patientReports.length > 0) {
        updatePayload.patientReports = patientReports;
      }

      // Only make API call if there are changes to save
      if (
        updatePayload.remarks !== undefined ||
        patientRecords.length > 0 ||
        patientReports.length > 0
      ) {
        await dispatch(updateAppointmentDocumentsThunk(updatePayload)).unwrap();
        toast.success("Documents and notes updated successfully");

        // Clear uploaded files after successful save
        if (activeFilter === "Patient Record") {
          setPatientRecordFiles([]);
          setRecordDescriptions(["", "", ""]);
        } else {
          setPatientReportFiles([]);
          setReportDescriptions(["", "", ""]);
        }

        // Refetch appointment details to show new files
        const clinicId = clinic?.clinic?.data?.id;
        if (clinicId) {
          dispatch(
            fetchAppointmentDetails({
              appointmentId,
              clinicId: String(clinicId),
            })
          );
        }
      } else {
        toast.info("No changes to save");
      }

      setIsEditing(false);
    } catch (error) {
      console.error("Error updating files and notes:", error);
      toast.error("Failed to update files and notes");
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
      window.location.href = "/dashboard/appointments";
    } catch (error) {
      console.error("Error deleting appointment:", error);
      toast.error("Failed to delete appointment");
    }
  };

  // File upload handlers
  const handleFileUpload = (
    event: React.ChangeEvent<HTMLInputElement>,
    fileIndex: number
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/gif",
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
    ];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Please upload only images, PDFs, or document files");
      return;
    }

    // Validate file size (10MB limit)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      toast.error("File size must be less than 10MB");
      return;
    }

    if (activeFilter === "Patient Report") {
      setPatientReportFiles((prev) => {
        const newFiles = [...prev];
        newFiles[fileIndex] = file;
        return newFiles;
      });
    } else {
      setPatientRecordFiles((prev) => {
        const newFiles = [...prev];
        newFiles[fileIndex] = file;
        return newFiles;
      });
    }
  };

  const handleFileRemove = (fileIndex: number) => {
    if (activeFilter === "Patient Report") {
      setPatientReportFiles((prev) => {
        const newFiles = [...prev];
        delete newFiles[fileIndex];
        return newFiles;
      });
      setReportDescriptions((prev) => {
        const newDescriptions = [...prev];
        newDescriptions[fileIndex] = "";
        return newDescriptions;
      });
    } else {
      setPatientRecordFiles((prev) => {
        const newFiles = [...prev];
        delete newFiles[fileIndex];
        return newFiles;
      });
      setRecordDescriptions((prev) => {
        const newDescriptions = [...prev];
        newDescriptions[fileIndex] = "";
        return newDescriptions;
      });
    }
  };

  const handleDescriptionChange = (fileIndex: number, description: string) => {
    if (activeFilter === "Patient Report") {
      setReportDescriptions((prev) => {
        const newDescriptions = [...prev];
        newDescriptions[fileIndex] = description;
        return newDescriptions;
      });
    } else {
      setRecordDescriptions((prev) => {
        const newDescriptions = [...prev];
        newDescriptions[fileIndex] = description;
        return newDescriptions;
      });
    }
  };

  const getCurrentFiles = () => {
    return activeFilter === "Patient Report"
      ? patientReportFiles
      : patientRecordFiles;
  };

  const getCurrentDescriptions = () => {
    return activeFilter === "Patient Report"
      ? reportDescriptions
      : recordDescriptions;
  };

  const getExistingFiles = () => {
    if (!appointmentDetails) return [];
    return activeFilter === "Patient Report"
      ? appointmentDetails.patientReports || []
      : appointmentDetails.patientRecords || [];
  };

  // Helper function to get authenticated file URL
  const getAuthenticatedFileUrl = (fileUrl: string): string => {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    return `${baseUrl}${fileUrl}?token=${token}`;
  };

  // Helper functions (same as before)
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

  const serviceDetails = getServiceDetails();
  const currentFiles = getCurrentFiles();

  console.log("history", apptHistory);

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
              {[0, 1, 2].map((fileIndex) => {
                const currentFiles = getCurrentFiles();
                const currentDescriptions = getCurrentDescriptions();
                const hasFile = currentFiles[fileIndex];

                return (
                  <div key={fileIndex} style={{ marginBottom: "20px" }}>
                    <UploadBox>
                      <UploadLabel
                        htmlFor={`upload-${activeFilter}-${fileIndex}`}
                        style={{
                          cursor: isEditing ? "pointer" : "default",
                          opacity: isEditing ? 1 : 0.6,
                        }}
                      >
                        <AddContainer>
                          <IoIosAdd
                            size={24}
                            style={{
                              color: "white",
                              backgroundColor: isEditing
                                ? "var(--color-highlight)"
                                : "#ccc",
                              width: "25px",
                              height: "25px",
                              borderRadius: "50%",
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                            }}
                          />
                        </AddContainer>
                        {`Upload ${activeFilter} ${fileIndex + 1}`}
                      </UploadLabel>
                      <input
                        id={`upload-${activeFilter}-${fileIndex}`}
                        type="file"
                        style={{ display: "none" }}
                        disabled={!isEditing}
                        onChange={(e) => handleFileUpload(e, fileIndex)}
                        accept=".pdf,.jpg,.jpeg,.png,.gif,.doc,.docx,.txt"
                      />
                    </UploadBox>

                    {/* Image preview below the upload box */}
                    {hasFile && isEditing && (
                      <div
                        style={{
                          marginTop: "12px",
                          position: "relative",
                          display: "inline-block",
                        }}
                      >
                        {hasFile.type.startsWith("image/") ? (
                          <div
                            style={{
                              position: "relative",
                              display: "inline-block",
                            }}
                          >
                            <img
                              src={URL.createObjectURL(hasFile)}
                              alt={hasFile.name}
                              style={{
                                width: "150px",
                                height: "120px",
                                objectFit: "cover",
                                borderRadius: "8px",
                                border: "2px solid #e9ecef",
                                boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                              }}
                            />
                            <button
                              type="button"
                              onClick={() => handleFileRemove(fileIndex)}
                              style={{
                                position: "absolute",
                                top: "-8px",
                                right: "-8px",
                                background: "#dc3545",
                                color: "white",
                                border: "none",
                                borderRadius: "50%",
                                width: "24px",
                                height: "24px",
                                fontSize: "14px",
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontWeight: "bold",
                                boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                                zIndex: 1,
                              }}
                            >
                              ×
                            </button>
                          </div>
                        ) : (
                          <div
                            style={{
                              width: "150px",
                              height: "120px",
                              backgroundColor: "#f8f9fa",
                              border: "2px solid #e9ecef",
                              borderRadius: "8px",
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "center",
                              justifyContent: "center",
                              position: "relative",
                              fontSize: "14px",
                              color: "#666",
                              textAlign: "center",
                              padding: "12px",
                              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                            }}
                          >
                            <div
                              style={{ fontSize: "24px", marginBottom: "8px" }}
                            >
                              {hasFile.type.includes("pdf")
                                ? "📄"
                                : hasFile.type.includes("doc")
                                ? "📝"
                                : hasFile.type.includes("txt")
                                ? "📋"
                                : "📎"}
                            </div>
                            <div
                              style={{
                                wordBreak: "break-word",
                                fontSize: "12px",
                                fontWeight: "500",
                              }}
                            >
                              {hasFile.name.length > 20
                                ? hasFile.name.substring(0, 20) + "..."
                                : hasFile.name}
                            </div>
                            <button
                              type="button"
                              onClick={() => handleFileRemove(fileIndex)}
                              style={{
                                position: "absolute",
                                top: "-8px",
                                right: "-8px",
                                background: "#dc3545",
                                color: "white",
                                border: "none",
                                borderRadius: "50%",
                                width: "24px",
                                height: "24px",
                                fontSize: "14px",
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontWeight: "bold",
                                boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                                zIndex: 1,
                              }}
                            >
                              ×
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </BottomUploadContainer>

            {/* Display existing files */}
            {getExistingFiles().length > 0 && (
              <div style={{ marginTop: "20px" }}>
                <NotesLabel>Existing {activeFilter}s</NotesLabel>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  {getExistingFiles().map((file: any, index: number) => (
                    <div
                      key={file.id || index}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "8px 12px",
                        backgroundColor: "#f8f9fa",
                        borderRadius: "4px",
                        border: "1px solid #e9ecef",
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: "500", fontSize: "14px" }}>
                          {file.description || `File ${index + 1}`}
                        </div>
                        <div style={{ fontSize: "12px", color: "#666" }}>
                          Uploaded:{" "}
                          {new Date(file.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                      <a
                        href={getAuthenticatedFileUrl(file.fileUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          padding: "4px 8px",
                          backgroundColor: "#007bff",
                          color: "white",
                          textDecoration: "none",
                          borderRadius: "4px",
                          fontSize: "12px",
                        }}
                      >
                        View
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <BottomTextContainer>
              <NotesLabel>Notes</NotesLabel>
              <NotesTextArea
                placeholder={
                  appointmentDetails?.appointment?.appointmentRemarks ||
                  appointmentDetails?.appointment?.remarks ||
                  "Add notes..."
                }
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                readOnly={!isEditing}
                style={{
                  backgroundColor: isEditing ? "white" : "#f5f5f5",
                  cursor: isEditing ? "text" : "default",
                  border: isEditing ? "1px solid #ddd" : "1px solid #e5e5e5",
                }}
                {...register("notes", {
                  onChange: (e) => setNotes(e.target.value),
                })}
              />
            </BottomTextContainer>

            {documentsLoading && (
              <div
                style={{
                  padding: "10px",
                  textAlign: "center",
                  backgroundColor: "#f0f8ff",
                  borderRadius: "4px",
                  margin: "10px 0",
                }}
              >
                Uploading files and updating notes...
              </div>
            )}

            {documentsError && (
              <div
                style={{
                  padding: "10px",
                  textAlign: "center",
                  backgroundColor: "#ffe6e6",
                  borderRadius: "4px",
                  margin: "10px 0",
                  color: "#d00",
                }}
              >
                Error: {documentsError}
              </div>
            )}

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

        {/* Patient information display only - no longer editable */}
        <Form>
          <FormRowOne>
            <Label>
              Full name
              <Input
                value={pat?.fullName || pat?.patientName || "N/A"}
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
                  value={pat?.mobileNumber || pat?.patientPhoneNumber || "N/A"}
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
                value={pat?.email || pat?.patientEmail || "N/A"}
                readOnly
                style={{ backgroundColor: "#f5f5f5", cursor: "default" }}
              />
            </Label>
            <Label>
              Gender
              <Input
                value={
                  capitalizeFirst(pat?.gender || pat?.patientGender) || "N/A"
                }
                readOnly
                style={{ backgroundColor: "#f5f5f5", cursor: "default" }}
              />
            </Label>
            <Label>
              Age
              <Input
                value={
                  pat?.age?.toString() || pat?.patientAge?.toString() || "N/A"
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
                        src={HealthOne} // You might want to map this properly based on problem type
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

      {isDeleteModalOpen && (
        <DeleteConfirmModal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={handleDelete}
          patientName={pat?.fullName || pat?.patientName || "this appointment"}
        />
      )}
    </Container>
  );
}
