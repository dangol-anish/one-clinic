import React, { useState, useEffect } from "react";
import styled from "@emotion/styled";
import { AiOutlineSearch } from "react-icons/ai";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import {
  setSelectedPatient,
  PatientFormData,
} from "@/app/store/slices/patientSlice";
import {
  fetchAppointmentsByClinic,
  selectAppointments,
  selectAppointmentsStatus,
  selectAppointmentsError,
} from "@/app/store/slices/appointmentSlice";
import { AppDispatch, RootState } from "@/app/store/store";
import { useAuthToken } from "@/app/hooks/useAuthToken";
import { toast } from "react-toastify";
import axios from "axios";
import { RiArrowDropDownLine } from "react-icons/ri";
import EmptyList from "@/public/dashboard/patient/EmptyList.svg";
import Image from "next/image";
import { getSafeBase64ImageSrc } from "@/app/utils/imageUtils";

const APPOINTMENT_STATUSES = [
  "SCHEDULED",
  "CONFIRMED",
  "CANCELLED",
  "RESCHEDULED",
  "COMPLETED",
  "NO_SHOW",
  "IN_PROGRESS",
  "PAYMENT_PENDING",
  "FOLLOW_UP_REQUIRED",
  "TEST_IN_PROGRESS",
];

const SearchBarContainer = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  width: 100%;
  max-width: 400px;
`;

const SearchInput = styled.input`
  flex: 1;
  border: none;
  outline: none;
  font-size: 14px;
  border-radius: 12px 0 0 12px;
  background: transparent;
  padding: 8px 12px;
`;

const SearchButton = styled.button`
  background: var(--color-primary);
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 0 12px 12px 0;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;

  &:hover {
    opacity: 0.9;
  }
`;

const SearchIconWrapper = styled.div`
  display: flex;
  align-items: center;
  padding: 0 8px;
  color: #7e7e7e;
`;

const Wrapper = styled.div`
  @media (min-width: 768px) {
    padding: 16px;
    border: 1px solid var(--stroke);
    border-radius: 16px;
    height: 800px;
    display: flex;
    flex-direction: column;
    gap: 1em;
    margin-bottom: 1em;
  }
`;

const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const HeadingText = styled.div`
  font-size: 20px;
`;

const LinkButton = styled.div`
  color: #7e7e7e;
  font-size: 14px;
  font-weight: 400;
  cursor: pointer;
`;

const FilterRow = styled.div`
  display: flex;
  justify-content: space-between;
`;

const FiltersContainer = styled.div`
  display: flex;
  gap: 0.5em;
`;

interface FilterProps {
  active: boolean;
}

const Filter = styled.div<FilterProps>`
  border: ${(props) =>
    props.active
      ? "1px solid var(--primary-color);"
      : "1px solid var(--stroke);"};
  background: ${(props) =>
    props.active ? "var(--foundation)" : "transparent"};
  padding: 4px 12px;
  color: var(--primary-color);
  border-radius: 12px;
  cursor: pointer;
  font-weight: 500;
  transition: 0.2s all ease-in-out;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const PatientTable = styled.div`
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
  &::-webkit-scrollbar {
    display: none;
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const TableHeader = styled.th`
  text-align: left;
  font-size: 14px;
  font-weight: 500;
  color: #7e7e7e;
  padding: 12px 0;
  background-color: #f8fbff;
  border-bottom: 1px solid #f0f0f0;
  padding-left: 1em;
`;

const TableRow = styled.tr`
  border-bottom: 1px solid #f8f8f8;

  &:hover {
    background-color: #fafafa;
  }
`;

const TableData = styled.td`
  padding: 16px 0;
  vertical-align: middle;
  padding-left: 1em;
`;

const PatientInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Avatar = styled.div<{ bgColor: string }>`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${(props) => props.bgColor};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 500;
  font-size: 14px;
`;

const PatientDetails = styled.div``;

const PatientName = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #333;
`;

const PatientPhone = styled.div`
  font-size: 12px;
  color: #7e7e7e;
`;

const AgeContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Age = styled.span`
  font-size: 14px;
  color: #333;
`;

const GenderIcon = styled.span`
  color: #7e7e7e;
  font-size: 16px;
`;

const DOB = styled.div`
  font-size: 12px;
  color: #7e7e7e;
`;

const DoctorAvatar = ({
  bgColor,
  doctorImage,
  children,
}: {
  bgColor: string;
  doctorImage?: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      style={{
        width: "32px",
        height: "32px",
        borderRadius: "50%",
        background: bgColor,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        fontWeight: 500,
        fontSize: "12px",
        overflow: "hidden", // Ensure image is clipped to circle
      }}
    >
      {doctorImage ? (
        <Image
          src={getSafeBase64ImageSrc(doctorImage)}
          alt="Doctor Avatar"
          width={32}
          height={32}
          style={{ objectFit: "cover", width: "100%", height: "100%" }}
        />
      ) : (
        children
      )}
    </div>
  );
};

const DoctorName = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #333;
`;

const DoctorDesignation = styled.div`
  font-size: 12px;
  color: #7e7e7e;
`;

interface StatusSelectProps {
  status: string;
}

const StatusSelect = styled.select<StatusSelectProps>`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
  border: 1px solid transparent;
  background: ${(props) => {
    switch (props.status) {
      case "SCHEDULED":
        return "#e8f2ff";
      case "CONFIRMED":
        return "#e8f5e8";
      case "CANCELLED":
        return "#ffeaea";
      case "RESCHEDULED":
        return "#fff3e0";
      case "COMPLETED":
        return "#e8f5e8";
      case "NO_SHOW":
        return "#f3e8ff";
      case "IN_PROGRESS":
        return "#fff3e0";
      case "PAYMENT_PENDING":
        return "#ffeaea";
      case "FOLLOW_UP_REQUIRED":
        return "#e8f2ff";
      case "TEST_IN_PROGRESS":
        return "#f3e8ff";
      default:
        return "#f0f0f0";
    }
  }};
  color: ${(props) => {
    switch (props.status) {
      case "SCHEDULED":
        return "#1976d2";
      case "CONFIRMED":
        return "#2d5a2d";
      case "CANCELLED":
        return "#d32f2f";
      case "RESCHEDULED":
        return "#e65100";
      case "COMPLETED":
        return "#2d5a2d";
      case "NO_SHOW":
        return "#7b1fa2";
      case "IN_PROGRESS":
        return "#e65100";
      case "PAYMENT_PENDING":
        return "#d32f2f";
      case "FOLLOW_UP_REQUIRED":
        return "#1976d2";
      case "TEST_IN_PROGRESS":
        return "#7b1fa2";
      default:
        return "#666";
    }
  }};
  cursor: pointer;
  appearance: none; /* Remove default select arrow */
  -webkit-appearance: none;
  -moz-appearance: none;
  text-align: center;
  padding-right: 30px; /* Make space for the icon */
  &:focus {
    outline: none;
    border-color: var(--primary-color);
  }
`;

const StatusSelectWrapper = styled.div`
  position: relative;
  display: inline-block;
`;

const DropdownIcon = styled(RiArrowDropDownLine)`
  position: absolute;
  right: 5px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  font-size: 20px;
  color: #7e7e7e;
