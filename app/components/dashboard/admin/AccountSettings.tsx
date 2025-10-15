import styled from "@emotion/styled";
import {
  FaBell,
  FaInfoCircle,
  FaSignOutAlt,
  FaCreditCard,
} from "react-icons/fa";
import { MdDashboard, MdPeople, MdAnalytics, MdReceipt } from "react-icons/md";
import { AiFillCheckCircle } from "react-icons/ai";
import { BiClinic } from "react-icons/bi";
import React from "react";
import Image from "next/image";
import ProfileImageIcon from "@/public/dashboard/admin/account-settings/ProfileIcon.svg";
import Award from "@/public/dashboard/admin/account-settings/Award.svg";
import Check from "@/public/dashboard/admin/account-settings/CheckBadge.svg";
import Heart from "@/public/dashboard/admin/account-settings/Heart.svg";
import Location from "@/public/dashboard/admin/account-settings/Location.svg";
import Profile from "@/public/dashboard/admin/account-settings/ProfileIcon.svg";
import Dashboard from "@/public/dashboard/admin/Dashboard.svg";
import Patients from "@/public/dashboard/admin/Patients.svg";
import Calendar from "@/public/dashboard/admin/Calendar.svg";
import Services from "@/public/dashboard/admin/Services.svg";
import Wallet from "@/public/dashboard/admin/account-settings/Wallet.svg";
import Settings from "@/public/dashboard/admin/account-settings/Settings.svg";
import AboutUs from "@/public/dashboard/admin/account-settings/AboutClinic.svg";
import LogoutIcon from "@/public/dashboard/admin/account-settings/Logout.svg";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store/store";
import { submitLogout } from "@/app/store/slices/logoutSlice";
import { toast } from "react-toastify";
import { truncateText } from "@/app/utils/truncateText";
import { base64ToDataUrl } from "@/app/utils/base64ToUrl";
import { formatEnumLabel } from "@/app/utils/formatEnumLabel";

const Container = styled.div`
  max-width: 380px;
  margin: 1rem auto;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.08);
  padding: 1rem;
  font-family: "Inter", sans-serif;
`;

const ProfileSection = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  border-bottom: 1px solid var(--stroke);
  margin-bottom: 1em;
  padding-bottom: 0.4em;
`;

const ProfileIcon = styled(BiClinic)`
  font-size: 42px;
  color: #6c63ff;
`;

const ProfileText = styled.div`
  display: flex;
  flex-direction: column;
  font-size: 14px;
  font-weight: 500;
  gap: 0.5em;
`;

const Text = styled.div`
  color: var(--color-primary);
  font-weight: 600;
`;

const ClinicName = styled.div`
  display: flex;
  gap: 0.5em;
  align-items: center;
`;
const ClinicBadges = styled.div`
  display: flex;
  gap: 0.5em;
  align-items: center;
  width: 100%;
`;
const ClinicBadge = styled.div`
  display: flex;
  gap: 0.5em;

  border: 1px solid var(--stroke);
  border-radius: 8px;
  padding: 1px 4px;
`;
const ClinicLocation = styled.div`
  display: flex;
  gap: 0.5em;
  align-items: center;
`;

const VerifiedIcon = styled(AiFillCheckCircle)`
  color: #4cafef;
  margin-left: 4px;
`;

const CardGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 1.5rem;
`;

const Card = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  border-radius: 12px;
  padding: 20px 10px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  border: 1px solid var(--stroke);

  &:hover {
    border: 1px solid var(--color-primary);
    background: var(--foundation);
  }
`;

const PaymentCard = styled.div`
  background: #ffdef4;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 1.5rem;
  display: flex;
  justify-content: space-between;
`;

const ProfileImage = styled.div`
  background: #d9dcf9;
  border-radius: 100%;
`;

const SeparatorA = styled.div``;

const Separator = styled.div`
  display: flex;
  gap: 0.5em;
`;

const PaymentButton = styled.button`
  background: var(--color-primary);
  color: white;
  padding: 0.6rem 1rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  margin-top: 0.5rem;
  transition: 0.2s ease;
  box-shadow: 0px 2px 6px rgba(0, 0, 0, 0.12);
  display: flex;
  justify-content: center;
  align-items: center;
