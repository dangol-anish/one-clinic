import React, { useState, useEffect } from "react";
import styled from "@emotion/styled";
import { AiOutlinePlus, AiOutlineSearch } from "react-icons/ai";
import DoctorOne from "@/public/dashboard/admin/doctor-list/DoctorOne.svg";
import DoctorTwo from "@/public/dashboard/admin/doctor-list/DoctorTwo.svg";
import DoctorThree from "@/public/dashboard/admin/doctor-list/DoctorThree.svg";
import DoctorFour from "@/public/dashboard/admin/doctor-list/DoctorFour.svg";
import DoctorBanner from "@/public/dashboard/admin/doctor-banner/DoctorBanner.svg";
import Image, { StaticImageData } from "next/image";
import Patient from "@/public/dashboard/admin/analytics/Patient.svg";
import ServiceOne from "@/public/dashboard/admin/service/ServiceOne.svg";
import ServiceTwo from "@/public/dashboard/admin/service/ServiceTwo.svg";
import ServiceThree from "@/public/dashboard/admin/service/ServiceThree.svg";
import ServiceFour from "@/public/dashboard/admin/service/ServiceFour.svg";
import ServiceFive from "@/public/dashboard/admin/service/ServiceFive.svg";
import ServiceSix from "@/public/dashboard/admin/service/ServiceSix.svg";
import CustomerPhoto from "@/public/dashboard/admin/bill/CustomerPhoto.svg";
import IncreaseIcon from "@/public/dashboard/admin/bill/Increase.svg";
import AppointmentsChart from "./Chart";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store/store";
import { getTransactionSummary } from "@/app/services/billingService";
import { getAnalytics } from "@/app/services/analyticsService";
import { useAuthToken } from "@/app/hooks/useAuthToken";
import { transformAnalyticsData } from "@/app/utils/transformAnalyticsData";
import { ChartData } from "./Chart";
import LabTest from "@/public/dashboard/admin/analytics/LabTest.svg";
import Product from "@/public/dashboard/admin/analytics/Product.svg";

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
  display: flex;
  justify-content: space-between;
`;
const BoxRowThree = styled.div`
  display: flex;
  justify-content: end;
`;
const Earnings = styled.div`
  border: 1px solid green;
  padding: 2px 8px;
  border-radius: 12px;
  color: green;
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
  height: 45px;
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

  /* Hide scrollbar for Chrome, Safari and Opera */
  &::-webkit-scrollbar {
    display: none;
  }

  /* Hide scrollbar for IE, Edge and Firefox */
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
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
  gap: 0.5em;
