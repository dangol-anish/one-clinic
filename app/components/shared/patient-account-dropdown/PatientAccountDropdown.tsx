import Image from "next/image";
import Link from "next/link";
import {
  Container,
  ProfileSection,
  ProfileImage,
  ProfileText,
  ClinicName,
  ClinicBadges,
  ClinicBadge,
  ClinicLocation,
  CardGrid,
  Card,
  PaymentCard,
  SeparatorA,
  Text,
  PaymentButton,
  List,
  ListItem,
  Separator,
  Logout,
} from "./PatientAccountDropdown.styles";
import ProfileImageIcon from "@/public/dashboard/admin/account-settings/ProfileIcon.svg";
import Check from "@/public/dashboard/admin/account-settings/CheckBadge.svg";
import Heart from "@/public/dashboard/admin/account-settings/Heart.svg";
import Location from "@/public/dashboard/admin/account-settings/Location.svg";
import Dashboard from "@/public/dashboard/admin/Dashboard.svg";
import Patients from "@/public/dashboard/admin/Patients.svg";
import Calendar from "@/public/dashboard/admin/Calendar.svg";
import Services from "@/public/dashboard/admin/Services.svg";
import Wallet from "@/public/dashboard/admin/account-settings/Wallet.svg";
import Settings from "@/public/dashboard/admin/account-settings/Settings.svg";
import AboutUs from "@/public/dashboard/admin/account-settings/AboutClinic.svg";
import LogoutIcon from "@/public/dashboard/admin/account-settings/Logout.svg";
import { FaCreditCard, FaMale, FaFemale, FaPhoneAlt } from "react-icons/fa";
import { DropdownContainer } from "./PatientAccountDropdown.styles";
import { IoIosFemale, IoIosMale } from "react-icons/io";
import PatientProfile from "@/public/dashboard/patient/patient-dropdown/PatientProfile.svg";

import PatientDashboardIcon from "@/public/dashboard/patient/patient-dropdown/PatientDashboardIcon.svg";
import PatientAppointmentIcon from "@/public/dashboard/patient/patient-dropdown/PatientAppointmentIcon.svg";
import PatientServiceIcon from "@/public/dashboard/patient/patient-dropdown/PatientServiceIcon.svg";
import PatientTransactionIcon from "@/public/dashboard/patient/patient-dropdown/PatientTransaction.svg";

interface PatientAccountDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
  patientData: {
    fullName: string;
    mobileNumber: string;
    age: number;
    gender: string;
    bloodGroup: string | null;
  } | null;
}

