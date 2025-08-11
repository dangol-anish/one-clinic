"use client";

import React, { useState } from "react";
import styled from "@emotion/styled";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { navItems } from "./nav-items";
import HomeNavButton from "./auth-nav-button";
// Styled components

const Navbar = styled.nav`
  color: var(--text);
  display: flex;
  width: 100%;
  background: white;
  justify-content: center;
  height: 9vh;
`;

const NavbarContent = styled.div`
  width: 80%;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 768px) {
    width: 90%;
    flex-wrap: wrap;
    gap: 10px;
  }
`;

const Logo = styled.div`
  font-size: 24px;

  @media (max-width: 480px) {
    font-size: 20px;
  }
`;


const DesktopNavItems = styled.ul`
  display: flex;
  list-style: none;
  padding: 0;
  margin: 0;
  gap: 1rem;
  justify-content: center;
  align-items: center;

  @media (max-width: 768px) {
    display: none;
  }
`;

const MobileNavItems = styled(motion.ul)`
  list-style: none;
  padding: 0;
  margin: 0;
  gap: 1.5rem;
  justify-content: center;
  align-items: center;

  flex-direction: column;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: white;
  padding-top: 80px;
  overflow-y: auto;
  z-index: 150;

  @media (min-width: 769px) {
    display: none;
  }

  @media (max-width: 480px) {
    padding-top: 70px;
    gap: 1rem;
  }
`;

// Prevent $active from being passed to the DOM with shouldForwardProp
const StyledLink = styled(Link, {
  shouldForwardProp: (prop) => prop !== "$active",
})<{ $active?: boolean }>`
  & > a {
    color: ${(props) => (props.$active ? "#7C61A5" : "inherit")};
    text-decoration: ${(props) => (props.$active ? "underline" : "none")};
    font-size: 14px;
    padding: 0 10px;
    display: block;

    @media (max-width: 768px) {
      font-size: 20px;
      padding: 12px 0;
      text-align: center;
    }

    @media (max-width: 480px) {
      font-size: 18px;
    }
  }
`;


const HomeNavButtonWrapper = styled.div`
  @media (max-width: 768px) {
    display: none;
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
  padding: 0;
  z-index: 200;

  span {
    width: 24px;
    height: 2px;
    background: var(--text);
    border-radius: 2px;
    transition: all 0.3s linear;
    position: relative;
    transform-origin: 1px;
  }

  ${(props) =>
    props.open
      ? `
    span:nth-of-type(1) {
      transform: rotate(45deg);
    }
    span:nth-of-type(2) {
      opacity: 0;
    }
    span:nth-of-type(3) {
      transform: rotate(-45deg);
    }
  `
      : ""}

  @media (max-width: 768px) {
    display: flex;
  }

  @media (max-width: 480px) {
    width: 20px;
    height: 20px;

    span {
      width: 20px;
      height: 2px;
    }
  }
`;


const navVariants: Variants = {
  hidden: { opacity: 0, y: -50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: "easeInOut" },
  },
  exit: {
    opacity: 0,
    y: -50,
    transition: { duration: 0.2, ease: "easeInOut" },
  },
};

const HomeNavbar: React.FC = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Navbar>
      <NavbarContent>
        <Logo>Logo</Logo>

        <DesktopNavItems>
          {navItems.map((item) => (
            <li key={item.id}>
              <StyledLink href={item.path} $active={pathname === item.path}>
                {item.label}
              </StyledLink>
            </li>
          ))}
        </DesktopNavItems>

        <Hamburger
          open={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          type="button"
        >
          <span />
          <span />
          <span />
        </Hamburger>

        <HomeNavButtonWrapper>
          <HomeNavButton onClick={() => console.log("Clicked!")}>
              <Link href="/register">
  Get Started
</Link>
          </HomeNavButton>
        </HomeNavButtonWrapper>
      </NavbarContent>

      <AnimatePresence>
        {menuOpen && (
          <MobileNavItems
            key="mobile-menu"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={navVariants}
          >
            {navItems.map((item) => (
              <li key={item.id}>
                <StyledLink
                  href={item.path}
                  $active={pathname === item.path}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </StyledLink>
              </li>
            ))}
          </MobileNavItems>
        )}
      </AnimatePresence>
    </Navbar>
  );
};

export default HomeNavbar;
