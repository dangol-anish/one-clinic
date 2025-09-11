import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch, useSelector } from "react-redux";
import { AiOutlineCheck } from "react-icons/ai";
import { toast } from "react-toastify";

import {
  medicalStaffSchema,
  MedicalStaffFormData,
  basicInfoSchema,
  qualificationsSchema,
  availabilitySchema,
} from "@/app/form/medicalStaffValidators";
import {
  setCurrentStep,
  onboardMedicalStaff,
} from "@/app/store/slices/medicalStaffSlice";
import { RootState, AppDispatch } from "@/app/store/store";
import { mapMedicalStaffFormDataToDto } from "@/app/utils/mapMedicalStaffFormDataToDto";

import { BasicInfoStep } from "./steps/BasicInfoStep";
import { QualificationsStep } from "./steps/QualificationsStep";
import { AvailabilityStep } from "./steps/AvailabilityStep";

import {
  Container,
  StepHeader,
  StepItem,
  StepCircle,
  StepLine,
  Form,
  ButtonGroup,
  Button,
  FormContent,
} from "./formStyles";

const steps = [
  { key: "basicInfo", title: "Basic Info", schema: basicInfoSchema },
  {
    key: "qualifications",
    title: "Qualifications",
    schema: qualificationsSchema,
  },
  { key: "availability", title: "Availability", schema: availabilitySchema },
];

interface AddMedicalStaffFormProps {
  currentStep: number;
  onNext: (data: any) => void;
  onSubmit: (data: any) => void;
  setCurrentStep: (step: number) => void;
  onShowMedicalStaffPreview: (data: any) => void;
}

