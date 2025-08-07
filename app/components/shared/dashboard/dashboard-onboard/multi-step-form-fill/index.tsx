"use client";

import React, { useState } from "react";
import styled from "@emotion/styled";
import { useForm, Controller, SubmitHandler } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/app/store/store";
import { setField } from "../../../../../store/slices/clinicOnboardSlice";
import AuthInput from "../../../auth/auth-inputs";
import AuthButtons from "../../../auth/auth-buttons";
import Image from "next/image";
import DashboardButtons from "../../dashboard-button";
import { FaCamera } from "react-icons/fa";
import { IoInformationCircleOutline } from "react-icons/io5";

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
  height: 100%;
`;

const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  max-width: 500px;
  margin: 0 auto;
  padding: 0 16px;
`;

const StepTitle = styled.div`
  font-size: 24px;
  font-weight: 600;
`;

const ProgressBarWrapper = styled.div`
  width: 80%;
  background-color: #eee;
  border-radius: 8px;
  height: 10px;
  margin-bottom: 24px;
  overflow: hidden;

  @media (min-width: 640px) {
    width: 100%;
  }
`;

const ProgressBarFill = styled.div<{ width: number }>`
  height: 100%;
  background-color: var(--primary-color);
  width: ${({ width }) => width}%;
  transition: width 0.3s ease-in-out;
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
  clinicType: string;
  domainOption: string;
  preferredDomain: string;
  size: string;
  primaryColor: string;
  secondaryColor: string;
  plan: string;
}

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
  gap: 16px; /* optional spacing between items */
  font: 8px;
  @media (min-width: 640px) {
    font-size: 16px;
  }
`;

const OptionBox = styled.div<{ selected: boolean }>`
  position: relative;
  width: clamp(110px, 18vw, 230px);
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
    width: clamp(120px, 15vw, 220px);
    height: clamp(80px, 8vw, 90px);
    padding: 10px;
  }

  @media (min-width: 1024px) {
    width: clamp(140px, 12vw, 200px);
    height: clamp(90px, 7vw, 100px);
    padding: 12px;
  }
`;

const OptionBoxLong = styled.div<{ selected: boolean }>`
  position: relative;
  width: clamp(110px, 18vw, 230px);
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
    width: clamp(120px, 15vw, 220px);
    height: clamp(80px, 8vw, 90px);
    padding: 10px;
  }

  @media (min-width: 1024px) {
    width: clamp(150px, 12vw, 200px);
    height: clamp(90px, 7vw, 100px);
    padding: 12px;
  }
`;

const OptionBoxText = styled.div<{ selected: boolean }>`
  font-size: clamp(12px, 2vw, 12px);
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
    padding: 48px 28px;
    gap: 36px;
  }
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
  width: 70%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const InformationTitleText = styled.div`
  font-size: 28px;
  text-align: center;
  font-weight: 600;
`;

const InformationDescriptionText = styled.div`
  font-size: 14px;
  text-align: center;
`;

const InformationDescriptionTextLeft = styled.div`
  width: 100%;
  font-size: 14px;
  text-align: left;
  padding-left: 4px;
`;

const InformationHighlightText = styled.div`
  display: inline;
  font-size: 14px;
  text-align: center;
  color: var(--primary-color);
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
  font-size: 28px;
  font-weight: 600;
  text-align: center;
  width: 100%;

  @media (min-width: 640px) {
    font-size: 32px;
  }
`;

const TitleTextHighlight = styled.div`
  display: inline;
  color: var(--highlight);
`;

const FormWrapperInner = styled.div`
  display: flex;
  flex-direction: column;
  justify-cotent: center;
  align-items: center;
  gap: 16px;
`;

const InformationBox = styled.div`
  width: 100%;
  background: #fffbf6;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 8px 12px;
`;
const InformationBoxTitle = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4px;
  font-size: 14px;
`;

const InformationBoxTitleHighlight = styled.div`
  display: flex;
  justify-content: center;
  color: var(--highlight);
  align-items: center;
  gap: 4px;
  font-size: 14px;
`;
const InformationBoxDescription = styled.div`
  font-size: 11px;
`;

const FormContent = styled.div`
  background: beige;
  height: 100%;
  width: 100%;
`;

