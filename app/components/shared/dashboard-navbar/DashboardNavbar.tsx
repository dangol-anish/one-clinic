"use client";

import React, { useEffect, useRef, useState } from "react";
import styled from "@emotion/styled";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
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

const Wrapper = styled.nav`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  position: relative; /* <--- ADD THIS */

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
`;

const NameText = styled.div`
  font-size: 16px;
  font-weight: 400;
`;

const NavLink = styled.div<{ active?: boolean }>`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 0.3em;
  position: relative;
  padding-bottom: 4px; /* space for underline */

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
      filter: brightness(0) saturate(100%) invert(42%) sepia(21%) saturate(1226%) hue-rotate(226deg) brightness(96%) contrast(91%);
    `}
    transition: filter 0.2s ease;
  }

  /* underline effect */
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
  gap: 1em;
`;

const DropdownWrapper = styled.div`
  position: absolute;
  margin-top: 1em;
  right: 75px; /* same padding as navbar */

  z-index: 1000;
`;

const menuItems = [
  { name: "Calendar", icon: CalendarIcon, href: "/dashboard/calendar" },
  { name: "Bell", icon: BellIcon, href: "/dashboard/bell" },
  { name: "Hospital", icon: HospitalIcon, href: "/dashboard/hospital" },
];

const navItems = [
  { name: "Dashboard", icon: DashboardIcon, href: "/dashboard/admin" },
  { name: "Patients", icon: PatientsIcon, href: "/dashboard/patients" },
  {
    name: "Appointments",
    icon: AppointmentsIcon,
    href: "/dashboard/appointments",
  },
  { name: "Services", icon: ServicesIcon, href: "/dashboard/services" },
  { name: "POS/Bill", icon: POSIcon, href: "/dashboard/pos" },
];

const DashboardNavbar = () => {
  const pathname = usePathname();
  const [showSettings, setShowSettings] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // close when clicking outside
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

  return (
    <Wrapper>
      <MainText>
        <HighlightText> One </HighlightText>Clinic.
      </MainText>

      <NavLinks>
        {navItems.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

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
          {menuItems.map((item) => {
            return (
              <Link key={item.name} href={item.href}>
                <NavLink>
                  <Image
                    src={item.icon}
                    alt={item.name}
                    width={24}
                    height={24}
                  />
                </NavLink>
              </Link>
            );
          })}
        </LinkContainer>

        {/* Name Click Dropdown */}
        <div ref={dropdownRef}>
          <NameText onClick={() => setShowSettings((prev) => !prev)}>
            One Clinic Admin
          </NameText>
          {showSettings && (
            <DropdownWrapper>
              <AccountSettings />
            </DropdownWrapper>
          )}
        </div>
      </MenuArea>
    </Wrapper>
  );
};

export default DashboardNavbar;
