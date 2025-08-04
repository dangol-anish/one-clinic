"use client";

import React, { useState } from "react";
import Link from "next/link";
import styled from "@emotion/styled";
import { IoChevronDown } from "react-icons/io5";
// import { shouldForwardProp } from "@emotion/react";

const NavContainer = styled.nav`
  background: #d6cee333;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  margin: 2rem auto 1rem;
  width: 80%;
  padding: 1rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Logo = styled.div`
  font-size: 48px;
  font-weight: bold;
  color: #000000;
`;

const NavLinks = styled.div`
  display: none;
  align-items: center;
  gap: 2rem;

  @media (min-width: 768px) {
    display: flex;
  }
`;

const NavLink = styled(Link)`
  color: #342945;
  text-decoration: none;
  transition: color 0.3s ease;

  &:hover {
    color: #7c3aed;
  }
`;

const ServicesDropdown = styled.div`
  position: relative;
`;

const ServicesButton = styled.button`
  color: #342945;
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: color 0.3s ease;

  &:hover {
    color: #7c3aed;
  }
`;

const DropdownIcon = styled(IoChevronDown, {
  shouldForwardProp: (prop) => prop !== "isOpen",
})<{ isOpen: boolean }>`
  margin-left: 0.25rem;
  width: 1rem;
  height: 1rem;
  transition: transform 0.3s ease;
  transform: ${({ isOpen }) => (isOpen ? "rotate(180deg)" : "rotate(0deg)")};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const DropdownMenu = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 0.5rem;
  width: 12rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  padding: 0.5rem 0;
  z-index: 50;
`;

const DropdownLink = styled(Link)`
  display: block;
  padding: 0.5rem 1rem;
  color: #374151;
  text-decoration: none;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #faf5ff;
  }
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
`;

const ContactInfo = styled.div`
  display: none;
  flex-direction: column;
  align-items: flex-start;

  @media (min-width: 1024px) {
    display: flex;
  }
`;

const CallText = styled.span`
  color: #6b7280;
  font-size: 0.875rem;
`;

const PhoneNumber = styled.span`
  color: #374151;
  font-weight: 500;
`;

const BookButton = styled.button`
  background: linear-gradient(90deg, #7c61a5 0%, #cfb4f9 100%);
  color: white;
  border-radius: 20px;
  padding: 10px 16px;
  font-weight: 500;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(107, 70, 193, 0.3);
  }
`;

export default function Navbar() {
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  return (
    <NavContainer>
      <Logo>Logo.</Logo>

      <NavLinks>
        <NavLink href="/">Home</NavLink>

        <ServicesDropdown>
          <ServicesButton onClick={() => setIsServicesOpen(!isServicesOpen)}>
            Services
            <DropdownIcon isOpen={isServicesOpen} />
          </ServicesButton>

          {isServicesOpen && (
            <DropdownMenu>
              <DropdownLink href="/services/dermatology">
                Dermatology
              </DropdownLink>
              <DropdownLink href="/services/cosmetics">Cosmetics</DropdownLink>
              <DropdownLink href="/services/hair">Hair Care</DropdownLink>
            </DropdownMenu>
          )}
        </ServicesDropdown>

        <NavLink href="/about">About Us</NavLink>
        <NavLink href="/doctors">Doctors</NavLink>
        <NavLink href="/contact">Contact Us</NavLink>
      </NavLinks>

      <RightSection>
        <ContactInfo>
          <CallText>Call Now</CallText>
          <PhoneNumber>+977 9876543212</PhoneNumber>
        </ContactInfo>

        <BookButton>Book Appointment</BookButton>
      </RightSection>
    </NavContainer>
  );
}