`;
const Badge = styled.div`
  display: flex;
  width: 80px;
  height: 30px;
  padding: 4px 8px;
  justify-content: center;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  border-radius: 16px;
  border: 1px solid var(--primary-263077, #263077);
  background: var(--bg-f-5-f-3-ff, #f5f3ff);
  font-size: 12px;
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

const AnalysisDashboard = () => {
  const [selectedTime, setSelectedTime] = useState<
    "Today" | "Weekly" | "Monthly"
  >("Today");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const token = useAuthToken();

  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [chartLoading, setChartLoading] = useState(true);
  const [chartError, setChartError] = useState<string | null>(null);

  const [totalPatients, setTotalPatients] = useState<number>(0);
  const [totalDoctors, setTotalDoctors] = useState<number>(0);
    const [totalEarnings, setTotalEarnings] = useState<number>(0);
  
    const [labTestEarnings, setLabTestEarnings] = useState<number>(0);
    const [procedureEarnings, setProcedureEarnings] = useState<number>(0);
    const [productEarnings, setProductEarnings] = useState<number>(0);
  
    const [labTestRevenueChange, setLabTestRevenueChange] = useState<number | null>(null);
    const [procedureRevenueChange, setProcedureRevenueChange] = useState<number | null>(null);
    const [productRevenueChange, setProductRevenueChange] = useState<number | null>(null);
  
    const clinicId = useSelector(
      (state: RootState) => state.clinic.clinic?.data.id
    );
    const [transactionSummaryData, setTransactionSummaryData] =
      useState<any>(null);
    const [mappedTransactions, setMappedTransactions] = useState<Transaction[]>(
      []
    );
  
    useEffect(() => {
      const fetchAnalyticsData = async () => {
        if (token === undefined) {
          return; // Token is not yet loaded
        }
        if (!token) {
          setChartLoading(false);
          setChartError("Authentication token not found.");
          return;
        }
  
        try {
          // TODO: Replace with the actual clinic ID
          const clinicId = "1";
          const response = await getAnalytics(clinicId, token);
          console.log("Analytics data from backend:", response);
          if (response && response.data) {
            const transformedData = transformAnalyticsData(
              response.data.labTests,
              response.data.procedures,
              response.data.products
            );
            setChartData(transformedData);
            setTotalPatients(response.data.totalPatients);
            setTotalDoctors(response.data.totalDoctors);
            setTotalEarnings(parseFloat(response.data.totalEarnings));
            setLabTestEarnings(parseFloat(response.data.labTestEarnings));
            setProcedureEarnings(parseFloat(response.data.procedureEarnings));
            setProductEarnings(parseFloat(response.data.productEarnings));
            setLabTestRevenueChange(response.data.labTestRevenueChange);
            setProcedureRevenueChange(response.data.procedureRevenueChange);
            setProductRevenueChange(response.data.productRevenueChange);
          } else {
            setChartError("Failed to fetch analytics data.");
          }
        }
        catch (err) {
          setChartError("An error occurred while fetching data.");
          console.error(err);
        }
        finally {
          setChartLoading(false);
        }
      };
  
      fetchAnalyticsData();
    }, [token]);
  
    useEffect(() => {
      const fetchTransactionSummary = async () => {
        if (clinicId) {
          try {
            const response = await getTransactionSummary(clinicId.toString());
            console.log("Transaction Summary Data:", response);
            setTransactionSummaryData(response.data);
  
            // Map the fetched data to the Transaction interface
            if (response.data && Array.isArray(response.data.data)) {
              const transformedTransactions: Transaction[] =
                response.data.data.map((t: any, index: number) => {
                  const transactionDate = new Date(t.transactionDate);
                  const date = transactionDate.toLocaleDateString("en-US", {
                    weekday: "short",
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  });
                  const time = transactionDate.toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  });
  
                  const items = t.serviceType
                    .split(", ")
                    .map((service: string) => ({
                      name: service, // Using serviceType as name for now
                      qty: 1, // Default quantity
                      price:
                        parseFloat(t.totalPrice) /
                        t.serviceType.split(", ").length, // Distribute price evenly
                      tag: service.toUpperCase() as
                        | "Product"
                        | "Procedure"
                        | "LabTest", // Assuming serviceType can be mapped to tag
                    }));
  
                  return {
                    id: index, // Using index as id for now
                    transactionId: t.transactionId,
                    customerPhoto: CustomerPhoto, // Placeholder
                    customer: t.patientName,
                    date: date,
                    time: time,
                    totalCharge: parseFloat(t.totalPrice),
                    discountAmount: 0, // Not provided by backend
                    collectionCharge: 0, // Not provided by backend
                    items: items,
                  };
                });
              setMappedTransactions(transformedTransactions);
            }
          }
          catch (error) {
            console.error("Error fetching transaction summary:", error);
          }
        }
      };
  
      fetchTransactionSummary();
    }, [clinicId]);
  
    const servicesList = [
      {
        icon: Patient,
        number: totalPatients,
        serviceName: "Total Patient",
        href: "",
      },
      {
        icon: ServiceTwo,
        number: totalDoctors,
        serviceName: "Total Doctors",
        href: "#",
      },
      {
        icon: ServiceThree,
        number: totalEarnings,
        serviceName: "Total Earnings",
        href: "#",
      },
    ];
  
    const earningList = [
      {
        icon: ServiceOne,
        number: procedureEarnings,
        serviceName: "Procedures",
        href: "",
        change: procedureRevenueChange,
      },
      {
        icon: LabTest,
        number: labTestEarnings,
        serviceName: "Lab Tests",
        href: "#",
        change: labTestRevenueChange,
      },
      {
        icon: Product,
        number: productEarnings,
        serviceName: "Products",
        href: "#",
        change: productRevenueChange,
      },
    ];
  
    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      setSearchQuery(event.target.value);
    };
  
    const filteredTransactions = mappedTransactions.filter(
      (transaction) =>
        transaction.transactionId
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        transaction.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        transaction.items.some((item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
    );
  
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
              <Box key={index}>
                <BoxWrapper>
                  <BoxRowOne>
                    <IconWrapper>
                      <Image
                        src={service.icon}
                        height={24}
                        width={24}
                        alt={service.serviceName}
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
              <SmallHeading>Total Earnings</SmallHeading>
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
            {earningList.map((service, index) => (
              <Box key={index}>
                <BoxWrapper>
                  <BoxRowOne>
                    <IconWrapper>
                      <Image
                        src={service.icon}
                        height={24}
                        width={24}
                        alt={service.serviceName}
                      />
                    </IconWrapper>

                    <AvailabilityText>Rs. {service.number}</AvailabilityText>
                  </BoxRowOne>
                  <BoxRowTwo>
                    {service.serviceName}

                    <Earnings
                      style={{
                        color:
                          service.change > 0
                            ? "green"
                            : service.change < 0
                            ? "red"
                            : "gray",
                        borderColor:
                          service.change > 0
                            ? "green"
                            : service.change < 0
                            ? "red"
                            : "gray",
                      }}
                    >
                      {service.change !== null && service.change !== 0
                        ? `${service.change > 0 ? "+" : ""}${service.change}%`
                        : "0%"}
                    </Earnings>
                  </BoxRowTwo>
                </BoxWrapper>
                <BoxRowThree>
                  <SeeMoreText>See More</SeeMoreText>
                </BoxRowThree>
              </Box>
            ))}
          </BoxSection>

          <BannerSection>
            <AppointmentsChart
              data={chartData}
              loading={chartLoading}
              error={chartError}
            />
          </BannerSection>
        </LeftSection>
        <RightSection>
          {" "}
          <SmallHeading>Recent Transactions</SmallHeading>
          <SearchBarContainer>
            <SearchIconWrapper>
              <AiOutlineSearch size={18} />
            </SearchIconWrapper>
            <SearchInput
              placeholder="Search for anything"
              value={searchQuery}
              onChange={handleSearchChange}
            />
            <SearchButton>Search</SearchButton>
          </SearchBarContainer>
          <TransactionList>
            {filteredTransactions.map((t) => (
              <TransactionItem key={t.id}>
                <Row>
                  <TransactionId>{t.transactionId}</TransactionId>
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