const MultiStepFormSteps: React.FC = () => {
  const dispatch = useDispatch();
  const reduxData = useSelector((state: RootState) => state.clinicOnboarding);
  const [step, setStep] = useState(1);

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      role: reduxData.role || "",
      clinicName: reduxData.clinicName || "",
      clinicContact: reduxData.clinicContact || "",
      address: reduxData.address || "",
      clinicType: reduxData.clinicType || "",
      domainOption: reduxData.domainOption || "",
      preferredDomain: reduxData.preferredDomain || "",
      size: reduxData.size || "",
      primaryColor: reduxData.primaryColor || "",
      secondaryColor: reduxData.secondaryColor || "",
      plan: reduxData.plan || "",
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

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    if (step < 6) {
      setStep((prev) => prev + 1);
    } else {
      alert(JSON.stringify(data, null, 2));
    }
  };

  const goBack = () => {
    if (step > 1) setStep((prev) => prev - 1);
  };

  const onPhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setValue("photo", e.target.files);
      dispatch(setField({ field: "photo", value: e.target.files[0] }));
    }
  };

  const totalSteps = 5;
  const getProgress = (currentStep: number) => {
    if (currentStep < 2) return 0;
    return ((currentStep - 2) / (totalSteps - 1)) * 100;
  };

  return (
    <FormWrapper>
      {/* Back button shows from step 2 onward */}
      {step > 1 && (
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
      )}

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
                        <img
                          src={image}
                          alt={label}
                          style={{ width: 32, height: 32, marginRight: 8 }}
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
                <InformationTitleText>
                  Hey Inflancer, Let’s make your clinic digital!
                </InformationTitleText>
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
            <TitleText>Complete your profile setup</TitleText>
            {step >= 2 && (
              <ProgressBarWrapper>
                <ProgressBarFill width={getProgress(step)} />
              </ProgressBarWrapper>
            )}

            <div
              style={{
                position: "relative",
                width: 120,
                height: 120,
                borderRadius: "50%",
                backgroundColor: "var(--foundation)",
                color: "var(--light-purple)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontWeight: "600",
                fontSize: 16,
                cursor: "pointer",

                userSelect: "none",
              }}
              onClick={() =>
                document.getElementById("photoUploadInput")?.click()
              }
            >
              Upload photo
              <Image
                src="/auth/onboard/camera.svg"
                width="30"
                height="30"
                alt="Camera"
                style={{
                  position: "absolute",
                  bottom: 10,
                  right: 10,
                  fontSize: 24,
                  color: "white",
                  backgroundColor: "var(--foundation)",

                  borderRadius: "50%",
                  padding: 6,
                }}
              />
              <input
                type="file"
                id="photoUploadInput"
                accept="image/*"
                style={{ display: "none" }}
                onChange={onPhotoChange}
              />
            </div>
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
            <InformationDescriptionTextLeft>
              Clinic Contact Number{" "}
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
            <AuthButtons text="Next" type="submit" />
          </FormWrapperInner>
        )}

        {step === 3 && (
          <>
            <FormWrapperInner>
              <TitleTextCenter>What clinic do you run?</TitleTextCenter>
              {step >= 2 && (
                <ProgressBarWrapper>
                  <ProgressBarFill width={getProgress(step)} />
                </ProgressBarWrapper>
              )}
              <Controller
                name="clinicType"
                control={control}
                rules={{ required: "Please select a clinic type" }}
                render={({ field }) => (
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
                          selected={field.value === type}
                          onClick={() => field.onChange(type)}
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
                            <OptionBoxText selected={field.value === type}>
                              {type}
                            </OptionBoxText>
                          </div>
                        </OptionBox>
                      ))}
                    </OptionsGrid>
                  </div>
                )}
              />
              <AuthButtons text="Next" type="submit" />
            </FormWrapperInner>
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
                      <OptionBoxLong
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
                      </OptionBoxLong>
                    ))}
                  </OptionsGrid>
                )}
              />
              {errors.domainOption && (
                <p style={{ color: "red" }}>{errors.domainOption.message}</p>
              )}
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

              <InformationBox>
                <InformationBoxTitle>
                  <IoInformationCircleOutline />
                  Add a record with IP{" "}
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
          <>
            <StepTitle>Clinic Size and Colors</StepTitle>
            <Controller
              name="size"
              control={control}
              rules={{ required: "Please select a size" }}
              render={({ field }) => (
                <OptionsGrid>
                  {["Small", "Medium", "Large"].map((size) => (
                    <OptionBox
                      key={size}
                      selected={field.value === size}
                      onClick={() => field.onChange(size)}
                    >
                      {size}
                    </OptionBox>
                  ))}
                </OptionsGrid>
              )}
            />
            {errors.size && (
              <p style={{ color: "red" }}>{errors.size.message}</p>
            )}

            <Controller
              name="primaryColor"
              control={control}
              rules={{ required: "Primary color is required" }}
              render={({ field }) => (
                <AuthInput
                  placeholder="Primary Color"
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />
            {errors.primaryColor && (
              <p style={{ color: "red" }}>{errors.primaryColor.message}</p>
            )}

            <Controller
              name="secondaryColor"
              control={control}
              rules={{ required: "Secondary color is required" }}
              render={({ field }) => (
                <AuthInput
                  placeholder="Secondary Color"
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />
            {errors.secondaryColor && (
              <p style={{ color: "red" }}>{errors.secondaryColor.message}</p>
            )}

            <AuthButtons text="Next" type="submit" />
          </>
        )}

        {step === 6 && (
          <>
            <StepTitle>Select a Plan</StepTitle>
            <Controller
              name="plan"
              control={control}
              rules={{ required: "Please select a plan" }}
              render={({ field }) => (
                <OptionsGrid>
                  {["Basic", "Standard", "Premium"].map((plan) => (
                    <OptionBox
                      key={plan}
                      selected={field.value === plan}
                      onClick={() => field.onChange(plan)}
                    >
                      {plan}
                    </OptionBox>
                  ))}
                </OptionsGrid>
              )}
            />
            {errors.plan && (
              <p style={{ color: "red" }}>{errors.plan.message}</p>
            )}
            <AuthButtons text="Submit" type="submit" />
          </>
        )}
      </form>
    </FormWrapper>
  );
};

export default MultiStepFormSteps;
