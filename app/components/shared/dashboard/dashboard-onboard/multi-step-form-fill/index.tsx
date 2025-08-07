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

const FormWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
`;

const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const StepTitle = styled.div`
  font-size: 24px;
  font-weight: 600;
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

const MultiStepFormSteps: React.FC = () => {
  const dispatch = useDispatch();
  const reduxData = useSelector((state: RootState) => state.clinicOnboarding);

  const [step, setStep] = useState(1);
  // const [submitted, setSubmitted] = useState(false);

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

  // Sync form values to redux on each change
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
      alert(JSON.stringify(data, null, 2)); // Show data in alert
      // Optionally reset or stay on last step
    }
  };

  const goBack = () => {
    if (step > 1) setStep((prev) => prev - 1);
  };

  // Handle photo input manually since RHF doesn't manage FileList well by default
  const onPhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setValue("photo", e.target.files);
      dispatch(setField({ field: "photo", value: e.target.files[0] }));
    }
  };

  const OptionsGrid = styled.div`
    display: flex;
    flex-wrap: wrap; /* or nowrap if you want scrolling */
    justify-content: center; /* center horizontally */
    align-items: center; /* center vertically */
    gap: 16px;
    width: 100%;
    font-size: 12px;

    @media (min-width: 640px) {
      font-size: 14px;
    }
  `;

  const OptionBox = styled.div<{ selected: boolean }>`
    position: relative;
    width: clamp(120px, 20vw, 230px);
    height: clamp(80px, 10vw, 100px);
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
    box-shadow: ${({ selected }) =>
      selected ? "0 0 10px 2px #D6C9F9" : "none"};
    z-index: 1;

    border: ${({ selected }) =>
      selected ? "none" : "0.5px solid var(--border-color)"};

    &::before {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: 12px;
      padding: 2px; /* border thickness */
      background: ${({ selected }) =>
        selected ? "var(--violet-linear)" : "transparent"};
      -webkit-mask: linear-gradient(#fff 0 0) content-box,
        linear-gradient(#fff 0 0);
      -webkit-mask-composite: destination-out;
      mask-composite: exclude;
      pointer-events: none;
      z-index: 0;
    }
  `;

  const FormWrapper = styled.div`
    font-size: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    flex-grow: 1;
  `;

  const OptionBoxText = styled.div<{ selected: boolean }>`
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

  const InformationHighlightText = styled.div`
    display: inline;
    font-size: 14px;
    text-align: center;
    color: var(--primary-color);
  `;

  return (
    <FormWrapper>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {step === 1 && (
          <>
            <FormWrapper>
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
                    to
                    <InformationHighlightText>
                      {" "}
                      lab tests
                    </InformationHighlightText>{" "}
                    appointments, manage your Empower doctors, streamline
                    services, and coordinate your team—
                    <InformationHighlightText>
                      all in one smart platform.
                    </InformationHighlightText>
                  </InformationDescriptionText>
                </InformationText>
                <DashboardButtons text="Next" type="submit" />
              </MSFOne>
            </FormWrapper>
          </>
        )}

        {step === 2 && (
          <>
            <StepTitle>Clinic Information</StepTitle>
            <input
              type="file"
              accept="image/*"
              onChange={onPhotoChange}
              style={{ marginBottom: 12 }}
            />
            <Section>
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
              {errors.clinicName && (
                <p style={{ color: "red" }}>{errors.clinicName.message}</p>
              )}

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
              {errors.clinicContact && (
                <p style={{ color: "red" }}>{errors.clinicContact.message}</p>
              )}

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
              {errors.address && (
                <p style={{ color: "red" }}>{errors.address.message}</p>
              )}
            </Section>
            <AuthButtons text="Next" type="submit" />
          </>
        )}

        {step === 3 && (
          <>
            <StepTitle>Select Clinic Type</StepTitle>
            <Controller
              name="clinicType"
              control={control}
              rules={{ required: "Please select a clinic type" }}
              render={({ field }) => (
                <OptionsGrid>
                  {clinicTypes.map((type) => (
                    <OptionBox
                      key={type}
                      selected={field.value === type}
                      onClick={() => field.onChange(type)}
                    >
                      {type}
                    </OptionBox>
                  ))}
                </OptionsGrid>
              )}
            />
            {errors.clinicType && (
              <p style={{ color: "red" }}>{errors.clinicType.message}</p>
            )}
            <AuthButtons text="Next" type="submit" />
          </>
        )}

        {step === 4 && (
          <>
            <StepTitle>Domain Preference</StepTitle>
            <Controller
              name="domainOption"
              control={control}
              rules={{ required: "Please select a domain option" }}
              render={({ field }) => (
                <OptionsGrid>
                  {[
                    "I have a domain",
                    "I want to register domain",
                    "I want to use subdomain",
                  ].map((opt) => (
                    <OptionBox
                      key={opt}
                      selected={field.value === opt}
                      onClick={() => field.onChange(opt)}
                    >
                      {opt}
                    </OptionBox>
                  ))}
                </OptionsGrid>
              )}
            />
            {errors.domainOption && (
              <p style={{ color: "red" }}>{errors.domainOption.message}</p>
            )}
            <Controller
              name="preferredDomain"
              control={control}
              rules={{ required: "Please enter your preferred domain" }}
              render={({ field }) => (
                <AuthInput
                  placeholder="Your preferred domain"
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />
            {errors.preferredDomain && (
              <p style={{ color: "red" }}>{errors.preferredDomain.message}</p>
            )}
            <AuthButtons text="Next" type="submit" />
          </>
        )}

        {step === 5 && (
          <>
            <StepTitle>Clinic Size & Colors</StepTitle>
            <Controller
              name="size"
              control={control}
              rules={{ required: "Please select your clinic size" }}
              render={({ field }) => (
                <OptionsGrid>
                  {["1-25", "25-50", "50-100", "100+"].map((size) => (
                    <OptionBox
                      key={size}
                      selected={field.value === size}
                      onClick={() => field.onChange(size)}
                    >
                      {size} Members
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
            <StepTitle>Select Plan</StepTitle>
            <Controller
              name="plan"
              control={control}
              rules={{ required: "Please select a plan" }}
              render={({ field }) => (
                <OptionsGrid>
                  {["Free", "Pro", "Enterprise"].map((plan) => (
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

            <AuthButtons text="Finish" type="submit" />
          </>
        )}

        {step > 1 && (
          <button
            type="button"
            style={{
              marginTop: 16,
              padding: "8px 16px",
              backgroundColor: "#eee",
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
            }}
            onClick={goBack}
          >
            Back
          </button>
        )}
      </form>
    </FormWrapper>
  );
};

export default MultiStepFormSteps;
