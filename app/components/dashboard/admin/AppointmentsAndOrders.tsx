import React, { useState, useRef, useEffect } from "react"; // Added useEffect
import styled from "@emotion/styled";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import PhotoIcon from "@/public/dashboard/admin/photo/Photo.svg";
import Image from "next/image";
import { CiCalendar } from "react-icons/ci";
import { CiClock1 } from "react-icons/ci";
import { useSelector } from "react-redux"; // New import
import { RootState } from "@/app/store/store"; // New import
import { useAppDispatch } from "@/app/hooks/useAppDispatch"; // New import
import {
  AppointmentDetail,
  fetchAppointmentsDetails, // New import
  selectAppointmentsDetails, // New import
  selectDashboardStatus, // New import
} from "@/app/store/slices/dashboardSlice";

import { BsGenderMale, BsGenderFemale } from "react-icons/bs";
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

const BottomContainerLeft = styled.div`
  display: flex;
  gap: 0.5em;
  align-items: center;
`;

const AgeText = styled.div``;
const GenderContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 2px;
`;

const GenderText = styled.div``;
const BloodType = styled.div``;

const PaymentText = styled.div<{ isPaid: boolean }>`
  color: ${(props) => (props.isPaid ? "#22c55e" : "#ef4444")};
  background: ${(props) => (props.isPaid ? "#e9fff1" : "#fee2e2")};
  padding: 4px 16px;
  border-radius: 12px;
`;

const TextBottom = styled.div``;

const FilterRow = styled.div`
  display: flex;
  justify-content: space-between;
`;
const BadgeRow = styled.div``;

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

const BadgesContainer = styled.div`
  display: flex;
  gap: 0.5em;
`;

const Badge = styled.div<FilterProps>`
  border: ${(props) =>
    props.active
      ? "1px solid var(--primary-color);"
      : "1px solid var(--stroke);"};
  background: ${(props) =>
    props.active ? "var(--color-primary)" : "var(--foundation)"};
  color: ${(props) => (props.active ? "white" : "var(--primary-color)")};
  padding: 4px 12px;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 500;
  font-size: 14px;
  transition: 0.2s all ease-in-out;
`;

const SearchBar = styled.div``;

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

const NavigationButton = styled(motion.button)`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.9);
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 2;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);

  &:hover {
    background: white;
  }
`;

const PrevButton = styled(NavigationButton)`
  left: 10px;
`;

const NextButton = styled(NavigationButton)`
  right: 10px;
`;

const DotsContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 16px;
`;

const Dot = styled.div<{ active: boolean }>`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${(props) => (props.active ? "var(--color-primary)" : "#ccc")};
  cursor: pointer;
  transition: background 0.2s ease;
`;

const filters: string[] = ["All", "Today", "Tomorrow", "In 7 Days"];
const badges: string[] = ["Procedure", "Product", "Lab Test"];

