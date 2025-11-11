"use client";
import React, { useMemo, useState } from "react";
import styled from "@emotion/styled";
import { AiOutlineSearch } from "react-icons/ai";
import Image from "next/image";
import EmptyList from "@/public/dashboard/patient/EmptyList.svg";
import { getAvatarSrc } from "@/app/utils/imageUtils";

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

const ServiceImageContainer = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const getStatusStyles = (status: string) => {
  switch (status.toUpperCase()) {
    case "SCHEDULED":
      return { color: "#1976d2", background: "#e8f2ff" };
    case "CONFIRMED":
      return { color: "#2d5a2d", background: "#e8f5e8" };
    case "COMPLETED":
      return { color: "#2d5a2d", background: "#e8f5e8" };
    case "CANCELLED":
      return { color: "#d32f2f", background: "#ffeaea" };
    case "RESCHEDULED":
      return { color: "#e65100", background: "#fff3e0" };
    case "IN_PROGRESS":
      return { color: "#e65100", background: "#fff3e0" };
    case "PAYMENT_PENDING":
      return { color: "#d32f2f", background: "#ffeaea" };
    case "NO_SHOW":
      return { color: "#7b1fa2", background: "#f3e8ff" };
    case "FOLLOW_UP_REQUIRED":
      return { color: "#1976d2", background: "#e8f2ff" };
    case "TEST_IN_PROGRESS":
      return { color: "#7b1fa2", background: "#f3e8ff" };
    default:
      return { color: "#666", background: "#f0f0f0" };
  }
};

interface StatusBadgeProps {
  status: string;
}

const StatusBadge = styled.span<StatusBadgeProps>`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
  border: 1px solid;
  background-color: ${({ status }) => getStatusStyles(status).background};
  color: ${({ status }) => getStatusStyles(status).color};
  border-color: ${({ status }) => getStatusStyles(status).color};
  text-align: center;
  display: inline-block;
  text-transform: capitalize;
`;

type ServiceRequestRow = {
  serviceId: string | number;
  date: string | null;
  serviceName: string | null;
  serviceType: string | null;
  doctorAssigned: string | null;
  price: number | null;
  status: string | null;
  remarks: string | null;
  image: string | null;
};

interface Props {
  serviceRequests: ServiceRequestRow[];
  status?: "idle" | "loading" | "succeeded" | "failed";
  error?: string | null;
}

const PatientServiceRequestList: React.FC<Props> = ({ serviceRequests, status, error }) => {
  const filters = ["All", "PROCEDURE", "PRODUCT", "LAB_TEST"];
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filtered = useMemo(() => {
    const base = Array.isArray(serviceRequests) ? serviceRequests : [];
    const byStatus =
      activeFilter === "All" ? base : base.filter((a) => a.serviceType === activeFilter);
    const bySearch = byStatus.filter(
      (a) =>
        String(a.serviceId).toLowerCase().includes(searchQuery.toLowerCase()) ||
        (a.serviceName || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        (a.doctorAssigned || "").toLowerCase().includes(searchQuery.toLowerCase())
    );
    return bySearch;
  }, [serviceRequests, activeFilter, searchQuery]);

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
        <HeadingText>Service History</HeadingText>
        <LinkButton>View All</LinkButton>
      </TopRow>

      <FilterRow>
        <FiltersContainer>
          {filters.map((f) => (
            <Filter key={f} active={activeFilter === f} onClick={() => setActiveFilter(f)}>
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
              <TableHeader>Service ID</TableHeader>
              <TableHeader>Order Date</TableHeader>
              <TableHeader>Service Name</TableHeader>
              <TableHeader>Service Type</TableHeader>
              <TableHeader>Doctor</TableHeader>
              <TableHeader>Price</TableHeader>
              <TableHeader>Status</TableHeader>
              <TableHeader>Remarks</TableHeader>
            </tr>
          </thead>
          <tbody>
            {status === "loading" ? (
              <TableRow>
                <TableData colSpan={8} style={{ textAlign: "center", padding: "20px" }}>
                  Loading service requests...
                </TableData>
              </TableRow>
            ) : status === "failed" ? (
              <TableRow>
                <TableData colSpan={8} style={{ textAlign: "center", padding: "20px" }}>
                  Error loading service requests: {error}
                </TableData>
              </TableRow>
            ) : filtered.length > 0 ? (
              filtered.map((a, i) => (
                <TableRow key={String(a.serviceId) + i}>
                  <TableData>
                    <span style={{ fontSize: "14px", fontWeight: 500, color: "#333" }}>
                      {a.serviceId}
                    </span>
                  </TableData>
                  <TableData>
                    <span style={{ fontSize: "14px", color: "#333" }}>
                      {a.date || "N/A"}
                    </span>
                  </TableData>
                  <TableData>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      {a.image && (
                        <ServiceImageContainer>
                          <Image
                            src={getAvatarSrc(a.image)}
                            alt={a.serviceName || "Service Image"}
                            width={24}
                            height={24}
                            style={{ objectFit: "cover", width: "100%", height: "100%" }}
                          />
                        </ServiceImageContainer>
                      )}
                      <span style={{ fontSize: "14px", color: "#333" }}>
                        {a.serviceName || "N/A"}
                      </span>
                    </div>
                  </TableData>
                  <TableData>
                    <span style={{ fontSize: "14px", color: "#333" }}>
                      {a.serviceType ? formatStatusForDisplay(a.serviceType) : "N/A"}
                    </span>
                  </TableData>
                  <TableData>
                    <span style={{ fontSize: "14px", color: "#333" }}>
                      {a.doctorAssigned || "N/A"}
                    </span>
                  </TableData>
                  <TableData>
                    <span style={{ fontSize: "14px", color: "#333" }}>
                      {a.price != null ? `Rs. ${a.price}` : "N/A"}
                    </span>
                  </TableData>
                  <TableData>
                    {a.status ? (
                      <StatusBadge status={a.status}>
                        {a.status.replace(/_/g, " ").toLowerCase()}
                      </StatusBadge>
                    ) : (
                      "N/A"
                    )}
                  </TableData>
                  <TableData>
                    <span style={{ fontSize: "14px", color: "#333" }}>
                      {a.remarks || "N/A"}
                    </span>
                  </TableData>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableData colSpan={8} style={{ textAlign: "center", padding: "20px" }}>
                  No service requests found.
                </TableData>
              </TableRow>
            )}
          </tbody>
        </Table>
      </PatientTable>
    </Wrapper>
  );
};

export default PatientServiceRequestList;
