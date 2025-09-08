import styled from "@emotion/styled";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AiOutlineSearch } from "react-icons/ai";


import { useDispatch } from "react-redux";
import { setSelectedPatient, PatientFormData } from "@/app/store/slices/patientSlice";
import { AiOutlineEdit, AiOutlineDelete } from "react-icons/ai";
import { BiShow } from "react-icons/bi";

const SearchBarContainer = styled.div`
  display: flex;
  align-items: center;

  border: 1px solid var(--stroke);
  border-radius: 12px;

  width: 100%;
  max-width: 400px;
`;

interface ActionButtonProps {
  color: string;
}

const ActionButton = styled.button<ActionButtonProps>`
  background: transparent;
  border: none;
  cursor: pointer;
  margin: 0 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${(props) => props.color};
  font-size: 18px;

  &:hover {
    opacity: 0.8;
  }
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

  height: 100%;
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
}

const ServiceList = () => {
  const filters: string[] = ["All", "Active", "Inactive", "Recovered"];
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const router = useRouter();

  const dispatch = useDispatch();

  const handleRowClick = (patient: Patient) => {
    const patientFormData: PatientFormData = {
      fullName: patient.patientFullName,
      mobileNumber: patient.patientPhoneNumber,
      email: "", // Not available in Patient type
      gender: patient.patientGender,
      age: patient.patientAge.toString(),
      remarks: "", // Not available in Patient type
      bloodGroup: "", // Not available in Patient type
      healthProblems: [], // Not available in Patient type
      accountPin: "", // Not available in Patient type
      familyMembers: [], // Not available in Patient type
    };
    dispatch(setSelectedPatient(patientFormData)); // store full patient
    router.push(`/dashboard/admin/patients/details/${patient.patientId}`);
  };

  const patientData: Patient[] = [
    {
      patientId: "P001",
      patientFullName: "Nikita Shrestha",
      patientPhoneNumber: "9812345678",
      patientAge: 34,
      patientGender: "Female",
      patientDOB: "1996/03/06",
      patientNextAppointmentDate: "2025/06/09",
      patientDoctorName: "Nikita Shrestha",
      patientDoctorDesignation: "Designation",
      patientStatus: "Active",
    },

    {
      patientId: "P001",
      patientFullName: "Amir Maharjan",
      patientPhoneNumber: "9840476543",
      patientAge: 34,
      patientGender: "Male",
      patientDOB: "1996/03/06",
      patientNextAppointmentDate: "2025/06/09",
      patientDoctorName: "Nikita Shrestha",
      patientDoctorDesignation: "Designation",
      patientStatus: "Recovered",
    },
    {
      patientId: "P001",
      patientFullName: "Urushaa Rajkarnikar",
      patientPhoneNumber: "9808876543",
      patientAge: 34,
      patientGender: "Female",
      patientDOB: "1996/03/06",
      patientNextAppointmentDate: "2025/06/09",
      patientDoctorName: "Nikita Shrestha",
      patientDoctorDesignation: "Designation",
      patientStatus: "Under Treatment",
    },
    {
      patientId: "P001",
      patientFullName: "Amir Maharjan",
      patientPhoneNumber: "9840476543",
      patientAge: 34,
      patientGender: "Male",
      patientDOB: "1996/03/06",
      patientNextAppointmentDate: "2025/06/09",
      patientDoctorName: "Nikita Shrestha",
      patientDoctorDesignation: "Designation",
      patientStatus: "Recovered",
    },
    {
      patientId: "P001",
      patientFullName: "Urushaa Rajkarnikar",
      patientPhoneNumber: "9808876543",
      patientAge: 34,
      patientGender: "Female",
      patientDOB: "1996/03/06",
      patientNextAppointmentDate: "2025/06/09",
      patientDoctorName: "Nikita Shrestha",
      patientDoctorDesignation: "Designation",
      patientStatus: "Under Treatment",
    },
    {
      patientId: "P001",
      patientFullName: "Amir Maharjan",
      patientPhoneNumber: "9840476543",
      patientAge: 34,
      patientGender: "Male",
      patientDOB: "1996/03/06",
      patientNextAppointmentDate: "2025/06/09",
      patientDoctorName: "Nikita Shrestha",
      patientDoctorDesignation: "Designation",
      patientStatus: "Recovered",
    },
    {
      patientId: "P001",
      patientFullName: "Urushaa Rajkarnikar",
      patientPhoneNumber: "9808876543",
      patientAge: 34,
      patientGender: "Female",
      patientDOB: "1996/03/06",
      patientNextAppointmentDate: "2025/06/09",
      patientDoctorName: "Nikita Shrestha",
      patientDoctorDesignation: "Designation",
      patientStatus: "Under Treatment",
    },
    {
      patientId: "P001",
      patientFullName: "Amir Maharjan",
      patientPhoneNumber: "9840476543",
      patientAge: 34,
      patientGender: "Male",
      patientDOB: "1996/03/06",
      patientNextAppointmentDate: "2025/06/09",
      patientDoctorName: "Nikita Shrestha",
      patientDoctorDesignation: "Designation",
      patientStatus: "Recovered",
    },
    {
      patientId: "P001",
      patientFullName: "Urushaa Rajkarnikar",
      patientPhoneNumber: "9808876543",
      patientAge: 34,
      patientGender: "Female",
      patientDOB: "1996/03/06",
      patientNextAppointmentDate: "2025/06/09",
      patientDoctorName: "Nikita Shrestha",
      patientDoctorDesignation: "Designation",
      patientStatus: "Under Treatment",
    },
    {
      patientId: "P001",
      patientFullName: "Amir Maharjan",
      patientPhoneNumber: "9840476543",
      patientAge: 34,
      patientGender: "Male",
      patientDOB: "1996/03/06",
      patientNextAppointmentDate: "2025/06/09",
      patientDoctorName: "Nikita Shrestha",
      patientDoctorDesignation: "Designation",
      patientStatus: "Recovered",
    },
    {
      patientId: "P001",
      patientFullName: "Urushaa Rajkarnikar",
      patientPhoneNumber: "9808876543",
      patientAge: 34,
      patientGender: "Female",
      patientDOB: "1996/03/06",
      patientNextAppointmentDate: "2025/06/09",
      patientDoctorName: "Nikita Shrestha",
      patientDoctorDesignation: "Designation",
      patientStatus: "Under Treatment",
    },
    {
      patientId: "P001",
      patientFullName: "Amir Maharjan",
      patientPhoneNumber: "9840476543",
      patientAge: 34,
      patientGender: "Male",
      patientDOB: "1996/03/06",
      patientNextAppointmentDate: "2025/06/09",
      patientDoctorName: "Nikita Shrestha",
      patientDoctorDesignation: "Designation",
      patientStatus: "Recovered",
    },
    {
      patientId: "P001",
      patientFullName: "Urushaa Rajkarnikar",
      patientPhoneNumber: "9808876543",
      patientAge: 34,
      patientGender: "Female",
      patientDOB: "1996/03/06",
      patientNextAppointmentDate: "2025/06/09",
      patientDoctorName: "Nikita Shrestha",
      patientDoctorDesignation: "Designation",
      patientStatus: "Under Treatment",
    },
  ];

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
          <SearchInput placeholder="Search for anything" />
          <SearchButton>Search</SearchButton>
        </SearchBarContainer>
      </FilterRow>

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
              <TableHeader>Actions</TableHeader>
            </tr>
          </thead>
          <tbody>
            {patientData.map((patient, index) => (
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
                      <PatientPhone>{patient.patientPhoneNumber}</PatientPhone>
                    </PatientDetails>
                  </PatientInfo>
                </TableData>

                <TableData>
                  <AgeContainer>
                    <Age>{patient.patientAge}</Age>
                    <GenderIcon
                      style={{
                        color:
                          patient.patientGender === "Male"
                            ? "#3b82f6"
                            : "#ec4899",
                      }}
                    >
                      {patient.patientGender === "Male" ? "♂" : "♀"}
                    </GenderIcon>
                  </AgeContainer>
                  <DOB>{patient.patientDOB}</DOB>
                </TableData>

                <TableData>
                  {patient.patientNextAppointmentDate && (
                    <span style={{ fontSize: "14px", color: "#333" }}>
                      {patient.patientNextAppointmentDate}
                    </span>
                  )}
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
                  <StatusBadge status={patient.patientStatus}>
                    {patient.patientStatus}
                  </StatusBadge>
                </TableData>
                <TableData
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center", // add this for vertical centering
                    gap: "8px", // optional: spacing between buttons
                    height: "75px",
                  }}
                >
                  <ActionButton
                    color="var(--color-highlight)" // green for view
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRowClick(patient);
                    }}
                  >
                    <BiShow />
                  </ActionButton>

                  <ActionButton
                    color="var(--color-primary)" // blue for edit
                    onClick={(e) => {
                      e.stopPropagation();
                      alert(`Edit ${patient.patientFullName}`);
                    }}
                  >
                    <AiOutlineEdit />
                  </ActionButton>

                  <ActionButton
                    color="#ef4444" // red for delete
                    onClick={(e) => {
                      e.stopPropagation();
                      alert(`Delete ${patient.patientFullName}`);
                    }}
                  >
                    <AiOutlineDelete />
                  </ActionButton>
                </TableData>
              </TableRow>
            ))}
          </tbody>
        </Table>
      </PatientTable>
    </Wrapper>
  );
};

export default ServiceList;
