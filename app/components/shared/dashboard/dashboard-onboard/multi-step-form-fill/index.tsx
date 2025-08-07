"use client";

import React, { useState } from "react";
import styled from "@emotion/styled";
import { useForm, Controller, SubmitHandler } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/app/store/store";
import { setField } from "../../../../../store/slices/clinicOnboardSlice";
import AuthInput from "../../../auth/auth-inputs";
import AuthButtons from "../../../auth/auth-buttons";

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

const OptionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 16px;
`;

const OptionBox = styled.div<{ selected: boolean }>`
  padding: 16px;
  border: 2px solid
    ${({ selected }) => (selected ? "var(--primary-color)" : "#ccc")};
  border-radius: 12px;
  text-align: center;
  cursor: pointer;
  background: ${({ selected }) =>
    selected ? "var(--primary-fade)" : "transparent"};
  user-select: none;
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

const MultiStepFormSteps: React.FC = () => {
  const dispatch = useDispatch();
  const reduxData = useSelector((state: RootState) => state.clinicOnboarding);

  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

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

  return (
    <FormWrapper>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {step === 1 && (
          <>
            <StepTitle>Select Your Role</StepTitle>
            <Controller
              name="role"
              control={control}
              rules={{ required: "Please select a role" }}
              render={({ field }) => (
                <OptionsGrid>
                  {[
                    "I am a Clinic Owner",
                    "I am a Medical Staff",
                    "I am a Receptionist",
                  ].map((role) => (
                    <OptionBox
                      key={role}
                      selected={field.value === role}
                      onClick={() => field.onChange(role)}
                    >
                      {role}
                    </OptionBox>
                  ))}
                </OptionsGrid>
              )}
            />
            {errors.role && (
              <p style={{ color: "red" }}>{errors.role.message}</p>
            )}
            <AuthButtons text="Next" type="submit" />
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