const AddMedicalStaffForm: React.FC<AddMedicalStaffFormProps> = ({
  currentStep,
  onNext,
  onSubmit,
  setCurrentStep,
  onShowMedicalStaffPreview,
}) => {
  const dispatch: AppDispatch = useDispatch();
  const { formData, departments, status, error } = useSelector(
    (state: RootState) => state.medicalStaff
  );
  const clinic = useSelector((state: RootState) => state.clinic.clinic);
  const clinicId = clinic?.data.id;

  const form = useForm<MedicalStaffFormData>({
    resolver: zodResolver(medicalStaffSchema),
    defaultValues: {
      basicInfo: {
        firstName: "",
        lastName: "",
        role: undefined,
        gender: undefined,
        age: "",
        phone: "",
        email: "",
        departments: [],
        address: "",
        profilePhoto: null,
        purpose: "",
        ...formData?.basicInfo,
      },
      qualifications: {
        degrees: [],
        specializations: [],
        nmc: "",
        experience: "",
        patientsServed: "",
        department: "",
        documents: [],
        ...formData?.qualifications,
      },
      availability: {
        isActive: true,
        availability: [],
        consultationFee: "",
        followUpFee: "",
        ...formData?.availability,
      },
    },
    mode: "onChange",
  });

  const { register, control, formState, trigger, getValues, setValue, reset } =
    form;
  const { errors } = formState;

  // Initialize availability array on mount
  useEffect(() => {
    const currentAvailability = getValues("availability.availability");
    if (!currentAvailability || currentAvailability.length === 0) {
      const daysOfWeek = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ];

      const initialAvailability = daysOfWeek.map((day) => ({
        day,
        enabled: false,
        slots: {
          morning: [],
          afternoon: [],
          evening: [],
        },
      }));

      setValue("availability.availability", initialAvailability);
    }
  }, [setValue, getValues]);

  const displayErrors = (errorNode: any, path: string = "") => {
    if (!errorNode) return;

    if (errorNode.message && typeof errorNode.message === "string") {
      toast.error(errorNode.message);
    } else if (Array.isArray(errorNode)) {
      errorNode.forEach((item, index) => {
        displayErrors(item, `${path}[${index}]`);
      });
    } else if (typeof errorNode === "object" && errorNode !== null) {
      Object.entries(errorNode).forEach(([key, value]) => {
        displayErrors(value, path ? `${path}.${key}` : key);
      });
    }
  };

  // Show API errors
  useEffect(() => {
    if (status === "failed" && error) {
      toast.error(`API Error: ${error}`);
    } else if (status === "succeeded") {
      toast.success("Medical staff onboarded successfully!");
    }
  }, [status, error]);

  const handleNext = async () => {
    const stepKey = steps[currentStep].key as keyof MedicalStaffFormData;

    let isValid = false;
    try {
      isValid = await trigger(stepKey);
    } catch (validationError) {
      console.error("❌ Validation error:", validationError);
      toast.error("Validation failed. Please check your inputs.");
      return;
    }

    if (isValid) {
      const currentData = getValues();
      onNext(currentData);
      setCurrentStep(currentStep + 1);
      toast.success("Step completed successfully!");
    } else {
      const stepErrors = errors[stepKey];
      if (stepErrors) {
        displayErrors(stepErrors, stepKey);
      } else {
        toast.error("Please fix validation errors before continuing.");
      }
    }
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const handlePreview = async () => {
    // Validate entire form
    let isValid = false;
    try {
      isValid = await trigger();
    } catch (validationError) {
      console.error("❌ Full form validation error:", validationError);
      toast.error("Form validation failed. Please check all fields.");
      return;
    }

    if (!isValid) {
      displayErrors(errors);
      toast.error("Please complete all required fields before previewing.");
      return;
    }

    // Check clinic ID
    if (clinicId === undefined) {
      toast.error("Clinic ID not found. Cannot onboard medical staff.");
      return;
    }

    const finalData = getValues();

    try {
      // Transform to DTO
      const medicalStaffDto = await mapMedicalStaffFormDataToDto(
        finalData,
        clinicId
      );

      // Create sanitized versions for logging to avoid browser crashes
      const sanitizedFinalData = JSON.parse(JSON.stringify(finalData));

      // Sanitize profilePhoto in form data
      const profilePhoto = sanitizedFinalData.basicInfo?.profilePhoto;
      if (profilePhoto) {
        if (typeof profilePhoto === "string" && profilePhoto.startsWith("data:")) {
          sanitizedFinalData.basicInfo.profilePhoto =
            profilePhoto.substring(0, 30) + "...";
        } else if (
          profilePhoto.fileData &&
          typeof profilePhoto.fileData === "string" &&
          profilePhoto.fileData.startsWith("data:")
        ) {
          profilePhoto.fileData = profilePhoto.fileData.substring(0, 30) + "...";
        }
      }

      // Sanitize documents in form data
      const documents = sanitizedFinalData.qualifications?.documents;
      if (documents && Array.isArray(documents)) {
        sanitizedFinalData.qualifications.documents = documents.map(
          (doc: any) => {
            if (typeof doc === "string" && doc.startsWith("data:")) {
              return doc.substring(0, 30) + "...";
            }
            if (
              doc &&
              doc.fileData &&
              typeof doc.fileData === "string" &&
              doc.fileData.startsWith("data:")
            ) {
              return { ...doc, fileData: doc.fileData.substring(0, 30) + "..." };
            }
            return doc;
          }
        );
      }

      // Create a deep copy of the DTO to sanitize for logging
      const sanitizedDto = JSON.parse(JSON.stringify(medicalStaffDto));

      // Sanitize profilePhoto in DTO (assuming it might be at the root or nested)
      if (
        sanitizedDto.profilePhoto &&
        typeof sanitizedDto.profilePhoto === "string" &&
        sanitizedDto.profilePhoto.startsWith("data:")
      ) {
        sanitizedDto.profilePhoto =
          sanitizedDto.profilePhoto.substring(0, 30) + "...";
      } else if (
        sanitizedDto.basicInfo?.profilePhoto &&
        typeof sanitizedDto.basicInfo.profilePhoto === "string" &&
        sanitizedDto.basicInfo.profilePhoto.startsWith("data:")
      ) {
        sanitizedDto.basicInfo.profilePhoto =
          sanitizedDto.basicInfo.profilePhoto.substring(0, 30) + "...";
      }

      // Sanitize documents in DTO
      const dtoDocs =
        sanitizedDto.documents || sanitizedDto.qualifications?.documents;
      if (dtoDocs && Array.isArray(dtoDocs)) {
        const sanitizedDocs = dtoDocs.map((doc: any) => {
          if (
            doc &&
            doc.fileData &&
            typeof doc.fileData === "string" &&
            doc.fileData.startsWith("data:")
          ) {
            return { ...doc, fileData: doc.fileData.substring(0, 30) + "..." };
          }
          return doc;
        });
        if (sanitizedDto.documents) {
          sanitizedDto.documents = sanitizedDocs;
        }
        if (sanitizedDto.qualifications) {
          sanitizedDto.qualifications.documents = sanitizedDocs;
        }
      }

      console.log("📊 COMPLETE FORM DATA & DTO ANALYSIS (SANITIZED)");
      console.log("=".repeat(60));
      console.log(
        "🎯 Full Form Data:",
        JSON.stringify(sanitizedFinalData, null, 2)
      );
      console.log(
        "🔄 Transformed DTO:",
        JSON.stringify(sanitizedDto, null, 2)
      );
      console.log("=".repeat(60));

      // Dispatch the action
      dispatch(onboardMedicalStaff(medicalStaffDto));

      // Show preview
      onShowMedicalStaffPreview(finalData);

      console.log("✅ Preview process completed successfully!");
      toast.success(
        "Data processed successfully! Check console for detailed breakdown."
      );
    } catch (error) {
      console.error("❌ Error processing form data:", error);
      toast.error("Failed to process form data. Please try again.");
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <BasicInfoStep
            register={register}
            errors={errors.basicInfo || {}}
            control={control}
            departments={departments}
          />
        );
      case 1:
        return (
          <QualificationsStep
            register={register}
            errors={errors.qualifications || {}}
            control={control}
          />
        );
      case 2:
        return (
          <AvailabilityStep
            register={register}
            errors={errors.availability || {}}
            control={control}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Container>
      <StepHeader>
        {steps.map((step, idx) => (
          <React.Fragment key={idx}>
            <StepItem
              active={idx === currentStep}
              completed={idx < currentStep}
            >
              <StepCircle
                active={idx === currentStep}
                completed={idx < currentStep}
              >
                {idx < currentStep ? <AiOutlineCheck size={16} /> : idx + 1}
              </StepCircle>
              {step.title}
            </StepItem>
            {idx < steps.length - 1 && (
              <StepLine completed={idx < currentStep} />
            )}
          </React.Fragment>
        ))}
      </StepHeader>

      <Form>
        <FormContent>{renderStepContent()}</FormContent>

        <ButtonGroup>
          {currentStep > 0 && (
            <Button type="button" variant="outline" onClick={handleBack}>
              Back
            </Button>
          )}
          {currentStep < steps.length - 1 ? (
            <Button type="button" variant="primary" onClick={handleNext}>
              Next
            </Button>
          ) : (
            <Button
              type="button"
              variant="primary"
              onClick={handlePreview}
              disabled={status === "loading"}
            >
              {status === "loading" ? "Processing..." : "Preview & Submit"}
            </Button>
          )}
        </ButtonGroup>
      </Form>
    </Container>
  );
};

export default AddMedicalStaffForm;
