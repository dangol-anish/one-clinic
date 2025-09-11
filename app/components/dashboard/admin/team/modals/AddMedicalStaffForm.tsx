import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSelector } from "react-redux";
import { AiOutlineCheck } from "react-icons/ai";
import { toast } from "react-toastify";

import {
  medicalStaffSchema,
  MedicalStaffFormData,
  basicInfoSchema,
  qualificationsSchema,
  availabilitySchema,
} from "@/app/form/medicalStaffValidators";
import { setCurrentStep } from "@/app/store/slices/medicalStaffSlice";
import { RootState } from "@/app/store/store";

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
  initialFormData?: Partial<MedicalStaffFormData>;
}

const AddMedicalStaffForm: React.FC<AddMedicalStaffFormProps> = ({
  currentStep,
  onNext,
  onSubmit,
  setCurrentStep,
  onShowMedicalStaffPreview,
  initialFormData,
}) => {
  const { departments } = useSelector((state: RootState) => state.medicalStaff);
  const [isPreviewing, setIsPreviewing] = useState(false);

  // Create default values
  const getDefaultValues = (
    formData?: Partial<MedicalStaffFormData>
  ): MedicalStaffFormData => {
    const daysOfWeek = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];

    const defaultAvailability = daysOfWeek.map((day) => ({
      day,
      enabled: false,
      slots: {
        morning: [],
        afternoon: [],
        evening: [],
      },
    }));

    return {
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
        availability: defaultAvailability,
        consultationFee: "",
        followUpFee: "",
        ...formData?.availability,
        // Ensure availability array is properly initialized even if coming from formData
        availability: formData?.availability?.availability?.length
          ? formData.availability.availability
          : defaultAvailability,
      },
    };
  };

  const form = useForm<MedicalStaffFormData>({
    resolver: zodResolver(medicalStaffSchema),
    defaultValues: getDefaultValues(initialFormData),
    mode: "onChange",
  });

  const { register, control, formState, trigger, getValues, setValue, reset } =
    form;
  const { errors } = formState;

  // Reset form when initialFormData changes (this is key for the Edit functionality)
  useEffect(() => {
    if (initialFormData) {
      const newDefaultValues = getDefaultValues(initialFormData);
      reset(newDefaultValues);

      // Ensure availability is properly set if it exists in initialFormData
      if (initialFormData.availability?.availability) {
        setValue(
          "availability.availability",
          initialFormData.availability.availability
        );
      }
    }
  }, [initialFormData, reset, setValue]);

  // Initialize availability array on mount if not already set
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
    setIsPreviewing(true);
    try {
      // Validate entire form
      const isValid = await trigger();

      if (!isValid) {
        displayErrors(errors);
        toast.error("Please complete all required fields before previewing.");
        return;
      }

      const finalData = getValues();
      onShowMedicalStaffPreview(finalData);
      toast.success("Great! Now you can preview the data.");
    } catch (validationError) {
      console.error("❌ Full form validation error:", validationError);
      toast.error("Form validation failed. Please check all fields.");
    } finally {
      setIsPreviewing(false);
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
              disabled={isPreviewing}
            >
              {isPreviewing ? "Processing..." : "Preview"}
            </Button>
          )}
        </ButtonGroup>
      </Form>
    </Container>
  );
};

export default AddMedicalStaffForm;
