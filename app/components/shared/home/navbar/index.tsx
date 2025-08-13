"use client";

import React, { useState } from "react";
import styled from "@emotion/styled";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { navItems } from "./nav-items";
import { IoClose } from "react-icons/io5";

// ====== Styled Components ======

const Navbar = styled.nav`
  width: 100%;
  background: white;
  display: flex;
  justify-content: center;
  height: 9vh;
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
  background: ${(p) =>
    p.active ? "rgba(0,0,0,0.05)" : "transparent"};
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;

  &:hover {
    background: rgba(0, 0, 0, 0.05); /* gray background */
    color: var(--primary-color);     /* purple text */
  }

  a {
    color: inherit;
    text-decoration: none;
    display: block;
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
  border: 2px solid var(--primary-color);
  transition: background-color 0.3s ease-in-out, color 0.3s ease-in-out;

  &:hover {
    background: white; /* gray/white background */
    color: var(--primary-color); /* purple text */
  }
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

// ====== Component ======

const HomeNavbar: React.FC = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Navbar>
      <NavbarContent>
        <Logo>
        Logo
        </Logo>

        <Hamburger open={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span />
          <span />
          <span />
        </Hamburger>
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
                  onClick={() => setMenuOpen(false)}
                >
                  <Link href={item.path}>{item.label}</Link>
                </MobileLink>
              ))}
            </MobileLinks>
            </MobileUpContainer>
         

            <ApplyButton href="/register">Get Started</ApplyButton>
          </MobileNavItems>
        )}
      </AnimatePresence>
    </Navbar>
  );
};

export default HomeNavbar;
