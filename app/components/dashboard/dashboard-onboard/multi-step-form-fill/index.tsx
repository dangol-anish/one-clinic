"use client";

import React, { useState } from "react";
import styled from "@emotion/styled";
import { useForm, Controller, SubmitHandler } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store/store";
import { setField } from "@/app/store/slices/clinicOnboardSlice";
import AuthInput from "@/app/components/auth/auth-inputs";
import AuthButtons from "../../../auth/auth-buttons/AuthButtons";
import Image from "next/image";
import DashboardButtons from "../../dashboard-button";

import {
  submitClinicOnboarding,
  resetClinic,
} from "@/app/store/slices/clinicSlice";
import { mapFormDataToAPIPayload } from "@/app/services/mapFormDataToAPIPayload";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

// import { FaCamera } from "react-icons/fa";
import { IoInformationCircleOutline } from "react-icons/io5";
import HomeButtons from "../../../home/home-button";

interface PlanBoxProps {
  selected: boolean;
}

const clinicIcons: Record<string, string> = {
  brain: "/auth/onboard/multi-option/brain.svg",
  cardio: "/auth/onboard/multi-option/cardio.svg",
  dental: "/auth/onboard/multi-option/dental.svg",
  derma: "/auth/onboard/multi-option/derma.svg",
  ent: "/auth/onboard/multi-option/ent.svg",
  eye: "/auth/onboard/multi-option/eye.svg",
  fertility: "/auth/onboard/multi-option/fertility.svg",
  gastro: "/auth/onboard/multi-option/gastro.svg",
  gyno: "/auth/onboard/multi-option/gyno.svg",
  homeo: "/auth/onboard/multi-option/homeo.svg",
  ortho: "/auth/onboard/multi-option/ortho.svg",
  other: "/auth/onboard/multi-option/other.svg",
};

const clinicTypeToIconKey: Record<string, string> = {
  Dental: "dental",
  Gynecology: "gyno",
  Cardiology: "cardio",
  Pediatrics: "ortho",
  ENT: "ent",
  Orthopedics: "ortho",
  Dermatology: "derma",
  Neurology: "brain",
  Oncology: "other",
  Psychiatry: "other",
  General: "other",
  Urology: "other",
};

const FormWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  font-size: 20px;
  align-items: center;
  justify-content: center;
  flex-grow: 1;
  position: relative;
`;

// const Section = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 12px;
//   width: 100%;
//   max-width: 500px;
//   margin: 0 auto;
//   padding: 0 16px;
// `;

// const StepTitle = styled.div`
//   font-size: 24px;
//   font-weight: 600;
// `;

const ProgressBarWrapper = styled.div`
  width: 100%;
  max-width: 600px; /* fixed max width so it doesn’t change per step */
  height: 8px;
  background: #e0e0e0;
  border-radius: 4px;
  overflow: hidden;
  margin: 0 auto 24px; /* center it */

  /* For smaller screens */
  @media (max-width: 480px) {
    max-width: 90%; /* take more width on mobile */
    height: 6px; /* slightly thinner */
    margin-bottom: 16px; /* tighter spacing */
  }
`;

const ProgressBarFill = styled.div<{ width: number }>`
  height: 100%;
  background: var(--primary-color);
  width: ${({ width }) => width}%;
  transition: width 0.4s ease-in-out; /* smooth animation */
`;

const clinicTypes = [
  "Dental",
  "Gynecology",
  "Cardiology",
  "Pediatrics",
  "ENT",
  "Orthopedics",
  "Dermatology",
  "Neurology",
  "Oncology",
  "Psychiatry",
  "General",
  "Urology",
];

interface FormValues {
  role: string;
  photo?: FileList;
  clinicName: string;
  clinicContact: string;
  address: string;
  clinicType: string[];
  domainOption: string;
  preferredDomain: string;
  size: string;
  primaryColor: string;
  secondaryColor: string;
  plan: string;
  appointmentExpectation: string;
}

const appointmentOptions = ["1-25", "25-50", "50-100", "100+"];

const roles = [
  {
    label: "I am a Clinic Owner",
    image: "/auth/onboard/hospital.svg",
  },
  {
    label: "I am a Medical Staff",
    image: "/auth/onboard/nurse.svg",
  },
  {
    label: "I am a Receptionist",
    image: "/auth/onboard/receptionist.svg",
  },
];

const OptionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;

  @media (min-width: 640px) {
    font-size: 16px;
    gap: 12px;

    width: 100%;
  }
`;

const OptionBox = styled.div<{ selected: boolean }>`
  position: relative;
  width: 100%; /* fill its grid cell */
  height: clamp(70px, 9vw, 100px);
  border-radius: 12px;
  cursor: pointer;
  user-select: none;
  text-align: center;
  font-weight: 500;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ selected }) =>
    selected ? "var(--foundation)" : "transparent"};
  box-shadow: ${({ selected }) => (selected ? "0 0 10px 2px #D6C9F9" : "none")};
  z-index: 1;
  border: ${({ selected }) =>
    selected ? "none" : "0.5px solid var(--border-color)"};

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 12px;
    padding: 2px;
    background: ${({ selected }) =>
      selected ? "var(--violet-linear)" : "transparent"};
    -webkit-mask: linear-gradient(#fff 0 0) content-box,
      linear-gradient(#fff 0 0);
    -webkit-mask-composite: destination-out;
    mask-composite: exclude;
    pointer-events: none;
    z-index: 0;
  }

  @media (min-width: 640px) {
    height: clamp(80px, 8vw, 90px);
    padding: 10px;
  }

  @media (min-width: 1024px) {
    height: clamp(90px, 7vw, 100px);
    padding: 12px;
  }
`;

const OptionBoxText = styled.div<{ selected: boolean }>`
  font-size: clamp(10px, 1.5vw, 10px);
  font-weight: 400;
  display: inline-block;
  ${({ selected }) =>
    selected &&
    `
    background: var(--violet-linear);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    color: transparent;
  `}

  @media (min-width: 640px) {
    font-size: clamp(10px, 1.5vw, 14px);
  }

  @media (min-width: 1024px) {
    font-size: clamp(12px, 1vw, 16px);
  }
`;

const MSFOne = styled.div`
  width: 90%;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 24px;
  flex-grow: 1;
  width: 100%;
  min-height: 100%;

  @media (min-width: 640px) {
    padding: 24px 28px;
    gap: 36px;
  }
`;

const AppointmentOptionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  width: 100%;

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (min-width: 1100px) {
    grid-template-columns: repeat(4, 1fr);
    width: 100%;
  }

  gap: 16px;
`;

const ImageContainer = styled.div`
  width: 120px;
  height: 120px;
  background: var(--foundation);
  border-radius: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const InformationText = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  /* Tablet styles */
  @media (min-width: 768px) {
    flex-direction: row; /* example: side-by-side layout on tablets */
    gap: 1rem;
  }

  /* Desktop styles */
  @media (min-width: 1024px) {
    width: 80%;
    gap: 2rem;
    padding: 1rem 2rem;
    display: flex;
    flex-direction: column;
  }
`;

export const InformationDescriptionTextLeft = styled.div`
  width: 100%;
  max-width: 560px; /* same as AuthInput/FormWrapper */
  font-size: 14px;
  text-align: left;
  padding-left: 4px;

  /* Tablet */
  @media (min-width: 768px) {
    max-width: 320px;
    font-size: 16px;
  }

  /* Desktop */
  @media (min-width: 1024px) {
    max-width: 560px;
    font-size: 16px;
  }
`;

const InformationDescriptionText = styled.div`
  font-size: 14px; /* mobile default */
  text-align: center;
  line-height: 1.5;

  /* Tablet */
  @media (min-width: 768px) {
    font-size: 16px;
  }

  /* Desktop */
  @media (min-width: 1024px) {
    font-size: 18px;
  }
`;

// Highlight text (inline, same scaling as description)
const InformationHighlightText = styled.span`
  display: inline;
  font-size: 14px; /* mobile default, matches description */
  text-align: center;
  color: var(--primary-color);

  /* Tablet */
  @media (min-width: 768px) {
    font-size: 16px;
  }

  /* Desktop */
  @media (min-width: 1024px) {
    font-size: 18px;
  }
`;
const TitleText = styled.div`
  font-size: 28px;
  font-weight: 600;
  text-align: left;
  width: 100%;

  @media (min-width: 640px) {
    font-size: 32px;
  }
`;

const TitleTextCenter = styled.div`
  font-size: 20px; /* base for smallest screens */
  font-weight: 600;
  text-align: center;
  width: 100%;

  @media (min-width: 640px) {
    /* sm */
    font-size: 24px;
  }

  @media (min-width: 768px) {
    /* md */
    font-size: 28px;
  }

  @media (min-width: 1024px) {
    /* lg */
    font-size: 32px;
  }

  @media (min-width: 1280px) {
    /* xl */
    font-size: 36px;
  }

  @media (min-width: 1536px) {
    /* 2xl */
    font-size: 40px;
  }
`;

const ButtonRow = styled.div`
  display: flex;
  align-items: center;

  width: 100%;
  gap: 1em;

  @media (max-width: 768px) {
    width: 100%;
    justify-content: center;
  }

  @media (max-width: 480px) {
    margin-top: 2em;
    width: 100%;
    gap: 0.8rem;
  }
`;

const PlansGrid = styled.div`
  display: flex;
  gap: 8px;

  height: 80%; // full height of parent
  overflow-x: auto; // enable horizontal scroll on mobile
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar {
    display: none;
  }

  @media (min-width: 768px) {
    overflow-x: visible; // remove scroll
    scroll-snap-type: none; // disable snap on desktop
  }
`;

const PlanBox = styled.div<PlanBoxProps>`
  flex: 0 0 80%; // mobile width
  scroll-snap-align: start;
  height: 100%;
  min-height: 300px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 16px;
  border-radius: 12px;
  cursor: pointer;
  background: ${({ selected }) => (selected ? "var(--foundation)" : "white")};
  border: ${({ selected }) =>
    selected
      ? "2px solid var(--primary-color)"
      : "1px solid var(--border-color)"};
  box-shadow: ${({ selected }) =>
    selected ? "0 0 10px rgba(0,0,0,0.1)" : "none"};
  transition: all 0.2s ease-in-out;

  @media (min-width: 768px) {
    flex: 1 1 0; // make all boxes equal width
    min-width: 0; // prevent overflow issues
  }
`;

const TitleTextHighlight = styled.div`
  display: inline;
  color: var(--highlight);
`;

const FormWrapperInner = styled.div`
  display: flex;
  flex-direction: column;

  width: 80vw; /* default to 90% width of parent */
  max-width: 500px; /* max width to avoid getting too wide on large screens */
  height: 70vh;
  max-height: 100vh; /* max height relative to viewport height */
  align-items: center;
  justify-content: space-between;

  margin: 0 auto; /* center horizontally */

  @media (min-width: 768px) {
    width: 100%;
    min-width: 55vw;
    min-height: 80vh;
  }

  @media (min-width: 1200px) {
    width: 90%;
    max-width: 100vw;
    max-height: 100vh;
  }
`;

const FormWrapperInnerBig = styled.div`
  display: flex;
  flex-direction: column;

  width: 85vw; /* default to 90% width of parent */
  max-width: 500px; /* max width to avoid getting too wide on large screens */
  height: 70vh;
  max-height: 100vh; /* max height relative to viewport height */
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin: 0 auto; /* center horizontally */

  @media (min-width: 768px) {
    width: 100%;
    min-width: 55vw;
    min-height: 90vh;
  }

  @media (min-width: 1200px) {
    width: 90%;
    max-width: 100vw;
    max-height: 100vh;
  }
`;

const FormWrapperInnerFinal = styled.div`
  display: flex;
  flex-direction: column;

  width: 100%;
  /* max width to avoid getting too wide on large screens */
  height: 80vh;
  max-height: 100vh; /* max height relative to viewport height */
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin: 0 auto; /* center horizontally */

  @media (min-width: 768px) {
    width: 100%;
    min-width: 55vw;
    min-height: 60vh;
  }
`;

const InformationBox = styled.div`
  width: 100%;
  max-width: 560px; /* same as inputs/buttons */
  margin: 16px auto; /* centers the box */
  background: #fffbf6;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start; /* keep text left-aligned inside the box */
  padding: 12px 16px; /* some inner spacing */

  /* Tablet */
  @media (min-width: 768px) {
    max-width: 320px;
  }

  /* Desktop */
  @media (min-width: 1024px) {
    max-width: 560px;
  }
`;

const InformationBoxTitle = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4px;
  font-size: 12px;

  @media (min-width: 768px) {
    font-size: 14px; /* tablet */
  }

  @media (min-width: 1024px) {
    font-size: 16px; /* desktop */
  }
`;

const InformationBoxTitleHighlight = styled.div`
  display: flex;
  justify-content: center;
  color: var(--highlight);
  align-items: center;
  gap: 4px;
  font-size: 12px;

  @media (min-width: 768px) {
    font-size: 14px;
  }

  @media (min-width: 1024px) {
    font-size: 16px;
  }
`;

const InformationBoxDescription = styled.div`
  font-size: 11px;

  @media (min-width: 768px) {
    font-size: 13px;
  }

  @media (min-width: 1024px) {
    font-size: 14px;
  }
`;

// const FormContent = styled.div`
//   background: beige;
//   height: 100%;
//   width: 100%;
// `;

// const OptionBoxResponsive = styled(OptionBox)`
//   width: 100%; /* ignore clamp for this section */
//   height: 80px;
// `;

// const FinalStep = styled(OptionBox)`
//   width: %; /* ignore clamp for this section */
//   height: 100%;
//   background: black;
// `;

const HeadingText = styled.div`
  display: flex;
  flex-direction: column;
  text-align: left;
  justify-content: flex-start;
  align-items: flex-start;

  /* Make sure it stretches the full width available */
  align-self: stretch;
`;

const CongratulatoryMessage = styled.div`
  font-size: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex-grow: 1;
  gap: 32px;
`;

const CongratulatoryHeadingText = styled.div`
  font-size: 20px;
  font-weight: 600;
`;

const InputWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const CongratulatoryHeadingMessage = styled.div`
  font-size: 14px; /* mobile default */
  text-align: center;
  line-height: 1.5;
  color: var(--text-secondary);

  /* Tablet */
  @media (min-width: 768px) {
    font-size: 16px;
  }

  /* Desktop */
  @media (min-width: 1024px) {
    font-size: 18px;
  }
`;

const CongratulatoryMessageTextContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  text-align: center;
`;

const CongratulatoryMessageInnerContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  width: 90%;

  @media (min-width: 640px) {
    gap: 24px;
    width: 70%;
  }

  @media (min-width: 768px) {
    gap: 32px;
    width: 70%;
  }
`;

const CenteredInputWrapper = styled(InputWrapper)`
  max-width: 560px; /* same width as AuthInput/AuthButton */
  margin: 0 auto;
`;

const WelcomeText = styled.div``;

interface MultiStepFormStepsProps {
  closeModal: () => void;
  onComplete: () => void;
}

const MultiStepFormSteps: React.FC<MultiStepFormStepsProps> = ({
  closeModal,
  onComplete,
}) => {
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  const reduxData = useSelector((state: RootState) => state.clinicOnboarding);
  const [step, setStep] = useState(1);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const clinicState = useSelector((state: RootState) => state.clinic);

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      role: reduxData.role || "",
      photo: undefined, // ADD THIS LINE
      clinicName: reduxData.clinicName || "",
      clinicContact: reduxData.clinicContact || "",
      address: reduxData.address || "",
      clinicType: Array.isArray(reduxData.clinicType)
        ? reduxData.clinicType
        : [],
      domainOption: reduxData.domainOption || "",
      preferredDomain: reduxData.preferredDomain || "",
      size: reduxData.size || "",
      primaryColor: reduxData.primaryColor || "",
      secondaryColor: reduxData.secondaryColor || "",
      plan: reduxData.plan || "",
      appointmentExpectation: reduxData.appointmentExpectation || "",
    },
  });

  React.useEffect(() => {
    const subscription = watch((value) => {
      Object.entries(value).forEach(([key, val]) => {
        dispatch(setField({ field: key as keyof FormValues, value: val }));
      });
    });
    return () => subscription.unsubscribe();
  }, [watch, dispatch]);

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    if (step < 6) {
      setStep((prev) => prev + 1);
    } else {
      // Final step submission
      try {
        // Convert form data and photo to Base64
        const apiPayload = await mapFormDataToAPIPayload(data);

        console.log("Submitting payload:", apiPayload);

        await dispatch(submitClinicOnboarding(apiPayload)).unwrap();

        toast.success("Clinic setup completed successfully!");
        setStep((prev) => prev + 1);

        onComplete();
      } catch (err: any) {
        toast.error(err?.message || "Setup failed. Please try again.");
      }
    }
  };

  // const onPhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  //   const file = event.target.files?.[0];
  //   if (file) {
  //     const reader = new FileReader();
  //     reader.onloadend = () => {
  //       setPhotoPreview(reader.result as string); // store image URL in state
  //     };
  //     reader.readAsDataURL(file); // converts file to URL
  //   }
  // };

  const totalSteps = 5;
  const getProgress = (currentStep: number) => {
    if (currentStep < 2) return 0;
    return ((currentStep - 2) / (totalSteps - 1)) * 100;
  };

  return (
    <FormWrapper>
      {/* Back button shows from step 2 onward */}
      {/* {step > 1 ||
        (step < 7 && (
          <button
            type="button"
            onClick={goBack}
            style={{
              position: "absolute",
              top: -10,
              left: -10,
              cursor: "pointer",
              zIndex: 999,
            }}
          >
            <Image
              src="/auth/onboard/back-button.svg"
              alt="Back"
              width={32}
              height={32}
              priority
            />
          </button>
        ))} */}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {step === 1 && (
          <>
            {/* <TitleText>
              <TitleTextHighlight>One</TitleTextHighlight> Clinic.
            </TitleText> */}
            <MSFOne>
              <Controller
                name="role"
                control={control}
                rules={{ required: "Please select a role" }}
                render={({ field }) => (
                  <OptionsGrid>
                    {roles.map(({ label, image }) => (
                      <OptionBox
                        key={label}
                        selected={field.value === label}
                        onClick={() => field.onChange(label)}
                      >
                        <Image
                          src={image}
                          alt={label}
                          width={32}
                          height={32}
                          style={{ marginRight: 8 }}
                        />
                        <OptionBoxText selected={field.value === label}>
                          {label}
                        </OptionBoxText>
                      </OptionBox>
                    ))}
                  </OptionsGrid>
                )}
              />
              <ImageContainer>
                <Image
                  src="/auth/onboard/hospital-fill.svg"
                  alt="Hospital Fill Icon"
                  width={40}
                  height={40}
                />
              </ImageContainer>
              <InformationText>
                <TitleTextCenter>
                  Hey Inflancer, Let’s make your clinic digital!
                </TitleTextCenter>
                <InformationDescriptionText>
                  From{" "}
                  <InformationHighlightText>
                    appointments
                  </InformationHighlightText>{" "}
                  to{" "}
                  <InformationHighlightText>lab tests</InformationHighlightText>
                  , manage doctors, streamline services, and coordinate your
                  team—
                  <InformationHighlightText>
                    all in one smart platform.
                  </InformationHighlightText>
                </InformationDescriptionText>
              </InformationText>
              <DashboardButtons text="Next" type="submit" />
            </MSFOne>
          </>
        )}

        {step === 2 && (
          <FormWrapperInner>
            <TitleTextCenter>Complete your profile setup</TitleTextCenter>
            {step >= 2 && (
              <ProgressBarWrapper>
                <ProgressBarFill width={getProgress(step)} />
              </ProgressBarWrapper>
            )}

            {/* Photo upload container */}
            <div
              style={{
                position: "relative",
                width: "clamp(100px, 20vw, 150px)", // scales with viewport
                height: "clamp(100px, 20vw, 150px)",
              }}
            >
              {/* Photo upload container - FIXED VERSION */}
              <Controller
                name="photo"
                control={control}
                render={({ field }) => (
                  <div
                    style={{
                      position: "relative",
                      width: "clamp(100px, 20vw, 150px)",
                      height: "clamp(100px, 20vw, 150px)",
                    }}
                  >
                    {/* Circle with uploaded photo */}
                    <div
                      style={{
                        width: "100%",
                        height: "100%",
                        borderRadius: "50%",
                        backgroundColor: "var(--foundation)",
                        color: "var(--light-purple)",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        fontWeight: "600",
                        fontSize: "clamp(16px, 1.5vw, 24px)",
                        cursor: "pointer",
                        userSelect: "none",
                        overflow: "hidden",
                      }}
                      onClick={() =>
                        document.getElementById("photoUploadInput")?.click()
                      }
                    >
                      {photoPreview ? (
                        <Image
                          src={photoPreview}
                          alt="Uploaded"
                          fill
                          style={{ objectFit: "cover" }}
                        />
                      ) : (
                        "Upload photo"
                      )}

                      <input
                        type="file"
                        id="photoUploadInput"
                        accept="image/*"
                        style={{ display: "none" }}
                        onChange={(event) => {
                          const file = event.target.files?.[0];
                          if (file) {
                            // Update form field
                            const fileList = event.target.files;
                            field.onChange(fileList);

                            // Update preview
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              setPhotoPreview(reader.result as string);
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </div>

                    {/* Camera icon on top */}
                    <Image
                      src="/auth/onboard/camera.svg"
                      width={30}
                      height={30}
                      alt="Camera"
                      style={{
                        position: "absolute",
                        bottom: "5%",
                        right: "10%",
                        zIndex: 10,
                        backgroundColor: "var(--foundation)",
                        borderRadius: "50%",
                        padding: "clamp(4px, 1vw, 8px)",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                        cursor: "pointer",
                      }}
                      onClick={() =>
                        document.getElementById("photoUploadInput")?.click()
                      }
                    />
                  </div>
                )}
              />
              {/* Camera icon on top */}
            </div>

            {/* Form fields */}
            <InputWrapper>
              <InformationDescriptionTextLeft>
                Clinic Name
              </InformationDescriptionTextLeft>
              <Controller
                name="clinicName"
                control={control}
                rules={{ required: "Clinic name is required" }}
                render={({ field }) => (
                  <AuthInput
                    placeholder="Clinic Name"
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
            </InputWrapper>

            <InputWrapper>
              <InformationDescriptionTextLeft>
                Clinic Contact Number
              </InformationDescriptionTextLeft>
              <Controller
                name="clinicContact"
                control={control}
                rules={{ required: "Contact number is required" }}
                render={({ field }) => (
                  <AuthInput
                    placeholder="Clinic Contact Number"
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
            </InputWrapper>

            <InputWrapper>
              <InformationDescriptionTextLeft>
                Address
              </InformationDescriptionTextLeft>
              <Controller
                name="address"
                control={control}
                rules={{ required: "Address is required" }}
                render={({ field }) => (
                  <AuthInput
                    placeholder="Address"
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
            </InputWrapper>
            <AuthButtons text="Next" type="submit" />
          </FormWrapperInner>
        )}

        {step === 3 && (
          <>
            <FormWrapperInnerBig>
              <TitleTextCenter>What clinic do you run?</TitleTextCenter>
              {step >= 2 && (
                <ProgressBarWrapper>
                  <ProgressBarFill width={getProgress(step)} />
                </ProgressBarWrapper>
              )}
              <Controller
                name="clinicType"
                control={control}
                rules={{ required: "Please select at least one clinic type" }}
                render={({ field }) => {
                  const selectedTypes = field.value || []; // array
                  const toggleType = (type: string) => {
                    if (selectedTypes.includes(type)) {
                      field.onChange(selectedTypes.filter((t) => t !== type));
                    } else {
                      field.onChange([...selectedTypes, type]);
                    }
                  };

                  return (
                    <div
                      style={{
                        width: "100%",
                        display: "flex",
                        justifyContent: "center",
                      }}
                    >
                      <OptionsGrid>
                        {clinicTypes.map((type) => (
                          <OptionBox
                            key={type}
                            selected={selectedTypes.includes(type)}
                            onClick={() => toggleType(type)}
                          >
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                              }}
                            >
                              <Image
                                src={clinicIcons[clinicTypeToIconKey[type]]}
                                alt={`${type} icon`}
                                width={18}
                                height={18}
                              />
                              <OptionBoxText
                                selected={selectedTypes.includes(type)}
                              >
                                {type}
                              </OptionBoxText>
                            </div>
                          </OptionBox>
                        ))}
                      </OptionsGrid>
                    </div>
                  );
                }}
              />

              <AuthButtons text="Next" type="submit" />
            </FormWrapperInnerBig>
          </>
        )}

        {step === 4 && (
          <>
            <FormWrapperInner>
              <TitleTextCenter>Setup Domain</TitleTextCenter>
              {step >= 2 && (
                <ProgressBarWrapper>
                  <ProgressBarFill width={getProgress(step)} />
                </ProgressBarWrapper>
              )}
              <Controller
                name="domainOption"
                control={control}
                rules={{ required: "Please select a domain option" }}
                render={({ field }) => (
                  <OptionsGrid>
                    {[
                      "I have my own domain",
                      "I want to register domain",
                      "I want to use sub-domain",
                    ].map((option) => (
                      <OptionBox
                        key={option}
                        selected={field.value === option}
                        onClick={() => field.onChange(option)}
                      >
                        <Image
                          src="/auth/onboard/domain.svg"
                          alt="Back"
                          width={32}
                          height={32}
                          priority
                        />
                        <OptionBoxText selected={field.value === option}>
                          {option}
                        </OptionBoxText>
                      </OptionBox>
                    ))}
                  </OptionsGrid>
                )}
              />
              {errors.domainOption && (
                <p style={{ color: "red" }}>{errors.domainOption.message}</p>
              )}

              <InputWrapper>
                <InformationDescriptionTextLeft>
                  Your Preferred Domain
                </InformationDescriptionTextLeft>

                <Controller
                  name="preferredDomain"
                  control={control}
                  rules={{
                    required:
                      watch("domainOption") === "Enter my own domain"
                        ? "Please enter your preferred domain"
                        : false,
                  }}
                  render={({ field }) => (
                    <AuthInput
                      placeholder="Preferred Domain"
                      value={field.value}
                      onChange={field.onChange}
                    />
                  )}
                />
              </InputWrapper>

              <InformationBox>
                <InformationBoxTitle>
                  <IoInformationCircleOutline />
                  Add a record with IP
                  <InformationBoxTitleHighlight>
                    192.168.1.1
                  </InformationBoxTitleHighlight>
                  in your domain
                </InformationBoxTitle>
                <InformationBoxDescription>
                  It will take around some time for IP Propagation
                </InformationBoxDescription>
              </InformationBox>

              <AuthButtons text="Next" type="submit" />
            </FormWrapperInner>
          </>
        )}

        {step === 5 && (
          <FormWrapperInner>
            <TitleTextCenter>Personalize your clinic</TitleTextCenter>
            {step >= 2 && (
              <ProgressBarWrapper>
                <ProgressBarFill width={getProgress(step)} />
              </ProgressBarWrapper>
            )}

            {/* Appointment Expectation */}
            <InformationDescriptionTextLeft>
              Expectation of appointment per month
            </InformationDescriptionTextLeft>
            <Controller
              name="appointmentExpectation"
              control={control}
              rules={{ required: "Please select an option" }}
              render={({ field }) => (
                <AppointmentOptionsGrid>
                  {appointmentOptions.map((opt) => (
                    <OptionBox
                      key={opt}
                      selected={field.value === opt}
                      onClick={() => field.onChange(opt)}
                    >
                      {opt}
                    </OptionBox>
                  ))}
                </AppointmentOptionsGrid>
              )}
            />
            {errors.appointmentExpectation && (
              <p style={{ color: "red" }}>
                {errors.appointmentExpectation.message}
              </p>
            )}

            {/* Primary Color */}
            <CenteredInputWrapper>
              <InformationDescriptionTextLeft>
                Choose your primary color
              </InformationDescriptionTextLeft>
              <Controller
                name="primaryColor"
                control={control}
                rules={{ required: "Primary color is required" }}
                render={({ field }) => (
                  <div style={{ position: "relative", width: "100%" }}>
                    <AuthInput
                      placeholder="Primary Color"
                      value={field.value}
                      onChange={field.onChange}
                    />
                    <input
                      type="color"
                      value={field.value || "#000000"}
                      onChange={(e) => field.onChange(e.target.value)}
                      style={{
                        position: "absolute",
                        right: 8,
                        top: "50%",
                        transform: "translateY(-50%)",
                        border: "none",
                        background: "transparent",
                        cursor: "pointer",
                        height: 24,
                        width: 24,
                      }}
                    />
                  </div>
                )}
              />
              {errors.primaryColor && (
                <p style={{ color: "red" }}>{errors.primaryColor.message}</p>
              )}
            </CenteredInputWrapper>

            {/* Secondary Color */}
            <CenteredInputWrapper>
              <InformationDescriptionTextLeft>
                Choose your secondary color
              </InformationDescriptionTextLeft>
              <Controller
                name="secondaryColor"
                control={control}
                rules={{ required: "Secondary color is required" }}
                render={({ field }) => (
                  <div style={{ position: "relative", width: "100%" }}>
                    <AuthInput
                      placeholder="Secondary Color"
                      value={field.value}
                      onChange={field.onChange}
                    />
                    <input
                      type="color"
                      value={field.value || "#000000"}
                      onChange={(e) => field.onChange(e.target.value)}
                      style={{
                        position: "absolute",
                        right: 8,
                        top: "50%",
                        transform: "translateY(-50%)",
                        border: "none",
                        background: "transparent",
                        cursor: "pointer",
                        height: 24,
                        width: 24,
                      }}
                    />
                  </div>
                )}
              />
              {errors.secondaryColor && (
                <p style={{ color: "red" }}>{errors.secondaryColor.message}</p>
              )}
            </CenteredInputWrapper>

            {/* Next Button */}
            <AuthButtons text="Next" type="submit" />
          </FormWrapperInner>
        )}
        {step === 6 && (
          <FormWrapperInner>
            <TitleTextCenter>Choose your plan</TitleTextCenter>
            {step >= 2 && (
              <ProgressBarWrapper>
                <ProgressBarFill width={getProgress(step)} />
              </ProgressBarWrapper>
            )}

            <PlansGrid>
              {["Basic Plan", "Standard Plan", "Premium Plan"].map((plan) => (
                <PlanBox
                  key={plan}
                  selected={watch("plan") === plan}
                  onClick={() => setValue("plan", plan)} // select plan on box click
                >
                  <div style={{ flexGrow: 1 }}>
                    <h3
                      style={{
                        fontSize: "18px",
                        fontWeight: "600",
                        marginBottom: "8px",
                      }}
                    >
                      {plan}
                    </h3>
                    <p style={{ fontSize: "14px", color: "#555" }}>
                      This is some basic plan content. You can change this
                      later.
                    </p>
                  </div>

                  {/* Submit button */}
                  <AuthButtons
                    text={
                      clinicState.status === "loading"
                        ? "Setting up..."
                        : "Select & Continue"
                    }
                    type="button"
                    onClick={handleSubmit(async (data) => {
                      // Ensure the selected plan is in the form values
                      setValue("plan", plan);

                      // Call your original onSubmit function
                      await onSubmit(data);
                    })}
                  />

                  {clinicState.error && (
                    <div
                      style={{
                        color: "red",
                        textAlign: "center",
                        marginTop: "10px",
                      }}
                    >
                      {clinicState.error}
                    </div>
                  )}
                </PlanBox>
              ))}
            </PlansGrid>
          </FormWrapperInner>
        )}

        {step === 7 && (
          <>
            <FormWrapperInnerFinal>
              <HeadingText>
                <TitleText>
                  <TitleTextHighlight>One</TitleTextHighlight> Clinic!
                </TitleText>
                <WelcomeText>Welcome Inflancer!</WelcomeText>
              </HeadingText>
              <CongratulatoryMessage>
                <CongratulatoryMessageInnerContainer>
                  <CongratulatoryMessageTextContainer>
                    <Image
                      src="/auth/onboard/congratulations.svg"
                      alt="Congratulations"
                      width={100}
                      height={100}
                    />
                    <CongratulatoryHeadingText>
                      All Set Up
                    </CongratulatoryHeadingText>
                    <CongratulatoryHeadingMessage>
                      Your profile is successfully set up — start managing your
                      clinic with ease and confidence.
                    </CongratulatoryHeadingMessage>
                  </CongratulatoryMessageTextContainer>

                  <ButtonRow>
                    <HomeButtons text={"Visit Website"} />
                    <HomeButtons
                      variant="outline"
                      text="Go to Dashboard"
                      type="button"
                      onClick={(e) => {
                        e.preventDefault(); // stop form submission
                        e.stopPropagation(); // stop bubbling
                        closeModal();
                      }}
                    />
                  </ButtonRow>
                </CongratulatoryMessageInnerContainer>
              </CongratulatoryMessage>
            </FormWrapperInnerFinal>
          </>
        )}
      </form>
    </FormWrapper>
  );
};

export default MultiStepFormSteps;