const AppointmentsAndOrders: React.FC = () => {
  const dispatch = useAppDispatch(); // New
  const clinicId = useSelector(
    (state: RootState) => state.clinic.clinic?.data?.id || null
  ); // New
  const appointmentsDetails = useSelector(selectAppointmentsDetails); // New
  const dashboardStatus = useSelector(selectDashboardStatus); // New

  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [activeBadge, setActiveBadge] = useState<string>("Procedure");
  const [searchTerm, setSearchTerm] = useState<string>(""); // New state
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [dateFilteredAppointments, setDateFilteredAppointments] = useState<
    AppointmentDetail[]
  >([]);
  const [serviceFilteredAppointments, setServiceFilteredAppointments] =
    useState<AppointmentDetail[]>([]);
  const [searchFilteredAppointments, setSearchFilteredAppointments] = useState<
    AppointmentDetail[]
  >([]); // New state
  const constraintsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (clinicId) {
      dispatch(fetchAppointmentsDetails(String(clinicId)));
    }
  }, [dispatch, clinicId]);

  // Removed static patientDetail array

  const cardWidth = 270;
  const cardGap = 16;
  const totalCardWidth = cardWidth + cardGap;

  // Calculate how many cards are visible at once
  const getVisibleCards = () => {
    if (constraintsRef.current) {
      const containerWidth = constraintsRef.current.offsetWidth;
      return Math.floor(containerWidth / totalCardWidth);
    }
    return 1;
  };

  const visibleCards = getVisibleCards();
  const maxIndex = Math.max(
    0,
    (searchFilteredAppointments?.length || 0) - visibleCards
  );

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleDragEnd = (event: any, info: PanInfo) => {
    const threshold = 50;
    if (info.offset.x > threshold) {
      prevSlide();
    } else if (info.offset.x < -threshold) {
      nextSlide();
    }
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(Math.min(index, maxIndex));
  };

  useEffect(() => {
    if (dashboardStatus === "succeeded" && appointmentsDetails) {
      console.log("Appointments Details:", appointmentsDetails); // Log new data
    }
  }, [dashboardStatus, appointmentsDetails]);

  useEffect(() => {
    if (!appointmentsDetails) {
      setDateFilteredAppointments([]);
      return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0); // Normalize to start of day

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const sevenDaysLater = new Date(today);
    sevenDaysLater.setDate(today.getDate() + 7);

    const filtered = appointmentsDetails.filter((appointment) => {
      const appointmentDate = new Date(appointment.appointmentDate);
      appointmentDate.setHours(0, 0, 0, 0); // Normalize to start of day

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
    setDateFilteredAppointments(filtered);
  }, [appointmentsDetails, activeFilter]);

  useEffect(() => {
    if (!dateFilteredAppointments) {
      setServiceFilteredAppointments([]);
      return;
    }

    const filtered = dateFilteredAppointments.filter((appointment) => {
      if (activeBadge === "All") {
        return true;
      }
      // Assuming appointment.serviceType matches the badge names (e.g., "Procedure", "Product", "Lab Test")
      return (
        appointment.serviceType === activeBadge.toUpperCase().replace(" ", "_")
      ); // Convert badge to match serviceType enum format
    });
    setServiceFilteredAppointments(filtered);
  }, [dateFilteredAppointments, activeBadge]);

  useEffect(() => {
    if (!serviceFilteredAppointments) {
      setSearchFilteredAppointments([]);
      return;
    }

    const filtered = serviceFilteredAppointments.filter((appointment) => {
      const lowerCaseSearchTerm = searchTerm.toLowerCase();
      return (
        appointment.patient.name.toLowerCase().includes(lowerCaseSearchTerm) ||
        appointment.serviceType.toLowerCase().includes(lowerCaseSearchTerm)
      );
    });
    setSearchFilteredAppointments(filtered);
  }, [serviceFilteredAppointments, searchTerm]);

  return (
    <Wrapper>
      <TopRow>
        <Separator>
          <HeadingText>Appointment & Order</HeadingText>
          <AppointmentNumber>
            {serviceFilteredAppointments?.length || 0}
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
            placeholder="Search for anything"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <SearchButton>Search</SearchButton>
        </SearchBarContainer>
      </FilterRow>

      <BadgeRow>
        <BadgesContainer>
          {badges.map((badge) => (
            <Badge
              key={badge}
              active={activeBadge === badge}
              onClick={() => setActiveBadge(badge)}
            >
              {badge}
            </Badge>
          ))}
        </BadgesContainer>
      </BadgeRow>

      <OrderRow>
        <CarouselContainer ref={constraintsRef}>
          <CarouselTrack
            drag="x"
            dragConstraints={{
              left: -(maxIndex * totalCardWidth),
              right: 0,
            }}
            dragElastic={0.1}
            onDragEnd={handleDragEnd}
            animate={{
              x: -currentIndex * totalCardWidth,
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
            }}
          >
            {dashboardStatus === "loading" && <p>Loading appointments...</p>}
            {dashboardStatus === "succeeded" &&
              searchFilteredAppointments.length === 0 && (
                <Image
                  src={AppointmentNotFound}
                  alt="No Appointments Found"
                  style={{ width: "20%", height: "auto", margin: "auto" }}
                />
              )}
            {dashboardStatus === "succeeded" &&
              searchFilteredAppointments.length > 0 &&
              searchFilteredAppointments.map((appointment, index) => (
                <Order key={index}>
                  <CardTopRow>
                    <Image
                      src={PhotoIcon} // Using PhotoIcon as placeholder
                      height={40}
                      width={40}
                      alt="Patient"
                    />
                    <TextContainer>
                      <NameText>{appointment.patient.name}</NameText>
                      <BottomContainer>
                        <BottomContainerLeft>
                          <AgeText>{appointment.patient.age}</AgeText>
                          <GenderContainer>
                            {appointment.patient.gender === "male" ? (
                              <BsGenderMale size={14} color="#3b82f6" />
                            ) : (
                              <BsGenderFemale size={14} color="#ec4899" />
                            )}
                          </GenderContainer>
                          <BloodType>
                            {appointment.patient.bloodGroup}
                          </BloodType>
                        </BottomContainerLeft>
                        <PaymentText
                          isPaid={appointment.paymentStatus === "PAID"}
                        >
                          {appointment.paymentStatus}
                        </PaymentText>
                      </BottomContainer>
                    </TextContainer>
                  </CardTopRow>
                  <CardMiddleRow>{appointment.serviceType}</CardMiddleRow>
                  <CardBottomRow>
                    <CiCalendar />
                    <TextBottom>
                      {appointment.appointmentDate
                        ? appointment.appointmentDate
                        : "Not Specified"}
                    </TextBottom>
                    <CiClock1 />
                    <TextBottom>
                      {" "}
                      {appointment.appointmentTime
                        ? appointment.appointmentTime
                        : "Not Specified"}
                    </TextBottom>
                  </CardBottomRow>
                </Order>
              ))}
          </CarouselTrack>
        </CarouselContainer>
      </OrderRow>
    </Wrapper>
  );
};

export default AppointmentsAndOrders;