`;

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 1rem;
`;

const ListItem = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  background: #ffffff;
  padding: 8px 10px;
  border-radius: 8px;

  transition: 0.2s ease;
  justify-content: space-between;
`;

const Logout = styled.div`
  color: red;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  margin-top: 1rem;
  padding: 8px 10px;
  border-radius: 8px;
  background: #fff;

  transition: 0.2s ease;
`;

interface AccountSettingsProps {
  onCloseAccountSettings: () => void;
  onOpenBankDetails: () => void;
}

const AccountSettings: React.FC<AccountSettingsProps> = ({
  onCloseAccountSettings,
  onOpenBankDetails,
}) => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();

  const { clinic } = useSelector((state: RootState) => state.clinic);

  const handleLogout = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    try {
      await dispatch(submitLogout(token)).unwrap();
      localStorage.removeItem("token");
      sessionStorage.removeItem("token");
      toast.success("Logged out successfully");
      router.push("/login");
    } catch (err: any) {
      toast.error(err || "Logout failed");
    }
  };
  return (
    <Container>
      {/* Profile */}
      <ProfileSection>
        <ProfileImage>
          {clinic?.data?.clinicLogo ? (
            <img
              src={clinic.data.clinicLogo}
              alt="Clinic Logo"
              style={{
                width: "60px", // fixed width
                height: "60px", // fixed height
                borderRadius: "50%", // make circle
                objectFit: "cover", // fill circle properly
                display: "block", // remove inline spacing issues
              }}
            />
          ) : (
            <Image
              src={ProfileImageIcon}
              height={60}
              width={60}
              alt="Profile"
              style={{ borderRadius: "50%", objectFit: "cover" }}
            />
          )}
        </ProfileImage>

        <ProfileText>
          <ClinicName>
            {truncateText(clinic?.data?.clinicName || "Account", 15)}
            <Image src={Check} height={20} width={20} alt="Clinic" />
          </ClinicName>
          <ClinicBadges>
            {/* <ClinicBadge>
              {" "}
              <Image src={Award} height={20} width={20} alt="Clinic" />
              Years of Experience
            </ClinicBadge> */}
            <div className="flex items-center gap-1">
              <ClinicBadge>
                <Image src={Heart} height={24} width={24} alt="Clinic" />
                {clinic?.data?.clinicTypes && clinic.data.clinicTypes.length > 0
                  ? formatEnumLabel(clinic.data.clinicTypes[0])
                  : "Account"}
              </ClinicBadge>
              {clinic?.data?.clinicTypes &&
                clinic.data.clinicTypes.length > 1 && (
                  <ClinicBadge>
                    +{clinic.data.clinicTypes.length - 1}
                  </ClinicBadge>
                )}
            </div>
          </ClinicBadges>
          <ClinicLocation>
            <Image src={Location} height={14} width={14} alt="Clinic" />
            {truncateText(clinic?.data?.clinicAddress || "Account", 50)}
          </ClinicLocation>
        </ProfileText>
      </ProfileSection>

      {/* Cards */}
      <CardGrid>
        <Card onClick={() => router.push("/dashboard/admin/home")}>
          <Image src={Dashboard} height={20} width={20} alt="Clinic" />
          &nbsp; Dashboard
        </Card>
        <Card onClick={() => router.push("/dashboard/admin/team-management")}>
          <Image src={Patients} height={20} width={20} alt="Clinic" />
          &nbsp; Manage Medical Staff
        </Card>
        <Card onClick={() => router.push("/dashboard/admin/transaction")}>
          <Image src={Calendar} height={20} width={20} alt="Clinic" />
          &nbsp; Transaction
        </Card>
        <Card onClick={() => router.push("/dashboard/admin/analytics")}>
          <Image src={Services} height={20} width={20} alt="Clinic" /> &nbsp;
          Analytics
        </Card>
      </CardGrid>

      {/* Payment Method */}
      <PaymentCard>
        <SeparatorA>
          <Text>Payment Method</Text>
          <PaymentButton onClick={() => {
            console.log("Link your Account button clicked!");
            onCloseAccountSettings();
            onOpenBankDetails();
          }}>
            <FaCreditCard /> &nbsp; Link your Account
          </PaymentButton>
        </SeparatorA>

        <Image src={Wallet} height={80} width={80} alt="Clinic" />
      </PaymentCard>

      {/* List */}
      <List>
        <ListItem>
          <Separator>
            <Image src={Settings} height={20} width={20} alt="Clinic" />{" "}
            Notifications
          </Separator>

          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M5.32925 12.3912L10.6785 8.82506L5.32925 5.25888C5.25901 5.21205 5.19867 5.15184 5.15169 5.08169C5.10471 5.01154 5.07201 4.93283 5.05545 4.85004C5.0389 4.76725 5.03881 4.68201 5.05519 4.59919C5.07158 4.51637 5.10411 4.43759 5.15094 4.36734C5.24552 4.22547 5.39259 4.12698 5.55979 4.09354C5.64257 4.07698 5.72781 4.07689 5.81063 4.09328C5.89346 4.10966 5.97224 4.1422 6.04249 4.18903L12.1064 8.23165C12.2041 8.29678 12.2842 8.38502 12.3396 8.48854C12.395 8.59206 12.424 8.70765 12.424 8.82506C12.424 8.94247 12.395 9.05806 12.3396 9.16158C12.2842 9.26509 12.2041 9.35334 12.1064 9.41847L6.04249 13.4611C5.97224 13.5079 5.89346 13.5405 5.81063 13.5568C5.72781 13.5732 5.64257 13.5731 5.55979 13.5566C5.477 13.54 5.39828 13.5073 5.32813 13.4603C5.25799 13.4134 5.19778 13.353 5.15094 13.2828C5.10411 13.2125 5.07158 13.1337 5.05519 13.0509C5.03881 12.9681 5.0389 12.8829 5.05545 12.8001C5.07201 12.7173 5.10471 12.6386 5.15169 12.5684C5.19867 12.4983 5.25901 12.4381 5.32925 12.3912Z"
              fill="#342945"
            />
          </svg>
        </ListItem>
        <ListItem>
          <Separator>
            {" "}
            <Image src={AboutUs} height={20} width={20} alt="Clinic" /> About
            Clinic
          </Separator>
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M5.32925 12.3912L10.6785 8.82506L5.32925 5.25888C5.25901 5.21205 5.19867 5.15184 5.15169 5.08169C5.10471 5.01154 5.07201 4.93283 5.05545 4.85004C5.0389 4.76725 5.03881 4.68201 5.05519 4.59919C5.07158 4.51637 5.10411 4.43759 5.15094 4.36734C5.24552 4.22547 5.39259 4.12698 5.55979 4.09354C5.64257 4.07698 5.72781 4.07689 5.81063 4.09328C5.89346 4.10966 5.97224 4.1422 6.04249 4.18903L12.1064 8.23165C12.2041 8.29678 12.2842 8.38502 12.3396 8.48854C12.395 8.59206 12.424 8.70765 12.424 8.82506C12.424 8.94247 12.395 9.05806 12.3396 9.16158C12.2842 9.26509 12.2041 9.35334 12.1064 9.41847L6.04249 13.4611C5.97224 13.5079 5.89346 13.5405 5.81063 13.5568C5.72781 13.5732 5.64257 13.5731 5.55979 13.5566C5.477 13.54 5.39828 13.5073 5.32813 13.4603C5.25799 13.4134 5.19778 13.353 5.15094 13.2828C5.10411 13.2125 5.07158 13.1337 5.05519 13.0509C5.03881 12.9681 5.0389 12.8829 5.05545 12.8001C5.07201 12.7173 5.10471 12.6386 5.15169 12.5684C5.19867 12.4983 5.25901 12.4381 5.32925 12.3912Z"
              fill="#342945"
            />
          </svg>
        </ListItem>
      </List>

      {/* Logout */}
      <Logout onClick={handleLogout}>
        {" "}
        <Image src={LogoutIcon} height={20} width={20} alt="Clinic" /> Logout
      </Logout>
    </Container>
  );
};

export default AccountSettings;
