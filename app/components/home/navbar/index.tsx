"use client";

import React, { useState } from "react";
import styled from "@emotion/styled";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { navItems } from "./nav-items";
import { IoClose } from "react-icons/io5";
import HomeNavButton from "./auth-nav-button";

// ====== Styled Components ======

const Navbar = styled.nav`
  width: 100%;
  background: white;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 9vh;

  @media (max-width: 768px) {
    height: 6vh;
  }
`;

const NavbarContent = styled.div`
  width: 90%;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.div`
  img {
    height: 40px;
  }
`;

const DesktopLinks = styled.ul`
  display: flex;
  list-style: none;
  gap: 2rem;
  margin: 0;
  padding: 0;

  @media (max-width: 768px) {
    display: none;
  }
`;

const DesktopLink = styled.li<{ active?: boolean }>`
  font-size: 1rem;
  color: ${(p) => (p.active ? "var(--primary-color)" : "#333")};
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: var(--primary-color);
  }
`;

const HomeNavButtonWrapper = styled.div`
  display: flex;
  gap: 1em;
  @media (max-width: 768px) {
    display: none;
  }
`;

const BookAppointmentButton = styled.button`
  background: var(--color-primary);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 500;

  &:hover {
    opacity: 0.9;
  }
`;

const Hamburger = styled.button<{ open: boolean }>`
  display: none;
  flex-direction: column;
  justify-content: space-around;
  width: 24px;
  height: 24px;
  background: transparent;
  border: none;
  cursor: pointer;

  @media (max-width: 768px) {
    display: flex;
  }

  span {
    width: 24px;
    height: 2px;
    background: black;
    transition: all 0.3s ease;
  }

  ${(props) =>
    props.open &&
    `
    span:nth-of-type(1) {
      transform: rotate(45deg) translate(5px, 5px);
    }
    span:nth-of-type(2) {
      opacity: 0;
    }
    span:nth-of-type(3) {
      transform: rotate(-45deg) translate(5px, -5px);
    }
  `}
`;

const MobileNavItems = styled(motion.div)`
  position: fixed;
  inset: 0;
  background: white;
  z-index: 150;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const MobileTopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.2rem 1rem;
`;

const MobileLinks = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
`;

const MobileUpContainer = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 2em;
`;

const MobileLink = styled.li<{ active?: boolean }>`
  padding: 1rem;
  text-align: center;
  font-size: var(--font-h4-size);
  color: ${(p) => (p.active ? "var(--primary-color)" : "#333")};
  background: transparent;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: rgba(241, 90, 36, 0.05);
  }
`;

const ApplyButton = styled(Link)`
  background: var(--primary-color);
  color: white;
  padding: 0.9rem;
  border-radius: 6px;
  text-align: center;
  font-size: 1rem;
  margin: 1rem;
  display: block;
  font-weight: 500;
`;

const MobileButtonContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1em;
  margin: 1rem;
`;

// ====== Animations ======

const navVariants: Variants = {
  hidden: { x: "100%" },
  visible: {
    x: 0,
    transition: { duration: 0.25, ease: "easeOut" },
  },
  exit: {
    x: "100%",
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

const handleScroll = (
  e: React.MouseEvent<HTMLAnchorElement | HTMLLIElement>,
  path: string
): void => {
  e.preventDefault();
  const targetId = path.replace("#", "");
  const element = document.getElementById(targetId);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

interface HomeNavbarProps {
  onBookAppointmentClick: () => void;
}

// ====== Component ======

const HomeNavbar: React.FC<HomeNavbarProps> = ({ onBookAppointmentClick }) => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Navbar>
      <NavbarContent>
        <Logo>Logo</Logo>

        {/* Desktop Links */}
      <DesktopLinks>
  {navItems.map((item) => (
    <DesktopLink
      key={item.id}
      active={pathname === item.path}
      onClick={(e) => handleScroll(e, item.path)}
    >
      <a href={item.path}>{item.label}</a>
    </DesktopLink>
  ))}
</DesktopLinks>

        {/* Desktop Get Started button */}
        <HomeNavButtonWrapper>
          <BookAppointmentButton onClick={onBookAppointmentClick}>
            Book Appointment
          </BookAppointmentButton>
          <HomeNavButton>
            <Link href="/register">Get Started</Link>
          </HomeNavButton>
        </HomeNavButtonWrapper>

        {/* Mobile menu toggle */}
        <Hamburger open={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span />
          <span />
          <span />
        </Hamburger>
      </NavbarContent>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <MobileNavItems
            key="mobile-menu"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={navVariants}
          >
            <MobileUpContainer>
              <MobileTopBar>
                <Logo>Logo</Logo>
                <IoClose size={28} onClick={() => setMenuOpen(false)} />
              </MobileTopBar>
<MobileLinks>
  {navItems.map((item) => (
    <MobileLink
      key={item.id}
      active={pathname === item.path}
      onClick={(e) => {
        handleScroll(e, item.path);
        setMenuOpen(false);
      }}
    >
      <a href={item.path}>{item.label}</a>
    </MobileLink>
  ))}
</MobileLinks>

            </MobileUpContainer>

            <MobileButtonContainer>
              <BookAppointmentButton onClick={onBookAppointmentClick}>
                Book Appointment
              </BookAppointmentButton>
              <ApplyButton href="/register">Get Started</ApplyButton>
            </MobileButtonContainer>
          </MobileNavItems>
        )}
      </AnimatePresence>
    </Navbar>
  );
};

export default HomeNavbar;

