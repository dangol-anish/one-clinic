import { getSafeBase64ImageSrc } from "@/app/utils/imageUtils";
import TransactionBanner from "@/public/dashboard/admin//transaction/Banner.svg";
import styled from "@emotion/styled";
import Image from "next/image";
import { useState, useEffect } from "react";
import PigIcon from "@/public/dashboard/admin/transaction/Pig.svg";
import MoneyIcon from "@/public/dashboard/admin/transaction/MoneyIcon.svg";
import HospitalIcon from "@/public/dashboard/admin/transaction/Hospital.svg";
import BankIcon from "@/public/dashboard/admin/transaction/Bank.svg";
import TransactionIcon from "@/public/dashboard/admin/transaction/TransactionIcon.svg";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store/store";
import { getClinicSummary } from "@/app/services/billingService";

// Import StaffModal instead of DashboardModal
import StaffModal, { StaffModalType } from "../team/modals/StaffModal";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1em;
`;

const BottomRow = styled.div`
  display: flex;
  gap: 1em;
  margin-top: 1em;
`;

const LeftSection = styled.div`
  width: 100%;
  display: flex;
  gap: 1em;
`;

const BannerSection = styled.div`
  border-radius: 18px;
  background: #edffe2;
  width: 30%;
  border-radius: 24px;
  padding: 16px 24px;
  display: flex;
  justify-content: center;
  gap: 24px;
  flex-direction: column;
`;

const BoxSection = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(2, 150px);
  gap: 1em;
  width: 70%;
`;

const Box = styled.div<{ variant?: "blue" | "purple" }>`
  border: 1px solid var(--stroke);
  border-radius: 12px;
  height: 150px;
  display: flex;
  overflow: hidden;
  justify-content: space-between;
  gap: 1em;
  padding-left: 1em;

  background: ${({ variant }) =>
    variant === "blue"
      ? "#E6F5FC"
      : variant === "purple"
      ? "#E0DAFE"
      : "#E6F5FC"};
`;

const LeftContainer = styled.div`
  width: 300px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: left;
  gap: 0.5em;
`;