const PatientAccountDropdown: React.FC<PatientAccountDropdownProps> = ({
  isOpen,
  onClose,
  onLogout,
  patientData,
}) => {
  if (!isOpen || !patientData) return null;

  return (
    <DropdownContainer>
      <Container>
        <ProfileSection>
          <ProfileImage>
            <Image
              src={PatientProfile}
              height={60}
              width={60}
              alt="Profile"
              style={{ borderRadius: "50%", objectFit: "cover" }}
            />
          </ProfileImage>

          <ProfileText>
            <ClinicName>
              {patientData.fullName}
              <Image src={Check} height={20} width={20} alt="Verified" />
            </ClinicName>
            <ClinicBadges>
              <div className="flex items-center gap-2">
                <div>{patientData.age ? patientData.age : "N/A"}</div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.2em",
                  }}
                >
                  {patientData.gender === "male" ? (
                    <IoIosMale style={{ color: "blue" }} />
                  ) : patientData.gender === "female" ? (
                    <IoIosFemale style={{ color: "pink" }} />
                  ) : null}
                </div>
                <ClinicBadge>
                  {patientData.bloodGroup ? patientData.bloodGroup : "N/A"}
                </ClinicBadge>
              </div>
            </ClinicBadges>
            <ClinicLocation>
              <FaPhoneAlt />
              {patientData.mobileNumber}
            </ClinicLocation>
          </ProfileText>
        </ProfileSection>

        <CardGrid>
          <Link href="/dashboard/patients/dashboard">
            <Card>
              <Image
                src={PatientDashboardIcon}
                height={20}
                width={20}
                alt="Dashboard"
              />
              &nbsp; Dashboard
            </Card>
          </Link>
          <Link href="/dashboard/patients/appointments">
            <Card>
              <Image
                src={PatientAppointmentIcon}
                height={20}
                width={20}
                alt="Appointments"
              />
              &nbsp; Appointments
            </Card>
          </Link>
          <Link href="/dashboard/patients/service-requests">
            <Card>
              <Image
                src={PatientServiceIcon}
                height={20}
                width={20}
                alt="Service Requests"
              />
              &nbsp; Service Requests
            </Card>
          </Link>
          <Link href="/dashboard/patients/transactions">
            <Card>
              <Image
                src={PatientTransactionIcon}
                height={20}
                width={20}
                alt="Transactions"
              />
              &nbsp; Transactions
            </Card>
          </Link>
        </CardGrid>

        <PaymentCard>
          <SeparatorA>
            <Text>Payment Method</Text>
            <PaymentButton>
              <FaCreditCard /> &nbsp; Link your Account
            </PaymentButton>
          </SeparatorA>

          <Image src={Wallet} height={80} width={80} alt="Wallet" />
        </PaymentCard>

        <List>
          <ListItem>
            <Separator>
              <Image src={Settings} height={20} width={20} alt="Settings" />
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
                fillRule="evenodd"
                clipRule="evenodd"
                d="M5.32925 12.3912L10.6785 8.82506L5.32925 5.25888C5.25901 5.21205 5.19867 5.15184 5.15169 5.08169C5.10471 5.01154 5.07201 4.93283 5.05545 4.85004C5.0389 4.76725 5.03881 4.68201 5.05519 4.59919C5.07158 4.51637 5.10411 4.43759 5.15094 4.36734C5.24552 4.22547 5.39259 4.12698 5.55979 4.09354C5.64257 4.07698 5.72781 4.07689 5.81063 4.09328C5.89346 4.10966 5.97224 4.1422 6.04249 4.18903L12.1064 8.23165C12.2041 8.29678 12.2842 8.38502 12.3396 8.48854C12.395 8.59206 12.424 8.70765 12.424 8.82506C12.424 8.94247 12.395 9.05806 12.3396 9.16158C12.2842 9.26509 12.2041 9.35334 12.1064 9.41847L6.04249 13.4611C5.97224 13.5079 5.89346 13.5405 5.81063 13.5568C5.72781 13.5732 5.64257 13.5731 5.55979 13.5566C5.477 13.54 5.39828 13.5073 5.32813 13.4603C5.25799 13.4134 5.19778 13.353 5.15094 13.2828C5.10411 13.2125 5.07158 13.1337 5.05519 13.0509C5.03881 12.9681 5.0389 12.8829 5.05545 12.8001C5.07201 12.7173 5.10471 12.6386 5.15169 12.5684C5.19867 12.4983 5.25901 12.4381 5.32925 12.3912Z"
                fill="#342945"
              />
            </svg>
          </ListItem>
          <ListItem>
            <Separator>
              <Image src={AboutUs} height={20} width={20} alt="About Us" />
              About Us
            </Separator>
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M5.32925 12.3912L10.6785 8.82506L5.32925 5.25888C5.25901 5.21205 5.19867 5.15184 5.15169 5.08169C5.10471 5.01154 5.07201 4.93283 5.05545 4.85004C5.0389 4.76725 5.03881 4.68201 5.05519 4.59919C5.07158 4.51637 5.10411 4.43759 5.15094 4.36734C5.24552 4.22547 5.39259 4.12698 5.55979 4.09354C5.64257 4.07698 5.72781 4.07689 5.81063 4.09328C5.89346 4.10966 5.97224 4.1422 6.04249 4.18903L12.1064 8.23165C12.2041 8.29678 12.2842 8.38502 12.3396 8.48854C12.395 8.59206 12.424 8.70765 12.424 8.82506C12.424 8.94247 12.395 9.05806 12.3396 9.16158C12.2842 9.26509 12.2041 9.35334 12.1064 9.41847L6.04249 13.4611C5.97224 13.5079 5.89346 13.5405 5.81063 13.5568C5.72781 13.5732 5.64257 13.5731 5.55979 13.5566C5.477 13.54 5.39828 13.5073 5.32813 13.4603C5.25799 13.4134 5.19778 13.353 5.15094 13.2828C5.10411 13.2125 5.07158 13.1337 5.05519 13.0509C5.03881 12.9681 5.0389 12.8829 5.05545 12.8001C5.07201 12.7173 5.10471 12.6386 5.15169 12.5684C5.19867 12.4983 5.25901 12.4381 5.32925 12.3912Z"
                fill="#342945"
              />
            </svg>
          </ListItem>
        </List>

        <Logout onClick={onLogout}>
          <Image src={LogoutIcon} height={20} width={20} alt="Logout" />
          Logout
        </Logout>
      </Container>
    </DropdownContainer>
  );
};

export default PatientAccountDropdown;
