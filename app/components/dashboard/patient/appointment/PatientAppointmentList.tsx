import React, { useMemo, useState } from "react";
import styled from "@emotion/styled";
import { AiOutlineSearch } from "react-icons/ai";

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

const SearchBarContainer = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  width: 100%;
  max-width: 400px;
`;

const SearchIconWrapper = styled.div`
  display: flex;
  align-items: center;
  padding: 0 8px;
  color: #7e7e7e;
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

const StatusBadge = styled.span<{ $status?: string }>`
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 600;
  border: 1px solid;
  ${({ $status }) => {
    const s = ($status || "").toUpperCase();
    if (s === "SCHEDULED") {
      return `
        color: #1d4ed8;
        background: #eff6ff;
        border-color: #bfdbfe;
      `;
    }
    if (s === "COMPLETED") {
      return `
        color: #166534;
        background: #ecfdf5;
        border-color: #bbf7d0;
      `;
    }
    if (s === "CANCELLED") {
      return `
        color: #b91c1c;
        background: #fef2f2;
        border-color: #fecaca;
      `;
    }
    if (s === "NO_SHOW" || s === "NO SHOW") {
      return `
        color: #92400e;
        background: #fffbeb;
        border-color: #fde68a;
      `;
    }
    return `
      color: #374151;
      background: #f3f4f6;
      border-color: #e5e7eb;
    `;
  }}
`;

type AppointmentRow = {
  id: string | number;
  doctorName: string | null;
  doctorDesignation?: string | null;
  appointmentType?: string | null;
  appointmentDate?: string | null;
  status?: string | null;
};

interface Props {
  appointments: AppointmentRow[];
  status?: "idle" | "loading" | "succeeded" | "failed";
  error?: string | null;
}

const PatientAppointmentList: React.FC<Props> = ({
  appointments,
  status,
  error,
}) => {
  React.useEffect(() => {
    console.log("PatientAppointmentList props:", {
      appointments,
      status,
      error,
    });
  }, [appointments, status, error]);

  const filters = ["All", "SCHEDULED", "COMPLETED", "CANCELLED", "NO_SHOW"];
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filtered = useMemo(() => {
    const base = Array.isArray(appointments) ? appointments : [];
    const byStatus =
      activeFilter === "All"
        ? base
        : base.filter((a) => a.status === activeFilter);
    const bySearch = byStatus.filter(
      (a) =>
        String(a.id).toLowerCase().includes(searchQuery.toLowerCase()) ||
        (a.doctorName || "")
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        (a.appointmentType || "")
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
    );
    console.log("PatientAppointmentList filtered results:", bySearch);
    return bySearch;
  }, [appointments, activeFilter, searchQuery]);

  const formatStatusForDisplay = (status: string) => {
    if (status === "All") return "All";
    return status
      .replace(/_/g, " ")
      .toLowerCase()
      .split(" ")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
  };

  return (
    <Wrapper>
      <TopRow>
        <HeadingText>Appointment List</HeadingText>
        <LinkButton>View All</LinkButton>
      </TopRow>

      <FilterRow>
        <FiltersContainer>
          {filters.map((f) => (
            <Filter
              key={f}
              active={activeFilter === f}
              onClick={() => setActiveFilter(f)}
            >
              {formatStatusForDisplay(f)}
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
                  colSpan={5}
                  style={{ textAlign: "center", padding: "20px" }}
                >
                  Loading appointments...
                </TableData>
              </TableRow>
            ) : status === "failed" ? (
              <TableRow>
                <TableData
                  colSpan={5}
                  style={{ textAlign: "center", padding: "20px" }}
                >
                  Error loading appointments: {error}
                </TableData>
              </TableRow>
            ) : filtered.length > 0 ? (
              filtered.map((a, i) => (
                <TableRow key={String(a.id) + i}>
                  <TableData>
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: 500,
                        color: "#333",
                      }}
                    >
                      {a.id}
                    </span>
                  </TableData>
                  <TableData>
                    <span style={{ fontSize: "14px", color: "#333" }}>
                      {a.doctorName || "N/A"}
                    </span>
                  </TableData>
                  <TableData>
                    <span style={{ fontSize: "14px", color: "#333" }}>
                      {a.appointmentType || "N/A"}
                    </span>
                  </TableData>
                  <TableData>
                    <span style={{ fontSize: "14px", color: "#333" }}>
                      {a.appointmentDate || "N/A"}
                    </span>
                  </TableData>
                  <TableData>
                    <StatusBadge $status={a.status || undefined}>
                      {formatStatusForDisplay(a.status || "N/A")}
                    </StatusBadge>
                  </TableData>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableData
                  colSpan={5}
                  style={{ textAlign: "center", padding: "20px" }}
                >
                  No appointments found.
                </TableData>
              </TableRow>
            )}
          </tbody>
        </Table>
      </PatientTable>
    </Wrapper>
  );
};

export default PatientAppointmentList;
