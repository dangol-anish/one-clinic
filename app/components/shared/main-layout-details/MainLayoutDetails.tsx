// app/components/shared/main-layout/index.tsx

"use client";

import React from "react";
import styled from "@emotion/styled";
import { motion } from "framer-motion";
import NavbarWhite from "../navbar/NavbarWhite";
import { AnimationProvider } from "../animation-context/AnimationContext";

interface MainLayoutProps {
  children: React.ReactNode;
}

const LayoutContainer = styled(motion.div)`
  position: relative;
  min-height: 100vh;
  overflow-x: hidden;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 0;

    pointer-events: none;
  }

  > * {
    position: relative;
    z-index: 1;
  }
`;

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

export default function MainLayoutDetails({ children }: MainLayoutProps) {
  return (
    <AnimationProvider>
      <LayoutContainer
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        {children}
      </LayoutContainer>
    </AnimationProvider>
  );
}
