"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-toastify";

import { RootState, AppDispatch } from "@/app/store/store";
import { patientLogin } from "@/app/store/slices/patientAuthSlice";
import { addPatient } from "@/app/services/patientService";

const MainLayout = dynamic(
  () => import("../../../components/shared/main-layout/MainLayout"),
  {
    ssr: false,
  }
);

import {
  HeroContainer,
  FeatureSection,
  PromoSection,
  SpecialistSection,
  TestimonialSection,
  PromoBannerSection,
  FAQSection,
} from "../../../components/shared";
import CTASection from "@/app/components/home-page/cta-container/cta-section/CTASection";
import FooterSection from "../../../components/home-page/footer-section/FooterSection";
import AppSection from "../../../components/home-page/app-container/app-section/AppSection";
import { MobileBottomBar } from "@/app/components/shared/sticky-bottom-bar/MobileBottomBar";
import HomeCallNow from "@/app/components/home/home-call-now/HomeCallNow";
import AddAppointmentModal from "../../../components/dashboard/patient/appointment/AddAppointmentModal";
import LoginModal from "@/app/components/shared/login-modal/LoginModal";
import NewPatientForm from "@/app/components/dashboard/patient/login/NewPatient";

export default function Home() {
  const [modalToShow, setModalToShow] = useState<
    "none" | "appointment" | "login" | "register"
  >("none");
  const [loginDataForRegistration, setLoginDataForRegistration] = useState();

  const dispatch = useDispatch<AppDispatch>();
  const { patient } = useSelector((state: RootState) => state.patientAuth);
  const { selectedService } = useSelector(
    (state: RootState) => state.appointmentBooking
  );

  // Effect to handle post-login logic
  useEffect(() => {
    // If a patient just logged in AND a service was selected,
    // it means we were in a booking flow.
    if (patient && selectedService) {
      // If the login or register modal was open, close it and open the appointment modal.
      if (modalToShow === "login" || modalToShow === "register") {
        setModalToShow("appointment");
      }
    }
  }, [patient, selectedService, modalToShow]);

  type HeadlinePart = {
    text: string;
    color: "softPeach" | "primaryDark";
  };

  // Example headline parts
  const headlineParts: HeadlinePart[] = [
    { text: "Our Specialized ", color: "softPeach" },
    { text: "Treatments", color: "primaryDark" },
  ];

  const description: string =
    "Lorem ipsum dolor sit amet consectetur. Platea sed in velit pellentesque sodales sodales semper. Tempor donec mattis at varius aliquam quis tortor.";

  return (
    <MainLayout onBookAppointmentClick={() => setModalToShow("appointment")}>
      <HeroContainer />
      <FeatureSection headlineParts={headlineParts} description={description} />
      <PromoSection />
      <SpecialistSection />
      <TestimonialSection />
      <PromoBannerSection />
      <FAQSection />
      <AppSection />
      <HomeCallNow />
      <CTASection />
      <FooterSection />
      <MobileBottomBar />

      <AddAppointmentModal
        isOpen={modalToShow === "appointment"}
        onClose={() => setModalToShow("none")}
        onLoginRequired={() => {
          setModalToShow("login"); // Switch from appointment to login
        }}
      />

      <LoginModal
        isOpen={modalToShow === "login"}
        onClose={() => setModalToShow("none")}
        onRegisterRequired={(data) => {
          setLoginDataForRegistration(data as any);
          setModalToShow("register"); // Switch from login to register
        }}
      />

      <NewPatientForm
        isOpen={modalToShow === "register"}
        onClose={() => setModalToShow("none")}
        initialData={loginDataForRegistration}
        onSubmit={async (data) => {
          // This is the logic that was previously in LoginModal.tsx
          const clinicId = Number(process.env.NEXT_PUBLIC_CLINIC_ID);
          const newData = { ...data, clinicId };
          try {
            await addPatient(newData);
            toast.success("Patient added successfully! Logging you in...");

            // Automatically log in the new patient
            if (loginDataForRegistration) {
              await dispatch(patientLogin(loginDataForRegistration)).unwrap();
              toast.success("Login successful!");
              // Explicitly switch back to the appointment modal
              setModalToShow("appointment");
            } else {
              setModalToShow("none"); // Or handle as needed
            }
          } catch (error: any) {
            toast.error(error.message || "Failed to add or log in patient");
          }
        }}
      />
    </MainLayout>
  );
}
