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

const DoctorAvatar = styled.div<{ bgColor: string }>`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${(props) => props.bgColor};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 500;
  font-size: 12px;
`;

const DoctorName = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #333;
`;

const DoctorDesignation = styled.div`
  font-size: 12px;
  color: #7e7e7e;
`;

interface StatusBadgeProps {
  status: string;
}

const StatusBadge = styled.span<StatusBadgeProps>`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
  background: ${(props) => {
    switch (props.status) {
      case "Active":
        return "#e8f5e8";
      case "Inactive":
        return "#ffeaea";
      case "Recovered":
        return "#e8f2ff";
      case "Under Treatment":
        return "#f3e8ff";
      case "Scheduled":
        return "#e8f2ff";
      case "Completed":
        return "#e8f5e8";
      case "Canceled":
        return "#ffeaea";
      case "No Show":
        return "#f3e8ff";
      default:
        return "#f0f0f0";
    }
  }};
  color: ${(props) => {
    switch (props.status) {
      case "Active":
        return "#2d5a2d";
      case "Inactive":
        return "#d32f2f";
      case "Recovered":
        return "#1976d2";
      case "Under Treatment":
        return "#7b1fa2";
      case "Scheduled":
        return "#1976d2";
      case "Completed":
        return "#2d5a2d";
      case "Canceled":
        return "#d32f2f";
      case "No Show":
        return "#7b1fa2";
      default:
        return "#666";
    }
  }};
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
}

const AppointmentList = () => {
  const filters: string[] = [
    "All",
    "Scheduled",
    "Completed",
    "Canceled",
    "No Show",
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

  useEffect(() => {
    const clinicId = "1"; // Replace with actual clinicId
    dispatch(fetchAppointmentsByClinic(clinicId));
  }, [dispatch]);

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

  const handleRowClick = (patient: Patient) => {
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
    router.push(`/dashboard/admin/appointments/details/${patient.patientId}`);
  };

  const handleSearch = () => {
    // Implement search functionality here
    console.log("Searching for:", searchQuery);
  };

  const patientData: Patient[] =
    appointments && Array.isArray(appointments)
      ? appointments.map((appointment: any) => ({
          patientId: appointment.id || "",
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
        }))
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
              {filter}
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
          <SearchButton onClick={handleSearch}>Search</SearchButton>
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
                        <DoctorAvatar bgColor={getAvatarColor(index + 1)}>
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
                    <StatusBadge status={patient.patientStatus}>
                      {patient.patientStatus}
                    </StatusBadge>
                  </TableData>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableData
                  colSpan={6}
                  style={{ textAlign: "center", padding: "20px" }}
                >
                  No appointments found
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
