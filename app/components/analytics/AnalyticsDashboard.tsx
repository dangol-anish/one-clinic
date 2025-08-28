import React, { useState } from "react";
import styled from "@emotion/styled";
import { AiOutlinePlus, AiOutlineSearch } from "react-icons/ai";
import DoctorOne from "@/public/dashboard/admin/doctor-list/DoctorOne.svg";
import DoctorTwo from "@/public/dashboard/admin/doctor-list/DoctorTwo.svg";
import DoctorThree from "@/public/dashboard/admin/doctor-list/DoctorThree.svg";
import DoctorFour from "@/public/dashboard/admin/doctor-list/DoctorFour.svg";
import DoctorBanner from "@/public/dashboard/admin/doctor-banner/DoctorBanner.svg";
import Image, { StaticImageData } from "next/image";

import ServiceOne from "@/public/dashboard/admin/service/ServiceOne.svg";
import ServiceTwo from "@/public/dashboard/admin/service/ServiceTwo.svg";
import ServiceThree from "@/public/dashboard/admin/service/ServiceThree.svg";
import ServiceFour from "@/public/dashboard/admin/service/ServiceFour.svg";
import ServiceFive from "@/public/dashboard/admin/service/ServiceFive.svg";
import ServiceSix from "@/public/dashboard/admin/service/ServiceSix.svg";
import CustomerPhoto from "@/public/dashboard/admin/bill/CustomerPhoto.svg";
import IncreaseIcon from "@/public/dashboard/admin/bill/Increase.svg";
import AppointmentsChart from "./Chart";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1em;
  margin-bottom: 1em;
`;

const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const BottomRow = styled.div`
  display: flex;
  gap: 1em;
`;

const GreetingText = styled.div``;
const ButtonContainer = styled.div`
  display: flex;
  gap: 0.5em;
`;
const SmallHeading = styled.div`
  color: var(--Primary-Text, #342945);

  /* Button */
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 22.4px */
`;

const GreetingTextHeading = styled.div`
  font-size: 32px;
  font-weight: 700;
  color: var(--text-primary);
`;

const GreetingTextDescription = styled.div`
  font-size: 16px;
  font-weight: 400;
  color: var(--text-secondary);
`;

const AddAppointmentButton = styled.div`
  border: 1px solid var(--color-primary);
  padding: 10px 16px;
  border-radius: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5em;
  color: var(--color-primary);
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background-color: var(--color-primary);
    color: white; /* text and icon color */
    border-color: var(--color-primary);
  }

  svg {
    transition: color 0.3s;
    color: inherit; /* inherit from text color */
  }
`;

const LeftSection = styled.div`
  width: 65%;
  display: flex;
  flex-direction: column;
  gap: 1em;
`;

const BannerSection = styled.div`
  border: 1px solid var(--stroke);
  height: 200px;
  border-radius: 24px;
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  height: 500px;
`;
const RightSection = styled.div`
  width: 35%;
  padding: 16px;
  border: 1px solid var(--stroke);
  border-radius: 18px;
  display: flex;
  flex-direction: column;
  gap: 1em;
`;
const ScheduleSection = styled.div`
  display: flex;
  flex-direction: column;

  gap: 0.5em;
`;

const BoxSection = styled.div`
  display: grid;
  grid-template-rows: repeat(1, 1fr); // 2 rows
  grid-auto-flow: column; // fill columns automatically
  gap: 1em;
  height: 150px; // fixed height
`;

const Box = styled.div`
  border: 1px solid var(--stroke);
  border-radius: 12px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const IconWrapper = styled.div`
  border: 1px solid black;
  border-radius: 8px;
  padding: 2px;
`;

const BoxWrapper = styled.div`
  display: flex;

  flex-direction: column;
  gap: 0.2em;
`;
const BoxRowOne = styled.div`
  display: flex;
  justify-content: space-between;
`;
const BoxRowTwo = styled.div`
  font-weight: 600;
`;
const BoxRowThree = styled.div`
  display: flex;
  justify-content: end;
`;

const SeeMoreText = styled.div`
  border: 1px solid var(--color-primary);
  color: var(--color-primary);
  padding: 4px;
  border-radius: 12px;

  &:hover {
    border: 1px solid var(--color-primary);
    color: var(--color-white);
    background: var(--color-primary);
  }
`;

const HeadingSmall = styled.div`
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 140%;
  padding-bottom: 0.1em;
`;

