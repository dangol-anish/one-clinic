// app/components/shared/main-layout/index.tsx

"use client";

import React, { useEffect } from "react";
import styled from "@emotion/styled";
import { motion } from "framer-motion";
import Navbar from "../navbar/Navbar";
import { AnimationProvider } from "../animation-context/AnimationContext";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/app/store/store";
import { checkAuthStatus } from "@/app/store/slices/patientAuthSlice";

interface MainLayoutProps {
  children: React.ReactNode;
}

const LayoutContainer = styled(motion.div)`
  background: linear-gradient(
    90deg,
    var(--banner-gradient-start) 0%,
    var(--banner-gradient-end) 100%
  );

  position: relative;
  min-height: 100vh;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 0;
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

const ContentWrapper = styled.div`
  position: relative;
  z-index: 1;
`;

export default function MainLayout({ children }: MainLayoutProps) {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(checkAuthStatus());
  }, [dispatch]);

  return (
    <AnimationProvider>
      <LayoutContainer
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <div style={{ position: "relative", zIndex: 2 }}>
          <Navbar />
        </div>
        <ContentWrapper>{children}</ContentWrapper>
      </LayoutContainer>
    </AnimationProvider>
  );
}
