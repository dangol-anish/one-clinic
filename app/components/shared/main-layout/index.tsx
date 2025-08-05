"use client";

import React from "react";
import styled from "@emotion/styled";
import { motion } from "framer-motion";
import Navbar from "../navbar";
import { AnimationProvider } from "../animation-context";

interface MainLayoutProps {
  children: React.ReactNode;
}

const LayoutContainer = styled(motion.div)`
  background: linear-gradient(45deg, #fff8f1 0%, #fff8f1 60%, #ffffff 100%);
  position: relative;
  min-height: 100vh;
  overflow-x: hidden; /* prevents horizontal scroll, but allows vertical */

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 0; /* Make sure it's behind content */
    background-image: radial-gradient(
        circle at 20% 30%,
        rgba(167, 139, 250, 0.1) 2px,
        transparent 2px
      ),
      radial-gradient(
        circle at 80% 20%,
        rgba(167, 139, 250, 0.08) 1px,
        transparent 1px
      ),
      radial-gradient(
        circle at 40% 70%,
        rgba(167, 139, 250, 0.06) 1.5px,
        transparent 1.5px
      ),
      radial-gradient(
        circle at 90% 80%,
        rgba(167, 139, 250, 0.1) 1px,
        transparent 1px
      );
    background-size: 100px 100px, 150px 150px, 200px 200px, 120px 120px;
    pointer-events: none;
  }

  > * {
    position: relative; /* ensures children render above the ::before */
    z-index: 1;
  }
`;

// Page animation variants
const pageVariants = {
  initial: {
    opacity: 0,
    y: 50,
  },
  animate: {
    opacity: 1,
    y: 0,
  },
  exit: {
    opacity: 0,
    y: -50,
  },
};

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <AnimationProvider>
      <LayoutContainer
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <Navbar />
        {children}
      </LayoutContainer>
    </AnimationProvider>
  );
}
