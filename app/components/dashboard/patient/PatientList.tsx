import React, { useState, useMemo } from "react";
import styled from "@emotion/styled";
import { AiOutlineSearch } from "react-icons/ai";
import { useRouter } from "next/navigation";
import Image from "next/image";
import EmptyList from "@/public/dashboard/patient/EmptyList.svg";
import { getAvatarSrc } from "@/app/utils/imageUtils";

import { useDispatch } from "react-redux";
import {
  setSelectedPatient,
  PatientFormData,
} from "@/app/store/slices/patientSlice";
import { capitalizeFirst } from "@/app/utils/capitalizeFirst";

interface Patient {
  id?: number;
  fullName: string;
  mobileNumber: string;
  email: string;
  gender: string;
  age: number;
  remarks: string;
  bloodGroup: string;
  healthProblems?: { id: string; [key: string]: any }[];
  accountPin?: string;
  familyMembers?: any[];
  patientStatus?: string;
  createdAt: string;
  updatedAt: string;
  nextAppointment?: {
    date: string;
    time: string;
    doctor: {
      image: string;
      name: string;
      designation: string;
    };
  };
  // Fields that might be missing or need to be derived
  patientId?: string; // Derived from id
  patientFullName?: string; // Derived from fullName
  patientPhoneNumber?: string; // Derived from mobileNumber
  // patientAge?: number; // Derived from age
  patientGender?: string; // Derived from gender
  patientDOB?: string; // Not in fetched data, will be empty
  patientNextAppointmentDate?: string; // Not in fetched data, will be empty
  patientDoctorName?: string; // Not in fetched data, will be empty
  patientDoctorDesignation?: string; // Not in fetched data, will be empty
}

interface PatientListProps {
  patients: Patient[];
  patientStatus: "idle" | "loading" | "succeeded" | "failed";
}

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
`;

const SearchButton = styled.button`
  background: var(--color-primary);
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 0 12px 12px 0;
  cursor: pointer;
  font-weight: 500;
  font-size: 14px;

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
    height: 600px;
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
  padding-bottom: 4px;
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
  max-height: 500px;

  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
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
    const status = props.status.toLowerCase();
    switch (status) {
      case "active":
        return "#e8f5e8";
      case "inactive":
        return "#ffeaea";
      case "recovered":
        return "#e8f2ff";
      case "under treatment":
        return "#f3e8ff";
      case "unknown":
        return "#f5f5f5";
      default:
        return "#f0f0f0";
    }
  }};
  color: ${(props) => {
    const status = props.status.toLowerCase();
    switch (status) {
      case "active":
        return "#2d5a2d";
      case "inactive":
        return "#d32f2f";
      case "recovered":
        return "#1976d2";
      case "under treatment":
        return "#7b1fa2";
      case "unknown":
        return "#888";
      default:
        return "#666";
    }
  }};
`;
const EmptyListContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%; /* Take full height of parent */
  width: 100%;
`;

