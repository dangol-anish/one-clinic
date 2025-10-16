"use client";

import React, { useEffect, useRef, useState } from "react";
import styled from "@emotion/styled";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store/store";
import { fetchMyClinic } from "@/app/store/slices/clinicSlice";

// navlinks icons
import DashboardIcon from "@/public/dashboard/admin/Dashboard.svg";
import PatientsIcon from "@/public/dashboard/admin/Patients.svg";
import AppointmentsIcon from "@/public/dashboard/admin/Appointments.svg";
import ServicesIcon from "@/public/dashboard/admin/Services.svg";
import POSIcon from "@/public/dashboard/admin/POS.svg";
// menu icons
import CalendarIcon from "@/public/dashboard/admin/Calendar.svg";
import BellIcon from "@/public/dashboard/admin/Bell.svg";
import HospitalIcon from "@/public/dashboard/admin/Hospital.svg";

import AccountSettings from "../../dashboard/admin/AccountSettings";
import BankDetailsModal from "../../dashboard/admin/BankDetailsModal";
import { truncateText } from "@/app/utils/truncateText";
import { createBankAccount } from "@/app/services/bankAccountService";
import { toast } from "react-toastify";
import { BankDetailsFormData } from "@/app/components/dashboard/admin/BankDetailsModal";

// ---------------- Styled Components ----------------
const Wrapper = styled.nav`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  position: relative;

  @media (min-width: 768px) {
    width: 100%;
    padding: 14px 75px;
    border-bottom: 1px solid var(--stroke);
  }
`;

const MainText = styled.span`
  font-size: 36px;
  font-weight: 600;
  color: var(--text-primary);
`;

const HighlightText = styled.span`
  color: var(--color-highlight);
`;

const NavLinks = styled.div`
  display: flex;
  gap: 24px;

  a {
    text-decoration: none;
  }
`;

const LinkContainer = styled.div`
  display: flex;
  gap: 1em;

  align-items: center;
`;

const NameText = styled.div`
  font-size: 16px;
  font-weight: 400;
  cursor: pointer;
`;

const NavLink = styled.div<{ active?: boolean }>`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 0.3em;
  position: relative;
  padding-bottom: 4px;

  span {
    font-size: 14px;
    color: ${({ active }) => (active ? "var(--color-primary)" : "#333")};
    font-weight: ${({ active }) => (active ? "600" : "400")};
    transition: color 0.2s ease;
  }

  img {
    ${({ active }) =>
      active &&
      `
      filter: brightness(0) saturate(100%) invert(42%) sepia(21%) 
              saturate(1226%) hue-rotate(226deg) brightness(96%) 
              contrast(91%);
    `}
    transition: filter 0.2s ease;
  }

  &::after {
    content: "";
    position: absolute;
    bottom: 0;
    width: ${({ active }) => (active ? "100%" : "0")};
    height: 2px;
    background: var(--color-primary);
    border-radius: 2px;
    transition: width 0.3s ease;
  }
`;

const MenuArea = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5em;
`;

const DropdownWrapper = styled.div`
  position: absolute;
  margin-top: 1em;
  right: 75px;
  z-index: 1000;
`;

// ---------------- Data Arrays ----------------
const menuItems = [
  { name: "Calendar", icon: CalendarIcon, href: "/dashboard/admin/calendar" },
  { name: "Bell", icon: BellIcon, href: "/dashboard/bell" },
];

const navItems = [
  { name: "Dashboard", icon: DashboardIcon, href: "/dashboard/admin/home" },
  { name: "Patients", icon: PatientsIcon, href: "/dashboard/admin/patients" },
  {
    name: "Appointments",
    icon: AppointmentsIcon,
    href: "/dashboard/admin/appointments",
  },
  { name: "Services", icon: ServicesIcon, href: "/dashboard/admin/services" },
  { name: "POS/Bill", icon: POSIcon, href: "/dashboard/admin/bill" },
];

// ---------------- Component ----------------
const DashboardNavbar = () => {
  const pathname = usePathname();
  const [showSettings, setShowSettings] = useState(false);
  const [showBankDetails, setShowBankDetails] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { clinic } = useSelector((state: RootState) => state.clinic);

  // Determine active nav
  const activeHref = navItems
    .map((i) => i.href)
    .filter((h) => pathname === h || pathname.startsWith(`${h}/`))
    .sort((a, b) => b.length - a.length)[0];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setShowSettings(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleOpenBankDetails = () => {
    setShowSettings(false); // Close AccountSettings modal
    setShowBankDetails(true); // Open BankDetails modal
  };

  const handleCloseBankDetails = () => {
    setShowBankDetails(false);
  };

  const handleSaveBankDetails = async (formData: BankDetailsFormData) => {
    if (!clinic?.data?.id) {
      toast.error("Clinic ID not found. Cannot save bank details.");
      return;
    }

    try {
      const payload = {
        bankName: formData.bankName,
        accountNumber: formData.bankAccountNumber,
        holderName: formData.bankHolderName,
        branchAddress: formData.branchAddress,
        clinicId: clinic.data.id,
        qrImage: formData.qrImage, // This is already base64 from BankDetailsModal
      };

      await createBankAccount(payload);
      toast.success("Bank details saved successfully!");
      handleCloseBankDetails(); // Close modal and reset form
    } catch (error: any) {
      const errorMessage = error.response?.data?.data?.message || error.response?.data?.message || error.message || "Failed to save bank details.";
      console.error("Failed to save bank details:", errorMessage, error);
      toast.error(errorMessage);
    }
  };

  return (
    <Wrapper>
      <MainText>
        <HighlightText> One </HighlightText>Clinic.
      </MainText>

      <NavLinks>
        {navItems.map((item) => {
          const isActive = item.href === activeHref;
          return (
            <Link key={item.name} href={item.href}>
              <NavLink active={isActive}>
                <Image src={item.icon} alt={item.name} width={20} height={20} />
                <span>{item.name}</span>
              </NavLink>
            </Link>
          );
        })}
      </NavLinks>

      <MenuArea>
        <LinkContainer>
          {menuItems.map((item) => (
            <Link key={item.name} href={item.href}>
              <NavLink>
                <Image src={item.icon} alt={item.name} width={24} height={24} />
              </NavLink>
            </Link>
          ))}
          {clinic?.data?.clinicLogo ? (
            <img
              src={clinic?.data?.clinicLogo}
              alt="Clinic Logo"
              style={{
                width: "24px", // make width & height equal
                height: "24px",
                borderRadius: "50%", // perfectly round
                objectFit: "cover", // fill the circle
              }}
            />
          ) : null}
        </LinkContainer>

        <div ref={dropdownRef}>
          {/* Show clinic admin name/email from Redux */}
          <NameText onClick={() => setShowSettings((prev) => !prev)}>
            {truncateText(clinic?.data?.clinicName || "Account", 15)}
          </NameText>

          {showSettings && (
            <DropdownWrapper>
              <AccountSettings
                onCloseAccountSettings={() => setShowSettings(false)}
                onOpenBankDetails={handleOpenBankDetails}
              />
            </DropdownWrapper>
          )}
        </div>
      </MenuArea>

      <BankDetailsModal
        isOpen={showBankDetails}
        onClose={handleCloseBankDetails}
        onSubmit={handleSaveBankDetails}
      />
    </Wrapper>
  );
};

export default DashboardNavbar;
