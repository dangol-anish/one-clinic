"use client";
import React, { useState, useMemo } from "react";
import styled from "@emotion/styled";
import { AiOutlineSearch } from "react-icons/ai";
import Image from "next/image";
import EmptyList from "@/public/dashboard/patient/EmptyList.svg";

interface Appointment {
  id: string;
  doctor: string;
  service: string;
  date: string;
  time: string;
  status: string;
}

interface PatientAppointmentsListProps {
  appointments: Appointment[];
  appointmentStatus: "idle" | "loading" | "succeeded" | "failed";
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

const AppointmentTable = styled.div`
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
      case "confirmed":
        return "#e8f5e8";
      case "pending":
        return "#f3e8ff";
      case "cancelled":
        return "#ffeaea";
      default:
        return "#f0f0f0";
    }
  }};
  color: ${(props) => {
    const status = props.status.toLowerCase();
    switch (status) {
      case "confirmed":
        return "#2d5a2d";
      case "pending":
        return "#7b1fa2";
      case "cancelled":
        return "#d32f2f";
      default:
        return "#666";
    }
  }};
`;

const EmptyListContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  width: 100%;
`;

const PatientAppointmentsList = ({ appointments, appointmentStatus }: PatientAppointmentsListProps) => {
  const filters: string[] = ["All", "Confirmed", "Pending", "Cancelled"];
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [searchTerm, setSearchTerm] = useState<string>("");

  const filteredAppointments = useMemo(() => {
    let filtered = appointments;

    if (activeFilter !== "All") {
      filtered = filtered.filter(
        (appointment) =>
          appointment.status.toLowerCase() === activeFilter.toLowerCase()
      );
    }

    if (searchTerm.trim()) {
      filtered = filtered.filter(
        (appointment) =>
          appointment.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
          appointment.service.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  }, [appointments, activeFilter, searchTerm]);

  return (
    <Wrapper>
      <TopRow>
        <HeadingText>Your Appointment History</HeadingText>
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
            placeholder="Search for doctors or services"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <SearchButton>Search</SearchButton>
        </SearchBarContainer>
      </FilterRow>

      {filteredAppointments.length === 0 && appointmentStatus === "succeeded" ? (
        <EmptyListContainer>
          <Image src={EmptyList} alt="Empty List" width={200} height={200} />
        </EmptyListContainer>
      ) : (
        <AppointmentTable>
          <Table>
            <thead>
              <tr>
                <TableHeader>Appointment ID</TableHeader>
                <TableHeader>Doctor</TableHeader>
                <TableHeader>Service</TableHeader>
                <TableHeader>Date</TableHeader>
                <TableHeader>Time</TableHeader>
                <TableHeader>Status</TableHeader>
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.map((appointment, index) => (
                <TableRow key={index}>
                  <TableData>{appointment.id}</TableData>
                  <TableData>{appointment.doctor}</TableData>
                  <TableData>{appointment.service}</TableData>
                  <TableData>{appointment.date}</TableData>
                  <TableData>{appointment.time}</TableData>
                  <TableData>
                    <StatusBadge status={appointment.status.toLowerCase()}>
                      {appointment.status}
                    </StatusBadge>
                  </TableData>
                </TableRow>
              ))}
            </tbody>
          </Table>
        </AppointmentTable>
      )}
    </Wrapper>
  );
};

export default PatientAppointmentsList;