const RightContainer = styled.div`
  width: 350px;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const UpperRow = styled.div`
  color: var(--text-414146, #414146);
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%;
`;

const MiddleRow = styled.div`
  color: var(--Foundation-Grey-grey-500, #333);
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%;
`;

const LowerRow = styled.div`
  color: var(--text-414146, #414146);
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%;
`;

const UpperText = styled.div`
  color: var(--primary-263077, #263077);
  font-family: Urbanist;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%;
`;

const LowerText = styled.div`
  color: var(--text-414146, #414146);
  font-family: Urbanist;
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%;
`;

const BannerHeadingText = styled.div`
  color: var(--text-414146, #414146);
  font-family: Urbanist;
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%;
`;

const BannerText = styled.div`
  display: flex;
  gap: 1em;
  align-items: center;
`;

const BannerColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1em;
`;

const BannerHeadingDescription = styled.div`
  color: var(--text-414146, #414146);
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%;
`;

const AddPatientButton = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5em;
  padding: 8px 16px;
  border: 1px solid #69b117;
  border-radius: 16px;
  cursor: pointer;
  font-weight: 500;
  font-size: 14px;
  color: #69b117;
  transition: all 0.3s;
  background: white;

  &:hover {
    background-color: #69b117;
    color: white;

    svg {
      color: white;
      border-color: white; /* Make the circle border white on hover */
    }
  }

  svg {
    width: 20px;
    height: 20px;
    border: 1px solid #69b117;
    border-radius: 50%;
    padding: 2px;
    transition: all 0.3s;
    color: #69b117;
  }
`;

const TransactionDashboardStats = () => {
  const clinicId = useSelector(
    (state: RootState) => state.clinic.clinic?.data.id
  );
  const [clinicSummaryData, setClinicSummaryData] = useState<any>(null);
  const [isStaffModalOpen, setIsStaffModalOpen] = useState(false);

  const servicesList = [
    {
      icon: PigIcon,
      serviceName: "Current Balance",
      price: clinicSummaryData?.data?.totalEarnings
        ? `Rs. ${parseFloat(clinicSummaryData.data.totalEarnings).toFixed(2)}`
        : "Rs. 0.00",
      href: "",
    },
    {
      icon: MoneyIcon,
      serviceName: "Total Earnings",
      price: clinicSummaryData?.data?.totalEarnings
        ? `Rs. ${parseFloat(clinicSummaryData.data.totalEarnings).toFixed(2)}`
        : "Rs. 0.00",
      href: "#",
    },
  ];

  const detailsList = [
    {
      icon: HospitalIcon,
      name: clinicSummaryData?.data?.clinicName || "Clinic Name",
      phone: clinicSummaryData?.data?.clinicPhoneNumber || "+977 XXXXXXXXXX",
      gmail: clinicSummaryData?.data?.clinicEmail || "N/A",
    },
    {
      icon: BankIcon,
      name: "SIDDHARTHA BANK LTD.",
      phone: "01##############456",
      gmail: "Account Holder name",
    },
  ];

  const handleOpenStaffModal = () => {
    setIsStaffModalOpen(true);
  };

  const handleCloseStaffModal = () => {
    setIsStaffModalOpen(false);
  };

  useEffect(() => {
    const fetchClinicSummary = async () => {
      if (clinicId) {
        try {
          const response = await getClinicSummary(clinicId.toString());
          console.log("Clinic Summary Data:", response);
          setClinicSummaryData(response.data);
        } catch (error) {
          console.error("Error fetching clinic summary:", error);
        }
      }
    };

    fetchClinicSummary();
  }, [clinicId]);

  return (
    <Wrapper>
      <BottomRow>
        <LeftSection>
          <BoxSection>
            {clinicSummaryData &&
              servicesList.map((service, index) => (
                <Box key={index} variant={index === 1 ? "purple" : "blue"}>
                  <LeftContainer>
                    <UpperText>{service.serviceName}</UpperText>
                    <LowerText>{service.price}</LowerText>
                  </LeftContainer>
                  <Image
                    src={service.icon}
                    height={200}
                    width={200}
                    alt="Service Icon"
                  />
                </Box>
              ))}

            {clinicSummaryData &&
              detailsList.map((detail, index) => (
                <Box
                  key={index}
                  style={{
                    background:
                      index === 0 ? "white" : "var(--color-secondary)",
                    border: index === 0 ? "1px solid var(--stroke)" : "none",
                    color: index === 1 ? "white" : "inherit",
                  }}
                >
                  <Image
                    src={detail.icon}
                    height={80}
                    width={80}
                    alt="Service Icon"
                  />
                  <RightContainer>
                    <UpperRow>{detail.name}</UpperRow>
                    <MiddleRow>{detail.phone}</MiddleRow>
                    <LowerRow>{detail.gmail}</LowerRow>
                  </RightContainer>
                </Box>
              ))}
          </BoxSection>

          <BannerSection>
            <BannerHeadingText>Withdraw Your Funds</BannerHeadingText>
            <BannerText>
              <Image
                src={TransactionBanner}
                height={150}
                width={150}
                alt="Service Banner"
              />
              <BannerColumn>
                <BannerHeadingDescription>
                  Easily initiate a secure transfer of your available balance
                  with just a few clicks.
                </BannerHeadingDescription>
                <AddPatientButton onClick={handleOpenStaffModal}>
                  <Image
                    src={TransactionIcon}
                    height={20}
                    width={20}
                    alt="Service Banner"
                  />
                  Withdraw Now
                </AddPatientButton>
              </BannerColumn>
            </BannerText>
          </BannerSection>
        </LeftSection>
      </BottomRow>

      {/* StaffModal component
      {isStaffModalOpen && (
        <StaffModal
          isOpen={isStaffModalOpen}
          onClose={handleCloseStaffModal}
          type={StaffModalType.WITHDRAW}
        />
      )} */}
    </Wrapper>
  );
};

export default TransactionDashboardStats;
