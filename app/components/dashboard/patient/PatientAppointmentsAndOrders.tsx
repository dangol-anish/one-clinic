"use client";
import React, { useState, useMemo } from "react";
import styled from "@emotion/styled";
import { motion } from "framer-motion";
import Image from "next/image";
import { CiCalendar, CiClock1 } from "react-icons/ci";
import { AiOutlineSearch } from "react-icons/ai";
import AppointmentNotFound from "@/public/dashboard/admin/appointments/AppointmentNotFound.svg";
import { getAvatarSrc } from "@/app/utils/imageUtils";
import { FaHourglass } from "react-icons/fa";

//<--------------------------------STYLED COMPONENTS-------------------------------->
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

  &::-webkit-scrollbar {
    display: none;
  }

  -ms-overflow-style: none;
  scrollbar-width: none;
`;

const CarouselTrack = styled(motion.div)`
  display: flex;
  gap: 16px;
`;

//<--------------------------------NEW STYLED COMPONENTS-------------------------------->

const CardWrapper = styled(motion.div)`
  min-width: 280px;
  width: 280px;
  background: white;
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex-shrink: 0;
`;

const CardTop = styled.div`
    display: flex;
    gap: 12px;
    align-items: flex-start;
`;

const ImageContainer = styled.div`
  width: 60px;
  height: 60px;
  min-width: 60px;
  border-radius: 50%;
  overflow: hidden;
  position: relative;
`;

const ServiceImage = styled(Image)`
  object-fit: cover;
`;

const ServiceInfo = styled.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`;

const ServiceName = styled.div`
    font-size: 18px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 8px;
`;

const Duration = styled.span`
    font-size: 14px;
    color: #e57373;
    display: flex;
    align-items: center;
    gap: 4px;
`;

const PaymentStatus = styled.div<{ status: string }>`
  font-size: 12px;
  font-weight: 500;
  padding: 4px 12px;
  border-radius: 20px;
  width: fit-content;
  color: ${(props) => (props.status === "PAID" ? "#2e7d32" : "#c62828")};
  background-color: ${(props) => (props.status === "PAID" ? "#e8f5e9" : "#ffebee")};
`;

const DoctorName = styled.div`
    font-size: 14px;
    color: #e57373;
`;

const DateTimeWrapper = styled.div`
    background-color: #fff3e0;
    border-radius: 8px;
    padding: 8px 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 14px;
    color: var(--color-primary);
`;

const DateTimeItem = styled.div`
    display: flex;
    align-items: center;
    gap: 6px;
`;


//<--------------------------------COMPONENT-------------------------------->

const filters: string[] = ["All", "Today", "Tomorrow", "In 7 Days"];

interface Appointment {
  id: string;
  doctor: string;
  service: string;
  date: string;
  originalDate: string;
  time: string;
  doctorImage: string;
  duration: string;
  paymentStatus: string;
}

interface PatientAppointmentsAndOrdersProps {
  appointments: Appointment[];
}

const PatientAppointmentsAndOrders: React.FC<
  PatientAppointmentsAndOrdersProps
> = ({ appointments }) => {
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
      const appointmentDate = new Date(appointment.originalDate);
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
      return dateFiltered.filter(
        (appointment) =>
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
          <AppointmentNumber>{filteredAppointments.length}</AppointmentNumber>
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
            dragConstraints={{ left: -500, right: 0 }}
          >
            {filteredAppointments.length === 0 ? (
              <Image
                src={AppointmentNotFound}
                alt="No Appointments Found"
                style={{ width: "20%", height: "auto", margin: "auto" }}
              />
            ) : (
              filteredAppointments.map((appointment, index) => (
                <CardWrapper key={index}>
                    <CardTop>
                        <ImageContainer>
                            <ServiceImage
                                src={getAvatarSrc(appointment.doctorImage)}
                                alt={appointment.service}
                                layout="fill"
                            />
                        </ImageContainer>
                        <ServiceInfo>
                            <ServiceName>
                                {appointment.service}
                                <Duration>
                                    <FaHourglass size={12} />
                                    {appointment.duration}
                                </Duration>
                            </ServiceName>
                            <PaymentStatus status={appointment.paymentStatus}>
                                {appointment.paymentStatus}
                            </PaymentStatus>
                        </ServiceInfo>
                    </CardTop>
                    <DoctorName>To: {appointment.doctor}</DoctorName>
                    <DateTimeWrapper>
                        <DateTimeItem>
                            <CiCalendar />
                            <span>{appointment.date}</span>
                        </DateTimeItem>
                        <DateTimeItem>
                            <CiClock1 />
                            <span>{appointment.time}</span>
                        </DateTimeItem>
                    </DateTimeWrapper>
                </CardWrapper>
              ))
            )}
          </CarouselTrack>
        </CarouselContainer>
      </OrderRow>
    </Wrapper>
  );
};

export default PatientAppointmentsAndOrders;