`;

interface Patient {
  patientId: string;
  patientFullName: string;
  patientPhoneNumber: string;
  patientAge: number;
  patientGender: string;
  patientDOB: string;
  patientStatus: string;
  patientNextAppointmentDate: string;
  patientDoctorName: string;
  patientDoctorDesignation: string;
  patientAppointmentStatus?: string;
  doctorImage?: string;
}

const AppointmentList = () => {
  const filters: string[] = [
    "All",
    "SCHEDULED",
    "COMPLETED",
    "CANCELLED",
    "NO_SHOW",
  ];
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const appointments = useSelector(
    (state: RootState) => state.appointments.appointments
  );
  const status = useSelector(selectAppointmentsStatus);
  const error = useSelector(selectAppointmentsError);
  const token = useAuthToken(); // Call useAuthToken at the top level
  const clinicId = useSelector(
    (state: RootState) => state.clinic.clinic?.data?.id || null
  );
  useEffect(() => {
    if (clinicId) {
      dispatch(fetchAppointmentsByClinic(String(clinicId)));
    }
  }, [dispatch, clinicId]);

  useEffect(() => {
    if (appointments) {
      console.log("Full appointments object:", appointments);
    }
  }, [appointments]);

  useEffect(() => {
    if (appointments) {
      console.log("Full appointments object:", appointments);
    }
  }, [appointments]);

  const handleRowClick = async (patient: Patient) => {
    const patientFormData: PatientFormData = {
      fullName: patient.patientFullName,
      mobileNumber: patient.patientPhoneNumber,
      email: "", // Not available in Patient type
      gender: patient.patientGender,
      age: patient.patientAge,
      remarks: "", // Not available in Patient type
      bloodGroup: "", // Not available in Patient type
      healthProblems: [], // Not available in Patient type
      accountPin: "", // Not available in Patient type
      familyMembers: [], // Not available in Patient type
    };
    dispatch(setSelectedPatient(patientFormData));

    // New API call to fetch appointment details
    const NEXT_PUBLIC_BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
    const NEXT_PUBLIC_API_KEY = process.env.NEXT_PUBLIC_API_KEY;
    // token is already available from the top-level useAuthToken() call

    if (!token) {
      toast.error("Authentication token not found. Please log in.");
      console.error("Authentication token not found.");
      // Do not return here, still navigate to details page if possible
    }

    if (!NEXT_PUBLIC_BASE_URL || !NEXT_PUBLIC_API_KEY) {
      toast.error("API configuration missing.");
      console.error("API Base URL or Key is not defined.");
      // Do not return here, still navigate to details page if possible
    }

    if (!clinicId) {
      toast.error("Clinic ID not found. Cannot fetch appointment details.");
      console.error("Clinic ID not found.");
      return; // Prevent API call if clinicId is missing
    }

    const detailsApiUrl = `${NEXT_PUBLIC_BASE_URL}/appointments/${patient.patientId}/clinic/${clinicId}/details`;
    const headers = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "Api-Key": NEXT_PUBLIC_API_KEY,
    };

    try {
      console.log("Attempting to fetch appointment details...");
      console.log("Details API URL:", detailsApiUrl);
      console.log("Request Headers:", headers);

      const response = await axios.get(detailsApiUrl, { headers });
      console.log("Appointment Details API Success Response:", response.data);
    } catch (error: any) {
      console.error("Error fetching appointment details:");
      if (error.response) {
        console.error("Error Response Data:", error.response.data);
        console.error("Error Response Status:", error.response.status);
      } else if (error.request) {
        console.error("Error Request:", error.request);
      } else {
        console.error("Error Message:", error.message);
      }
    }

    router.push(`/dashboard/admin/appointments/details/${patient.patientId}`);
  };

  const handleSearch = () => {
    // Implement search functionality here
    console.log("Searching for:", searchQuery);
  };

  const patientData: Patient[] =
    appointments && Array.isArray(appointments)
      ? appointments.map((appointment: any) => {
          console.log("Appointment object in AppointmentList:", appointment);
          return {
            patientId: String(appointment.id) || "",
            patientFullName: appointment.patientName || "N/A",
            patientPhoneNumber: appointment.patientPhoneNumber || "N/A",
            patientAge: appointment.patientAge || 0,
            patientGender: appointment.patientGender || "",
            patientDOB: appointment.patientDOB || "",
            patientNextAppointmentDate: appointment.appointmentDate || "N/A",
            patientDoctorName: appointment.doctorName || "N/A",
            patientDoctorDesignation: appointment.doctorDesignation || "",
            patientStatus: appointment.status || "N/A",
            patientAppointmentStatus: appointment.appointmentType || "N/A",
            doctorImage: appointment.doctorImage || undefined,
          };
        })
      : [];

  // Filter appointments based on active filter
  const filteredPatientData = patientData.filter((patient) => {
    if (activeFilter === "All") return true;
    return patient.patientStatus === activeFilter;
  });

  // Filter by search query
  const searchFilteredData = filteredPatientData.filter(
    (patient) =>
      patient.patientFullName
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      patient.patientPhoneNumber.includes(searchQuery) ||
      patient.patientId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const getAvatarColor = (index: number) => {
    const colors = [
      "#3b82f6",
      "#10b981",
      "#8b5cf6",
      "#f59e0b",
      "#ef4444",
      "#06b6d4",
    ];
    return colors[index % colors.length];
  };

  const formatStatusForDisplay = (status: string) => {
    if (status === "All") return "All";
    return status
      .replace(/_/g, " ")
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const handleStatusChange = async (
    e: React.ChangeEvent<HTMLSelectElement>,
    appointmentId: string
  ) => {
    e.stopPropagation();
    const newStatus = e.target.value;
    console.log("handleStatusChange triggered:", { newStatus, appointmentId });

    if (!token) {
      toast.error("Authentication token not found. Please log in.");
      console.error("Authentication token not found.");
      return;
    }

    const NEXT_PUBLIC_BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
    const NEXT_PUBLIC_API_KEY = process.env.NEXT_PUBLIC_API_KEY;

    if (!NEXT_PUBLIC_BASE_URL) {
      toast.error("API Base URL is not configured.");
      console.error("API Base URL (NEXT_PUBLIC_BASE_URL) is not defined.");
      return;
    }

    if (!NEXT_PUBLIC_API_KEY) {
      toast.error("API Key is not configured.");
      console.error("API Key (NEXT_PUBLIC_API_KEY) is not defined.");
      return;
    }

    const apiUrl = `${NEXT_PUBLIC_BASE_URL}/appointments/${appointmentId}/status`;
    const payload = { status: newStatus };
    const headers = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "Api-Key": NEXT_PUBLIC_API_KEY,
    };

    console.log("Attempting to update appointment status...");
    console.log("API URL:", apiUrl);
    console.log("Request Payload:", payload);
    console.log("Request Headers:", headers);

    try {
      const response = await axios.patch(apiUrl, payload, { headers });
      console.log("API Success Response:", response.data);
      toast.success("Appointment status updated successfully!");
      const currentClinicId = clinicId; // Capture current clinicId for dispatch
      if (currentClinicId) {
        console.log(
          "Dispatching fetchAppointmentsByClinic with clinicId:",
          currentClinicId
        );
        dispatch(fetchAppointmentsByClinic(String(currentClinicId))); // Refresh the list
      } else {
        console.error("Clinic ID is null, cannot refresh appointments list.");
      }
    } catch (error: any) {
      console.error("Error updating appointment status:", error);
      if (error.response) {
        console.error("Error Response Data:", error.response.data);
        console.error("Error Response Status:", error.response.status);
        console.error("Error Response Headers:", error.response.headers);
        toast.error(
          error.response.data.message || "Failed to update appointment status."
        );
      } else if (error.request) {
        console.error("Error Request:", error.request);
        toast.error("No response received from server. Please try again.");
      } else {
        console.error("Error Message:", error.message);
        toast.error("An unexpected error occurred. Please try again.");
      }
      console.error("Error Config:", error.config);
    }
  };

  return (
    <Wrapper>
      <TopRow>
        <HeadingText>Appointment List</HeadingText>
        <LinkButton>View All</LinkButton>
      </TopRow>

      <FilterRow>
        <FiltersContainer>
          {filters.map((filter) => (
            <Filter
              key={filter}
              active={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {formatStatusForDisplay(filter)}
            </Filter>
          ))}
        </FiltersContainer>
        <SearchBarContainer>
          <SearchIconWrapper>
            <AiOutlineSearch size={18} />
          </SearchIconWrapper>
          <SearchInput
            placeholder="Search for anything"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </SearchBarContainer>
      </FilterRow>

      <PatientTable>
        <Table>
          <thead>
            <tr>
              <TableHeader>Appointment ID</TableHeader>
              <TableHeader>Patient Name</TableHeader>
              <TableHeader>Doctor Assigned</TableHeader>
              <TableHeader>Appointment Type</TableHeader>
              <TableHeader>Appointment Date</TableHeader>
              <TableHeader>Status</TableHeader>
            </tr>
          </thead>
          <tbody>
            {status === "loading" ? (
              <TableRow>
                <TableData
                  colSpan={6}
                  style={{ textAlign: "center", padding: "20px" }}
                >
                  Loading appointments...
                </TableData>
              </TableRow>
            ) : status === "failed" ? (
              <TableRow>
                <TableData
                  colSpan={6}
                  style={{ textAlign: "center", padding: "20px" }}
                >
                  Error loading appointments: {error}
                </TableData>
              </TableRow>
            ) : searchFilteredData.length > 0 ? (
              searchFilteredData.map((patient, index) => (
                <TableRow
                  key={patient.patientId || index}
                  onClick={() => handleRowClick(patient)}
                  style={{ cursor: "pointer" }}
                >
                  <TableData>
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: "500",
                        color: "#333",
                      }}
                    >
                      {patient.patientId}
                    </span>
                  </TableData>

                  <TableData>
                    <PatientInfo>
                      <Avatar bgColor={getAvatarColor(index)}>
                        {getInitials(patient.patientFullName)}
                      </Avatar>
                      <PatientDetails>
                        <PatientName>{patient.patientFullName}</PatientName>
                        <PatientPhone>
                          {patient.patientPhoneNumber}
                        </PatientPhone>
                      </PatientDetails>
                    </PatientInfo>
                  </TableData>
                  <TableData>
                    {patient.patientDoctorName && (
                      <PatientInfo>
                        <DoctorAvatar
                          bgColor={getAvatarColor(index + 1)}
                          doctorImage={patient.doctorImage}
                        >
                          {getInitials(patient.patientDoctorName)}
                        </DoctorAvatar>
                        <PatientDetails>
                          <DoctorName>{patient.patientDoctorName}</DoctorName>
                          <DoctorDesignation>
                            {patient.patientDoctorDesignation}
                          </DoctorDesignation>
                        </PatientDetails>
                      </PatientInfo>
                    )}
                  </TableData>

                  <TableData>
                    {patient.patientAppointmentStatus && (
                      <span style={{ fontSize: "14px", color: "#333" }}>
                        {patient.patientAppointmentStatus}
                      </span>
                    )}
                  </TableData>

                  <TableData>
                    {patient.patientNextAppointmentDate && (
                      <span style={{ fontSize: "14px", color: "#333" }}>
                        {patient.patientNextAppointmentDate}
                      </span>
                    )}
                  </TableData>

                  <TableData>
                    <StatusSelectWrapper>
                      <StatusSelect
                        status={patient.patientStatus}
                        value={patient.patientStatus}
                        onChange={(e) =>
                          handleStatusChange(e, patient.patientId)
                        }
                        onClick={(e) => e.stopPropagation()}
                      >
                        {APPOINTMENT_STATUSES.map((statusOption) => (
                          <option key={statusOption} value={statusOption}>
                            {formatStatusForDisplay(statusOption)}
                          </option>
                        ))}
                      </StatusSelect>
                      <DropdownIcon />
                    </StatusSelectWrapper>
                  </TableData>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableData
                  colSpan={6}
                  style={{ textAlign: "center", padding: "20px" }}
                >
                  <Image
                    src={EmptyList}
                    alt="No Appointments"
                    style={{
                      margin: "0 auto",
                      display: "block",
                      width: "150px",

                      paddingTop: "10em",
                    }}
                  />
                </TableData>
              </TableRow>
            )}
          </tbody>
        </Table>
      </PatientTable>
    </Wrapper>
  );
};

export default AppointmentList;