const AvailabilityBox = styled.div`
  display: flex;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  padding: 8px 36px;
  justify-content: space-between;
`;
const AvailableBox = styled.div`
  display: flex;
  flex-direction: column;
`;
const UnavailableBox = styled.div``;
const OnLeaveBox = styled.div``;
const DoctorsList = styled.div``;
const ListContainer = styled.div`
  min-height: 335px;
  max-height: 335px; // fixed height for scrolling
  overflow-y: auto; // makes it scrollable vertically

  border-radius: 8px;
  padding: 8px 0; // only top and bottom padding
`;

const doctors = [
  {
    name: "Dr. Omar Bergson",
    designation: "Cardiologist",
    img: DoctorOne,
    availability: "Available",
  },
  {
    name: "Dr. Wilson Dias",
    designation: "Dermatologist",
    img: DoctorTwo,
    availability: "Available",
  },
  {
    name: "Dr. Simon Crowell",
    designation: "General Paediatrician",
    img: DoctorThree,
    availability: "Unavailable",
  },
  {
    name: "Dr. Cameron Williamson",
    designation: "Neurologist",
    img: DoctorFour,
    availability: "Unavailable",
  },
  {
    name: "Dr. Omar Bergson",
    designation: "Cardiologist",
    img: DoctorOne,
    availability: "Available",
  },
  {
    name: "Dr. Wilson Dias",
    designation: "Dermatologist",
    img: DoctorTwo,
    availability: "Available",
  },
  {
    name: "Dr. Simon Crowell",
    designation: "General Paediatrician",
    img: DoctorThree,
    availability: "Unavailable",
  },
  {
    name: "Dr. Cameron Williamson",
    designation: "Neurologist",
    img: DoctorFour,
    availability: "Unavailable",
  },
  {
    name: "Dr. Omar Bergson",
    designation: "Cardiologist",
    img: DoctorOne,
    availability: "Available",
  },
  {
    name: "Dr. Wilson Dias",
    designation: "Dermatologist",
    img: DoctorTwo,
    availability: "Available",
  },
  {
    name: "Dr. Simon Crowell",
    designation: "General Paediatrician",
    img: DoctorThree,
    availability: "Unavailable",
  },
  {
    name: "Dr. Cameron Williamson",
    designation: "Neurologist",
    img: DoctorFour,
    availability: "Unavailable",
  },
  {
    name: "Dr. Omar Bergson",
    designation: "Cardiologist",
    img: DoctorOne,
    availability: "Available",
  },
  {
    name: "Dr. Wilson Dias",
    designation: "Dermatologist",
    img: DoctorTwo,
    availability: "Available",
  },
  {
    name: "Dr. Simon Crowell",
    designation: "General Paediatrician",
    img: DoctorThree,
    availability: "Unavailable",
  },
  {
    name: "Dr. Cameron Williamson",
    designation: "Neurologist",
    img: DoctorFour,
    availability: "Unavailable",
  },
];

const servicesList = [
  {
    icon: ServiceOne,
    number: 10,
    serviceName: "Total Appointment",
    href: "",
  },
  {
    icon: ServiceTwo,
    number: 10,
    serviceName: "Total Doctors",
    href: "#",
  },
  {
    icon: ServiceThree,
    number: 10,
    serviceName: "Total Patients",
    href: "#",
  },
];

const DoctorItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 16px;
  margin-bottom: 8px;
  background: white;

  border-bottom: 1px solid var(--stroke);
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background-color: #f5f5f5;
  }
`;

const DoctorInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const DoctorImage = styled.img`
  width: 48px;
  height: 48px;
  border-radius: 50%;
`;

const DoctorDetails = styled.div`
  display: flex;
  flex-direction: column;
`;

const DoctorName = styled.div`
  font-size: 16px;
  font-weight: 400;
  color: var(--text-primary);
`;

const DoctorDesignation = styled.div`
  font-size: 14px;
  font-weight: 400;
  color: var(--text-secondary);
`;

const DoctorAvailability = styled.div<{ status: string }>`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 500;
  color: ${({ status }) =>
    status === "Available"
      ? "green"
      : status === "Unavailable"
      ? "red"
      : "orange"};
  border: 1px solid
    ${({ status }) =>
      status === "Available"
        ? "green"
        : status === "Unavailable"
        ? "red"
        : "orange"};
  border-radius: 16px;
  padding: 4px 8px;
