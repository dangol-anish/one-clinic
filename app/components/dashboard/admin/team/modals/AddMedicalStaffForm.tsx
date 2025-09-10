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
  fetchDepartments,
} from "@/app/store/slices/medicalStaffSlice";
import { RootState, AppDispatch } from "@/app/store/store";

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

  const form = useForm<MedicalStaffFormData>({
    resolver: zodResolver(medicalStaffSchema),
    defaultValues: formData,
    mode: "onChange",
  });

  const { register, control, formState, trigger, getValues } = form;
  const { errors } = formState;

  const displayErrors = (errorNode: any) => {
    if (!errorNode) return;
    if (errorNode.message && typeof errorNode.message === "string") {
      toast.error(errorNode.message);
    } else if (typeof errorNode === "object" && errorNode !== null) {
      Object.values(errorNode).forEach(displayErrors);
    }
  };

  useEffect(() => {
    dispatch(fetchDepartments());
  }, [dispatch]);

  // 🔹 show API errors
  useEffect(() => {
    if (status === "failed" && error) {
      toast.error(error);
    }
  }, [status, error]);

  const handleNext = async () => {
    const stepKey = steps[currentStep].key as keyof MedicalStaffFormData;
    const isValid = await trigger(stepKey);

    if (isValid) {
      if (stepKey === "basicInfo") {
        console.log("Basic Info:", getValues("basicInfo"));
      }
      onNext(getValues());
      setCurrentStep(currentStep + 1);
      toast.success("Step completed successfully!");
    } else {
      const stepErrors = errors[stepKey];
      if (stepErrors) {
        displayErrors(stepErrors);
      } else {
        toast.error("Please fix validation errors before continuing.");
      }
    }
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const handlePreview = async () => {
    const stepKey = steps[currentStep].key as keyof MedicalStaffFormData;
    const isValid = await trigger(stepKey);
    if (isValid) {
      onShowMedicalStaffPreview(getValues());
      toast.success("Preview ready!");
    } else {
      const stepErrors = errors[stepKey];
      if (stepErrors) {
        displayErrors(stepErrors);
      } else {
        toast.error("Please complete required fields before previewing.");
      }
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
              Preview
            </Button>
          )}
        </ButtonGroup>
      </Form>
    </Container>
  );
};

export default AddMedicalStaffForm;