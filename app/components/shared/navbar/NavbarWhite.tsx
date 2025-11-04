"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import styled from "@emotion/styled";
import { motion } from "framer-motion";

import { IoChevronDown } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/app/store/store";
import { resetPatientAuth } from "@/app/store/slices/patientAuthSlice";
import LoginModal from "../login-modal/LoginModal";
import PatientAccountDropdown from "../patient-account-dropdown/PatientAccountDropdown";
// import { shouldForwardProp } from "@emotion/react";

const NavContainer = styled(motion.nav)`
  display: none; /* Hide by default */
  position: relative;
  z-index: 50;

  @media (min-width: 768px) {
    display: flex; /* Show only on medium+ screens */
    background: var(--nav-bg);
    backdrop-filter: blur(10px);
    border: 1px solid var(--nav-bg);
    border-radius: 16px;
    margin: 2rem auto 1rem;
    width: 80%;
    padding: 0 1.5rem;
    align-items: center;
    justify-content: space-between;
  }
`;

const Logo = styled(motion.div)`
  font-size: var(--font-h1-size);
  font-weight: var(--font-h1-weight);
  color: var(--text-primary);
`;

const NavLinks = styled(motion.div)`
  display: none;
  align-items: center;
  gap: 2rem;

  @media (min-width: 768px) {
    display: flex;
  }
`;

const NavLink = styled(motion(Link))`
  color: var;
  text-decoration: none;
  transition: color 0.3s ease;

  &:hover {
    color: var(--btn-hovered-primary-bg);
  }
`;

const ServicesDropdown = styled.div`
  position: relative;
`;

const ServicesButton = styled(motion.button)`
  color: var(--text-primary);
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: color 0.3s ease;

  &:hover {
    color: var(--hovered-primary-bg);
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

const DropdownMenu = styled(motion.div)`
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 0.5rem;
  width: 12rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 10px 25px var(--nav-bg);
  border: 1px solid var(--btn-outlined-border);
  padding: 0.5rem 0;
  z-index: 50;
`;

const DropdownLink = styled(Link)`
  display: block;
  padding: 0.5rem 1rem;
  color: var(--text-primary);
  text-decoration: none;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: var(--btn-hovered-primary-bg);
  }
`;

const RightSection = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  position: relative;
`;

const ContactInfo = styled(motion.div)`
  display: none;
  flex-direction: column;
  align-items: flex-start;

  @media (min-width: 1024px) {
    display: flex;
  }
`;

const CallText = styled.span`
  color: var(--text-primary);
  font-size: var(--font-body-size);
`;

const PhoneNumber = styled.span`
  color: var(--text-secondary);
  font-weight: var(--font-body-weight);
`;

const BookButton = styled(motion.button)`
  background: var(--btn-primary-bg);
  color: white;
  border-radius: 20px;
  padding: 10px 16px;
  font-weight: var(--font-body-weight);
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid var(--color-primary);

  &:hover {
    color: var(--color-primary);
    background: transparent;
    border: 1px solid var(--color-primary);
  }
`;

// Animation variants
const navVariants = {
  hidden: {
    opacity: 0,
    y: -50,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const logoVariants = {
  hidden: {
    opacity: 0,
    x: -30,
  },
  visible: {
    opacity: 1,
    x: 0,
  },
};

const navLinksVariants = {
  hidden: {
    opacity: 0,
    y: -20,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const rightSectionVariants = {
  hidden: {
    opacity: 0,
    x: 30,
  },
  visible: {
    opacity: 1,
    x: 0,
  },
};

const dropdownVariants = {
  hidden: {
    opacity: 0,
    y: -10,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
};

const ButtonContainer = styled.span`
  display: flex;
  gap: 0.5em;
`;

const BookButtonOutline = styled(motion.button)`
  color: var(--color-primary);
  border-radius: 20px;
  padding: 10px 16px;
  font-weight: var(--font-body-weight);
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid var(--color-primary);

  &:hover {
    color: white;
    background: var(--color-primary);
    border: 1px solid var(--color-primary);
  }
`;

const UserAvatarCircle = styled(motion.div)`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: white;
  color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
    transform: translateY(-1px);
  }
`;

interface NavbarWhiteProps {
  onBookAppointmentClick: () => void;
}

export default function NavbarWhite({ onBookAppointmentClick }: NavbarWhiteProps) {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showAccountDropdown, setShowAccountDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const dispatch = useDispatch<AppDispatch>();
  const {
    token: patientToken,
    patient,
    status: authStatus,
  } = useSelector((state: RootState) => state.patientAuth);

  const handleLoginClick = () => {
    setShowLoginModal(true);
  };

  const handleCloseLoginModal = () => {
    setShowLoginModal(false);
  };

  const handleLogout = () => {
    dispatch(resetPatientAuth());
    setShowAccountDropdown(false); // Close dropdown on logout
    // Optional: toast.info("Logged out successfully!");
  };

  const toggleAccountDropdown = () => {
    setShowAccountDropdown((prev) => !prev);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setShowAccountDropdown(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <NavContainer
      variants={navVariants}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.6 }}
    >
      <Logo
        variants={logoVariants}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        Logo.
      </Logo>

      <NavLinks
        variants={navLinksVariants}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <NavLink href="/home-page">Home</NavLink>

        <ServicesDropdown>
          <ServicesButton
            onClick={() => setIsServicesOpen(!isServicesOpen)}
            whileHover={{ scale: 1.05 }}
          >
            Services
            <DropdownIcon isOpen={isServicesOpen} />
          </ServicesButton>

          {isServicesOpen && (
            <DropdownMenu
              variants={dropdownVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              <DropdownLink href="/services/dermatology">
                Dermatology
              </DropdownLink>
              <DropdownLink href="/services/cosmetics">Cosmetics</DropdownLink>
              <DropdownLink href="/services/hair">Hair Care</DropdownLink>
            </DropdownMenu>
          )}
        </ServicesDropdown>

        <NavLink href="/about-us">About Us</NavLink>
        <NavLink href="/doctor">Doctors</NavLink>
        <NavLink href="/contact-us">Contact Us</NavLink>
      </NavLinks>

      <RightSection
        variants={rightSectionVariants}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.6, delay: 0.3 }}
        ref={dropdownRef} // Attach ref to RightSection for outside click detection
      >
        <ContactInfo>
          <CallText>Call Now</CallText>
          <PhoneNumber>
            {patient?.mobileNumber || " +977 9876543212"}
          </PhoneNumber>
        </ContactInfo>

        <ButtonContainer>
          <BookButton onClick={onBookAppointmentClick}>Book Appointment</BookButton>
          {authStatus === "loading" ? (
            <span>Loading...</span> // Or a spinner component
          ) : patientToken ? (
            // Render patient initials circle and dropdown
            <>
              <UserAvatarCircle onClick={toggleAccountDropdown}>
                {patient?.fullName
                  ? patient.fullName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()
                      .slice(0, 2)
                  : "NA"}
              </UserAvatarCircle>
              {showAccountDropdown && (
                <PatientAccountDropdown
                  isOpen={showAccountDropdown}
                  onClose={() => setShowAccountDropdown(false)}
                  onLogout={handleLogout}
                  patientData={patient}
                />
              )}
            </>
          ) : (
            // Render Login button
            <BookButtonOutline onClick={handleLoginClick}>
              Login
            </BookButtonOutline>
          )}
        </ButtonContainer>
      </RightSection>
      <LoginModal isOpen={showLoginModal} onClose={handleCloseLoginModal} />
    </NavContainer>
  );
}