const PatientList = ({ patients, patientStatus }: PatientListProps) => {
  const filters: string[] = ["All", "Active", "Inactive", "Recovered"];
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const router = useRouter();

  const dispatch = useDispatch();

  console.log("Patients variable", patients);

  console.log("Patients", patients);

  const handleRowClick = (patient: Patient) => {
    const patientFormData: PatientFormData = {
      id: patient.id,
      fullName: patient.fullName,
      mobileNumber: patient.mobileNumber,
      email: patient.email,
      gender: patient.gender,
      age: patient.age,
      remarks: patient.remarks,
      bloodGroup: patient.bloodGroup,
      healthProblems: Array.isArray(patient.healthProblems)
        ? patient.healthProblems
        : [],
      accountPin: patient.accountPin || "",
      familyMembers: patient.familyMembers || [],
      patientStatus: patient.patientStatus,
      createdAt: patient.createdAt,
      updatedAt: patient.updatedAt,
    };
    dispatch(setSelectedPatient(patientFormData)); // store full patient
    router.push(`/dashboard/admin/patients/details/${patient.id}`); // Use patient.id
  };

  const getInitials = (name: string | undefined) => {
    if (!name) return "";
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

  const [searchTerm, setSearchTerm] = useState<string>("");

  const filteredPatients = useMemo(() => {
    let filtered = patients;

    // Filter by status (case-insensitive)
    if (activeFilter !== "All") {
      filtered = filtered.filter(
        (patient: Patient) =>
          patient.patientStatus.toLowerCase() === activeFilter.toLowerCase()
      );
    }

    // Filter by search term (already case-insensitive)
    if (searchTerm.trim()) {
      filtered = filtered.filter(
        (patient: Patient) =>
          patient.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          patient.mobileNumber.includes(searchTerm) ||
          patient.id.toString().includes(searchTerm)
      );
    }

    return filtered;
  }, [patients, activeFilter, searchTerm]);
  return (
    <Wrapper>
      <TopRow>
        <HeadingText>Patient List</HeadingText>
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
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <SearchButton>Search</SearchButton>
        </SearchBarContainer>
      </FilterRow>

      {filteredPatients.length === 0 && patientStatus === "succeeded" ? (
        <EmptyListContainer>
          <Image src={EmptyList} alt="Empty List" width={200} height={200} />
        </EmptyListContainer>
      ) : (
        <PatientTable>
          <Table>
            <thead>
              <tr>
                <TableHeader>Patient ID/MRN</TableHeader>
                <TableHeader>Full name</TableHeader>
                <TableHeader>Age/DOB</TableHeader>
                <TableHeader>Next Appointment</TableHeader>
                <TableHeader>Doctor Assigned</TableHeader>
                <TableHeader>Status</TableHeader>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient: Patient, index: number) => (
                <TableRow
                  key={index}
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
                      {patient.id}
                    </span>
                  </TableData>

                  <TableData>
                    <PatientInfo>
                      <Avatar bgColor={getAvatarColor(index)}>
                        {getInitials(patient.fullName)}
                      </Avatar>
                      <PatientDetails>
                        <PatientName>{patient.fullName}</PatientName>
                        <PatientPhone>{patient.mobileNumber}</PatientPhone>
                      </PatientDetails>
                    </PatientInfo>
                  </TableData>

                  <TableData>
                    <AgeContainer>
                      <Age>{patient.age}</Age>
                      <GenderIcon
                        style={{
                          color:
                            patient.gender === "male" ? "#3b82f6" : "#ec4899",
                        }}
                      >
                        {patient.gender === "male" ? "♂" : "♀"}
                      </GenderIcon>
                    </AgeContainer>
                    <DOB>{patient.patientDOB || "-"}</DOB>
                  </TableData>

                  <TableData>
                    {patient.nextAppointment ? (
                      <span style={{ fontSize: "14px", color: "#333" }}>
                        {patient.nextAppointment.date} at{" "}
                        {patient.nextAppointment.time}
                      </span>
                    ) : (
                      <span style={{ fontSize: "14px", color: "#333" }}>-</span>
                    )}
                  </TableData>

                  <TableData>
                    {patient.nextAppointment?.doctor ? (
                      <PatientInfo>
                        <div
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            background: getAvatarColor(index + 1),
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "white",
                            fontWeight: 500,
                            fontSize: "12px",
                            overflow: "hidden",
                          }}
                        >
                          {patient.nextAppointment.doctor.image ? (
                            <Image
                              src={getAvatarSrc(patient.nextAppointment.doctor.image)}
                              alt="Doctor Avatar"
                              width={32}
                              height={32}
                              style={{ objectFit: "cover", width: "100%", height: "100%" }}
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = EmptyList.src; // Fallback image
                              }}
                            />
                          ) : (
                            getInitials(patient.nextAppointment.doctor.name)
                          )}
                        </div>
                        <PatientDetails>
                          <DoctorName>
                            {patient.nextAppointment.doctor.name}
                          </DoctorName>
                          <DoctorDesignation>
                            {patient.nextAppointment.doctor.designation}
                          </DoctorDesignation>
                        </PatientDetails>
                      </PatientInfo>
                    ) : (
                      <span style={{ fontSize: "14px", color: "#333" }}>-</span>
                    )}
                  </TableData>

                  <TableData>
                    <StatusBadge status={patient.patientStatus}>
                      {capitalizeFirst(patient.patientStatus)}
                    </StatusBadge>
                  </TableData>
                </TableRow>
              ))}
            </tbody>
          </Table>
        </PatientTable>
      )}
    </Wrapper>
  );
};

export default PatientList;
