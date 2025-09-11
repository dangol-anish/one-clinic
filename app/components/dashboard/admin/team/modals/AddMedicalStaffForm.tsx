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
    initialData?: MedicalStaffDto // Change type to MedicalStaffDto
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

    // Helper to convert backend time format (HH:MM) to form's time format (e.g., "09:00 AM")
    // This is a simplification; actual conversion might need more logic for AM/PM
    const formatBackendTimeToForm = (time: string) => {
      if (!time) return "";
      const [hours, minutes] = time.split(':').map(Number);
      const ampm = hours >= 12 ? 'PM' : 'AM';
      const formattedHours = hours % 12 || 12; // Convert 0 to 12 for 12 AM/PM
      return `${formattedHours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    };

    // Helper to map backend workingDays to form's availability structure
    const mapBackendWorkingDaysToForm = (backendWorkingDays?: MedicalStaffDto['workingDays']) => {
      const mappedAvailability = [...defaultAvailability]; // Start with defaults

      backendWorkingDays?.forEach(backendDay => {
        const formDayIndex = mappedAvailability.findIndex(d => d.day.toLowerCase() === backendDay.dayOfWeek.toLowerCase());
        if (formDayIndex !== -1) {
          mappedAvailability[formDayIndex] = {
            day: mappedAvailability[formDayIndex].day, // Keep original day name casing
            enabled: backendDay.isActive,
            slots: {
              morning: backendDay.timeSlots?.filter(slot => {
                const hour = parseInt(slot.startTime.split(':')[0], 10);
                return hour >= 6 && hour < 12; // Example: 6 AM to 11:59 AM
              }).map(slot => ({
                startTime: formatBackendTimeToForm(slot.startTime),
                endTime: formatBackendTimeToForm(slot.endTime),
                maxPatients: slot.maxPatients,
                time: `${formatBackendTimeToForm(slot.startTime)} - ${formatBackendTimeToForm(slot.endTime)}` // For display in chips
              })) || [],
              afternoon: backendDay.timeSlots?.filter(slot => {
                const hour = parseInt(slot.startTime.split(':')[0], 10);
                return hour >= 12 && hour < 18; // Example: 12 PM to 5:59 PM
              }).map(slot => ({
                startTime: formatBackendTimeToForm(slot.startTime),
                endTime: formatBackendTimeToForm(slot.endTime),
                maxPatients: slot.maxPatients,
                time: `${formatBackendTimeToForm(slot.startTime)} - ${formatBackendTimeToForm(slot.endTime)}`
              })) || [],
              evening: backendDay.timeSlots?.filter(slot => {
                const hour = parseInt(slot.startTime.split(':')[0], 10);
                return hour >= 18 || hour < 6; // Example: 6 PM to 5:59 AM (next day)
              }).map(slot => ({
                startTime: formatBackendTimeToForm(slot.startTime),
                endTime: formatBackendTimeToForm(slot.endTime),
                maxPatients: slot.maxPatients,
                time: `${formatBackendTimeToForm(slot.startTime)} - ${formatBackendTimeToForm(slot.endTime)}`
              })) || [],
            }
          };
        }
      });
      return mappedAvailability;
    };

    // Helper to convert base64 string to File object for profilePhoto
    const base64ToFile = (base64String: string, filename: string, mimeType: string): File => {
      const byteCharacters = atob(base64String);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: mimeType });
      return new File([blob], filename, { type: mimeType });
    };

    // Determine profile photo and documents
    let profilePhotoFile: File | null = null;
    if (initialData?.images && initialData.images.length > 0) {
      // Assuming the first image is the profile photo and it's a base64 string
      const base64Image = initialData.images[0];
      // You might need to infer mime type or pass it from backend
      // For simplicity, assuming JPEG or PNG based on common usage
      const mimeType = base64Image.startsWith('/9j/') ? 'image/jpeg' : 'image/png'; // Very basic inference
      profilePhotoFile = base64ToFile(base64Image, 'profile.jpg', mimeType);
    }

    let documentFiles: { file: File; base64: string }[] = [];
    if (initialData?.documents && initialData.documents.length > 0) {
      documentFiles = initialData.documents.map(docBase64 => {
        const mimeType = docBase64.startsWith('/9j/') ? 'image/jpeg' : 'image/png'; // Basic inference
        return {
          file: base64ToFile(docBase64, 'document.jpg', mimeType),
          base64: docBase64 // Keep base64 for preview/submission
        };
      });
    }


    return {
      basicInfo: {
        firstName: initialData?.fullName?.split(' ')[0] || "",
        lastName: initialData?.fullName?.split(' ').slice(1).join(' ') || "",
        role: initialData?.category as any, // Cast as appropriate
        gender: initialData?.gender as any,
        age: initialData?.age?.toString() || "",
        phone: initialData?.phoneNumber || "",
        email: initialData?.email || "",
        departments: initialData?.department ? [initialData.department] : [],
        address: initialData?.address || "",
        profilePhoto: profilePhotoFile ? { file: profilePhotoFile, base64: initialData.images?.[0] || '' } : null,
        purpose: "", // Assuming purpose is not in backend DTO or needs default
      },
      qualifications: {
        degrees: initialData?.degrees?.split(', ').filter(Boolean) || [],
        specializations: initialData?.specializations ? [initialData.specializations] : [],
        nmc: initialData?.nmcNumber || "",
        experience: initialData?.experience?.toString() || "",
        patientsServed: initialData?.patientsServed?.toString() || "",
        department: initialData?.department || "",
        documents: documentFiles,
      },
      availability: {
        isActive: initialData?.doctorStatus ?? true, // Use doctorStatus from backend
        availability: mapBackendWorkingDaysToForm(initialData?.workingDays),
        consultationFee: initialData?.consultationFee?.toString() || "",
        followUpFee: initialData?.followUpFee?.toString() || "",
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
      console.log("AddMedicalStaffForm: initialFormData received:", initialFormData); // Added log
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