`;

const AvailabilityDot = styled.span<{ status: string }>`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: ${({ status }) =>
    status === "Available"
      ? "green"
      : status === "Unavailable"
      ? "red"
      : "orange"};
`;

const AvailabilityText = styled.div`
  font-size: 16px;
  font-weight: 400;
`;
const AvailabilityNumber = styled.div`
  font-size: 24px;
  font-weight: 400;
`;
const AvailabilitySubText = styled.div`
  font-size: 12px;
  color: var(--text-secondary);
  font-weight: 400;
  display: flex;
  align-items: center;
`;
const AvailabilityBottom = styled.div`
  display: flex;
  gap: 0.3em;
`;

const BannerImage = styled.img`
  width: 100px;
  height: 100px;
  border-radius: 12px;
`;

const BannerText = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;
const BannerHeadingText = styled.div`
  font-size: 24px;
  font-weight: 600;
`;
const BannerHeadingDescription = styled.div`
  font-size: 16px;
  font-weight: 400;
  color: var(--text-secondary);
`;
const BannerButton = styled.div`
  margin-top: 1em;
  padding: 10px 16px;
  background: var(--color-primary);
  border-radius: 16px;
  color: white;
  font-weight: 600;
  width: 50%;
`;

const Button = styled.div<{
  variant?: "filled" | "outlined";
  active?: boolean;
}>`
  border: 1px solid var(--color-primary);
  padding: 8px 16px;
  border-radius: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5em;
  cursor: pointer;
  font-weight: 400;
  transition: all 0.3s;

  color: ${({ active }) =>
    active ? "var(--color-primary)" : "var(--color-primary)"};
  background-color: ${({ active }) =>
    active ? "var(--foundation)" : "transparent"};
  border-color: ${({ active }) =>
    active ? "var(--color-primary)" : "var(--color-primary)"};

  svg {
    color: inherit;
    transition: color 0.3s;
  }
`;

const SearchBarContainer = styled.div`
  display: flex;
  align-items: center;

  border: 1px solid var(--stroke);
  border-radius: 12px;

  width: 100%;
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
  height: 45px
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

const TransactionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 750px; /* fixed height, adjust as needed */
  overflow-y: auto; /* vertical scroll if content exceeds height */
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;

  width: 100%;
