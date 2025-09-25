"use client";

import React, { ReactNode, useEffect, useState } from "react";
import DashboardNavbar from "@/app/components/shared/dashboard-navbar/DashboardNavbar";
import styled from "@emotion/styled";
import MobileWarning from "@/app/components/dashboard/admin/MobileWarning";
import MultiStepForm from "@/app/components/dashboard/dashboard-onboard/multi-step-form/MultiStepForm";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/app/store/store";
import { fetchMyClinic } from "@/app/store/slices/clinicSlice";
import Loader from "@/app/components/shared/loader/Loader";
import PrivateRoute from "@/app/components/shared/private-route/PrivateRoute";

interface DashboardLayoutProps {
  children: ReactNode;
}

const Wrapper = styled.div`
  display: none;

  @media (min-width: 768px) {
    display: flex;
    min-width: 100vw;
    min-height: 100vh;
    flex-direction: column;
    align-items: center;
  }
`;

const LoadingWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  font-size: 18px;
`;

  const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
    const dispatch = useDispatch<AppDispatch>();
    const { status, clinic } = useSelector((state: RootState) => state.clinic);
    const [showOnboardingModal, setShowOnboardingModal] = useState(false);

    console.log("DashboardLayout Render - Status:", status, "Clinic:", clinic);

    useEffect(() => {
      console.log("DashboardLayout useEffect triggered. Current status:", status);
      const fetchClinicStatus = async () => {
        if (status === "idle") {
          console.log("DashboardLayout: Dispatching fetchMyClinic...");
          try {
            const resultAction = await dispatch(fetchMyClinic());
            // @ts-ignore
            if (fetchMyClinic.fulfilled.match(resultAction)) {
              const clinicData = resultAction.payload?.data;
              const isOnboarded = clinicData !== null && clinicData !== undefined;
              console.log("DashboardLayout: fetchMyClinic fulfilled. clinicData:", clinicData, "isOnboarded:", isOnboarded);
              setShowOnboardingModal(!isOnboarded);
            } else {
              console.log("DashboardLayout: fetchMyClinic rejected or not fulfilled. Showing onboarding modal.");
              setShowOnboardingModal(true);
            }
          } catch (error) {
            console.error("DashboardLayout: Error during fetchMyClinic:", error);
            setShowOnboardingModal(true);
          }
        }
      };

      fetchClinicStatus();
    }, [dispatch, status]);
  const handleCloseModal = () => {
    setShowOnboardingModal(false);
  };

  if (status === "loading" && !showOnboardingModal) {
    return (
      <LoadingWrapper>
        <Loader />
      </LoadingWrapper>
    );
  }

  return (
    <>
      <PrivateRoute>
        <Wrapper>
          {showOnboardingModal && <MultiStepForm onClose={handleCloseModal} />}
          <DashboardNavbar />
          {children}
        </Wrapper>
        <MobileWarning />
      </PrivateRoute>
    </>
  );
};

export default DashboardLayout;
