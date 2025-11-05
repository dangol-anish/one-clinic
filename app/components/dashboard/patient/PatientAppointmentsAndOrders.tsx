"use client";
import React, { useState, useRef, useMemo } from "react";
import styled from "@emotion/styled";
import { motion } from "framer-motion";
import Image from "next/image";
import { CiCalendar, CiClock1 } from "react-icons/ci";
import { AiOutlineSearch } from "react-icons/ai";
import AppointmentNotFound from "@/public/dashboard/admin/appointments/AppointmentNotFound.svg";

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
  display: flex;
  flex-direction: column;
  gap: 1em;
`;

const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const CardTopRow = styled.div`
  display: flex;
  gap: 0.5em;
`;

const CardMiddleRow = styled.div`
  font-size: 16px;
  color: var(--color-highlight);
`;

const CardBottomRow = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.2em;
  background: var(--color-secondary);
  padding: 2px;
  border-radius: 8px;
  color: var(--color-primary);
`;

const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

const NameText = styled.div`
  font-size: 16px;
  font-weight: 500;
`;

const BottomContainer = styled.div`
  display: flex;
  font-size: 14px;
  justify-content: space-between;
`;

const SpecialityText = styled.div`
    font-size: 14px;
    color: var(--text-secondary);
`;

const StatusText = styled.div<{ status: string }>`
  color: ${(props) => (props.status === "Confirmed" ? "#22c55e" : "#ef4444")};
  background: ${(props) => (props.status === "Confirmed" ? "#e9fff1" : "#fee2e2")};
  padding: 4px 16px;
  border-radius: 12px;
`;

const TextBottom = styled.div``;

const FilterRow = styled.div`
  display: flex;
  justify-content: space-between;
`;

const OrderRow = styled.div`
  background: #97b659;
  padding: 1em;
  border-radius: 8px;
  padding: 16px;
  position: relative;
`;

const HeadingText = styled.div`
  font-size: 20px;
`;

const AppointmentNumber = styled.div`
  font-size: 14px;
  color: white;
  background: var(--color-primary);
  padding: 2px 8px;
  border-radius: 100%;
`;

const LinkButton = styled.div`
  color: #7e7e7e;
  font-size: 14px;
  font-weight: 400;
  cursor: pointer;
`;

const Separator = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5em;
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

// Carousel Styles
const CarouselContainer = styled.div`
  position: relative;
  overflow-x: auto; /* Enable horizontal scrolling */
  width: 100%;

  /* Hide scrollbar for Chrome, Safari and Opera */
  &::-webkit-scrollbar {
    display: none;
  }

  /* Hide scrollbar for IE, Edge and Firefox */
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
`;

const CarouselTrack = styled(motion.div)`
  display: flex;
  gap: 16px;
`;

const Order = styled(motion.div)`
  min-height: 186.5px;
  max-height: 186.5px;
  min-width: 270px;
  width: 270px;
  background: white;
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex-shrink: 0;
`;

const filters: string[] = ["All", "Today", "Tomorrow", "In 7 Days"];

const PatientAppointmentsAndOrders: React.FC = () => {
  const appointments = [
    {
      id: "1",
      doctor: "Dr. John Doe",
      speciality: "Cardiologist",
      service: "Heart Checkup",
      date: "2025-11-10",
      time: "10:00 AM",
      status: "Confirmed",
      doctorImage: "/dashboard/admin/photo/Photo.svg"
    },
    {
      id: "2",
      doctor: "Dr. Jane Smith",
      speciality: "Dermatologist",
      service: "Skin Consultation",
      date: "2025-11-12",
      time: "11:30 AM",
      status: "Pending",
      doctorImage: "/dashboard/admin/photo/Photo.svg"
    },
    {
      id: "3",
      doctor: "Dr. Alex Johnson",
      speciality: "Pediatrician",
      service: "Child Vaccination",
      date: "2025-11-15",
      time: "01:00 PM",
      status: "Confirmed",
      doctorImage: "/dashboard/admin/photo/Photo.svg"
    },
  ];

  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [searchTerm, setSearchTerm] = useState<string>("");

  const filteredAppointments = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const sevenDaysLater = new Date(today);
    sevenDaysLater.setDate(today.getDate() + 7);

    let dateFiltered = appointments.filter((appointment) => {
        const appointmentDate = new Date(appointment.date);
        appointmentDate.setHours(0, 0, 0, 0);

        switch (activeFilter) {
            case "All":
                return true;
            case "Today":
                return appointmentDate.getTime() === today.getTime();
            case "Tomorrow":
                return appointmentDate.getTime() === tomorrow.getTime();
            case "In 7 Days":
                return appointmentDate >= today && appointmentDate <= sevenDaysLater;
            default:
                return true;
        }
    });

    if (searchTerm) {
        return dateFiltered.filter(appointment => 
            appointment.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
            appointment.service.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    return dateFiltered;
}, [appointments, activeFilter, searchTerm]);


  return (
    <Wrapper>
      <TopRow>
        <Separator>
          <HeadingText>Your Appointments & Orders</HeadingText>
          <AppointmentNumber>
            {filteredAppointments.length}
          </AppointmentNumber>
        </Separator>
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

      <OrderRow>
        <CarouselContainer>
          <CarouselTrack
             drag="x"
             dragConstraints={{ left: -500, right: 0 }} // Adjust as needed
          >
            {filteredAppointments.length === 0 ? (
                <Image
                  src={AppointmentNotFound}
                  alt="No Appointments Found"
                  style={{ width: "20%", height: "auto", margin: "auto" }}
                />
              ) : (
              filteredAppointments.map((appointment, index) => (
                <Order key={index}>
                  <CardTopRow>
                    <Image
                      src={appointment.doctorImage}
                      height={40}
                      width={40}
                      alt={appointment.doctor}
                    />
                    <TextContainer>
                      <NameText>{appointment.doctor}</NameText>
                      <BottomContainer>
                        <SpecialityText>{appointment.speciality}</SpecialityText>
                        <StatusText
                          status={appointment.status}
                        >
                          {appointment.status}
                        </StatusText>
                      </BottomContainer>
                    </TextContainer>
                  </CardTopRow>
                  <CardMiddleRow>{appointment.service}</CardMiddleRow>
                  <CardBottomRow>
                    <CiCalendar />
                    <TextBottom>
                      {appointment.date}
                    </TextBottom>
                    <CiClock1 />
                    <TextBottom>
                      {appointment.time}
                    </TextBottom>
                  </CardBottomRow>
                </Order>
              )))} 
          </CarouselTrack>
        </CarouselContainer>
      </OrderRow>
    </Wrapper>
  );
};

export default PatientAppointmentsAndOrders;