`;
const TransactionId = styled.div`
  color: var(--Primary-Text, #342945);

  /* Small Text */
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 19.6px */
`;
const LeftContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5em;
`;
const Badges = styled.div`
  display: flex;
  gap: 1em;
`;
const Badge = styled.div`
  display: flex;
  width: 100px;
  height: 30px;
  padding: 4px 8px;
  justify-content: center;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  border-radius: 16px;
  border: 1px solid var(--primary-263077, #263077);
  background: var(--bg-f-5-f-3-ff, #f5f3ff);
  font-size: 14px;
`;
const RightContainer = styled.div`
  display: flex;
  align-items: center;
  color: var(--Primary-Text, #342945);
  text-align: right;

  /* H3 */
  font-family: Urbanist;
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 28px */
`;
const ImageContainer = styled.div``;

const TransactionItem = styled.div`
  padding: 0.8rem 0;
  border-radius: 12px;

  cursor: pointer;
  display: flex;
  flex-direction: column;

  background: white;

  &:hover {
    border-color: var(--color-primary);
    background: #f8f7fc;
  }
`;

const PatientDetailContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5em;
`;
const PatientName = styled.div`
  color: var(--text-414146, #414146);

  /* Body Text */
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 22.4px */
`;
const PatientTimeDetails = styled.div`
  display: flex;
  color: var(--Sec-text, #8b8b8b);

  /* Small Text */
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 19.6px */
`;
const PatientDate = styled.div``;
const PatientTime = styled.div``;

interface TransactionItem {
  name: string;
  qty: number;
  price: number;
  tag: "Product" | "Procedure" | "LabTest";
}

interface Transaction {
  id: number;
  transactionId: string;
  customerPhoto: string | StaticImageData;
  customer: string;
  date: string;
  time: string;
  totalCharge: number;
  discountAmount: number;
  collectionCharge: number;
  items: TransactionItem[];
}
const recentTransactions: Transaction[] = [
  {
    id: 1,
    transactionId: "#123456",
    customerPhoto: CustomerPhoto,
    customer: "John Doe",
    date: "Mon 3rd Feb 2025",
    time: "12:45 pm",
    totalCharge: 5000,
    discountAmount: 50,
    collectionCharge: 100,
    items: [
      { name: "Botox", qty: 1, price: 3000, tag: "Procedure" },
      { name: "Consultation", qty: 1, price: 2000, tag: "Product" },
    ],
  },
  {
    id: 2,
    transactionId: "#123457",
    customerPhoto: CustomerPhoto,
    customer: "Jane Smith",
    date: "Tue 4th Feb 2025",
    time: "10:30 am",
    totalCharge: 7000,
    discountAmount: 100,
    collectionCharge: 150,
    items: [{ name: "Blood Test", qty: 1, price: 3000, tag: "LabTest" }],
  },
  {
    id: 3,
    transactionId: "#123458",
    customerPhoto: CustomerPhoto,
    customer: "Michael Johnson",
    date: "Wed 5th Feb 2025",
    time: "2:15 pm",
    totalCharge: 4500,
    discountAmount: 0,
    collectionCharge: 50,
    items: [
      { name: "Vitamin Supplements", qty: 2, price: 2000, tag: "Product" },
      { name: "Consultation", qty: 1, price: 2500, tag: "Procedure" },
    ],
  },
  {
    id: 4,
    transactionId: "#123459",
    customerPhoto: CustomerPhoto,
    customer: "Emily Davis",
    date: "Thu 6th Feb 2025",
    time: "11:00 am",
    totalCharge: 6000,
    discountAmount: 200,
    collectionCharge: 100,
    items: [
      { name: "X-Ray", qty: 1, price: 3000, tag: "LabTest" },
      { name: "Facial Treatment", qty: 1, price: 3000, tag: "Procedure" },
    ],
  },
  {
    id: 5,
    transactionId: "#123460",
    customerPhoto: CustomerPhoto,
    customer: "David Wilson",
    date: "Fri 7th Feb 2025",
    time: "1:45 pm",
    totalCharge: 3500,
    discountAmount: 0,
    collectionCharge: 50,
    items: [
      { name: "Pain Relief Cream", qty: 1, price: 1500, tag: "Product" },
      { name: "Physiotherapy", qty: 1, price: 2000, tag: "Procedure" },
    ],
  },
  {
    id: 6,
    transactionId: "#123461",
    customerPhoto: CustomerPhoto,
    customer: "Sophia Martinez",
    date: "Sat 8th Feb 2025",
    time: "9:30 am",
    totalCharge: 8000,
    discountAmount: 150,
    collectionCharge: 200,
    items: [
      { name: "MRI Scan", qty: 1, price: 5000, tag: "LabTest" },
      { name: "Laser Treatment", qty: 1, price: 3000, tag: "Procedure" },
    ],
  },
  {
    id: 7,
    transactionId: "#123462",
    customerPhoto: CustomerPhoto,
    customer: "James Brown",
    date: "Sun 9th Feb 2025",
    time: "3:00 pm",
    totalCharge: 4000,
    discountAmount: 50,
    collectionCharge: 100,
    items: [
      { name: "Face Cream", qty: 2, price: 2000, tag: "Product" },
      { name: "Consultation", qty: 1, price: 2000, tag: "Procedure" },
    ],
  },
  {
    id: 8,
    transactionId: "#123463",
    customerPhoto: CustomerPhoto,
    customer: "Olivia Lee",
    date: "Mon 10th Feb 2025",
    time: "12:00 pm",
    totalCharge: 5500,
    discountAmount: 0,
    collectionCharge: 100,
    items: [
      { name: "Blood Test", qty: 1, price: 2500, tag: "LabTest" },
      { name: "Vitamin Supplements", qty: 1, price: 3000, tag: "Product" },
    ],
  },
  {
    id: 9,
    transactionId: "#123464",
    customerPhoto: CustomerPhoto,
    customer: "William Taylor",
    date: "Tue 11th Feb 2025",
    time: "4:30 pm",
    totalCharge: 3000,
    discountAmount: 0,
    collectionCharge: 50,
    items: [
      { name: "Consultation", qty: 1, price: 2000, tag: "Procedure" },
      { name: "Pain Relief Pills", qty: 2, price: 1000, tag: "Product" },
    ],
  },
  {
    id: 10,
    transactionId: "#123465",
    customerPhoto: CustomerPhoto,
    customer: "Emma White",
    date: "Wed 12th Feb 2025",
    time: "11:15 am",
    totalCharge: 7500,
    discountAmount: 200,
    collectionCharge: 150,
    items: [
      { name: "CT Scan", qty: 1, price: 5000, tag: "LabTest" },
      { name: "Skin Therapy", qty: 1, price: 2500, tag: "Procedure" },
    ],
  },
];

const AnalysisDashboard = () => {
  const [selectedTime, setSelectedTime] = useState<
    "Today" | "Weekly" | "Monthly"
  >("Today");
  return (
    <Wrapper>
      <TopRow>
        <GreetingText>
          <GreetingTextHeading>Good Morning!</GreetingTextHeading>
          <GreetingTextDescription>
            Good luck for an Eventful Day Ahead
          </GreetingTextDescription>
        </GreetingText>
        <AddAppointmentButton>
          <AiOutlinePlus size={20} />
          New Appointment
        </AddAppointmentButton>
      </TopRow>

      <BottomRow>
        <LeftSection>
          <BoxSection>
            {servicesList.map((service, index) => (
              <Box>
                <BoxWrapper>
                  <BoxRowOne>
                    <IconWrapper>
                      <Image
                        src={service.icon}
                        height={24}
                        width={24}
                        alt="Doctor Banner"
                      />
                    </IconWrapper>

                    <AvailabilityText>{service.number}</AvailabilityText>
                  </BoxRowOne>
                  <BoxRowTwo>{service.serviceName}</BoxRowTwo>
                </BoxWrapper>
                <BoxRowThree>
                  <SeeMoreText>See More</SeeMoreText>
                </BoxRowThree>
              </Box>
            ))}
          </BoxSection>
          <TopRow>
            <GreetingText>
              <SmallHeading>Total Earning</SmallHeading>
            </GreetingText>
            <ButtonContainer>
              {["Today", "Weekly", "Monthly"].map((time) => (
                <Button
                  key={time}
                  active={selectedTime === time}
                  onClick={() => setSelectedTime(time as any)}
                >
                  {time}
                </Button>
              ))}
            </ButtonContainer>
          </TopRow>
          <BoxSection>
            {servicesList.map((service, index) => (
              <Box>
                <BoxWrapper>
                  <BoxRowOne>
                    <IconWrapper>
                      <Image
                        src={service.icon}
                        height={24}
                        width={24}
                        alt="Doctor Banner"
                      />
                    </IconWrapper>

                    <AvailabilityText>{service.number}</AvailabilityText>
                  </BoxRowOne>
                  <BoxRowTwo>{service.serviceName}</BoxRowTwo>
                </BoxWrapper>
                <BoxRowThree>
                  <SeeMoreText>See More</SeeMoreText>
                </BoxRowThree>
              </Box>
            ))}
          </BoxSection>

          <BannerSection>
            <AppointmentsChart />
          </BannerSection>
        </LeftSection>
        <RightSection>
          {" "}
          <SmallHeading>Recent Transactions</SmallHeading>
          <SearchBarContainer>
            <SearchIconWrapper>
              <AiOutlineSearch size={18} />
            </SearchIconWrapper>
            <SearchInput placeholder="Search for anything" />
            <SearchButton>Search</SearchButton>
          </SearchBarContainer>
          <TransactionList>
            {recentTransactions.map((t) => (
              <TransactionItem key={t.id}>
                <Row>
                  <TransactionId>
                    Transaction ID: {t.transactionId}
                  </TransactionId>
                  <Badges>
                    {t.items.map((item, index) => (
                      <Badge key={index}>{item.tag}</Badge>
                    ))}
                  </Badges>
                </Row>
                <Row>
                  <LeftContainer>
                    <ImageContainer>
                      <Image
                        src={t.customerPhoto}
                        height={50}
                        width={50}
                        alt="photo"
                      />
                    </ImageContainer>
                    <PatientDetailContainer>
                      <PatientName>{t.customer}</PatientName>
                      <PatientTimeDetails>
                        <PatientDate>{t.date}</PatientDate>
                        <PatientTime>{t.time}</PatientTime>
                      </PatientTimeDetails>
                    </PatientDetailContainer>
                  </LeftContainer>
                  <RightContainer>
                    <Image
                      src={IncreaseIcon}
                      height={40}
                      width={40}
                      alt="Increase"
                    />
                    Rs. {t.totalCharge}
                  </RightContainer>
                </Row>
              </TransactionItem>
            ))}
          </TransactionList>
        </RightSection>
      </BottomRow>
    </Wrapper>
  );
};

export default AnalysisDashboard;
