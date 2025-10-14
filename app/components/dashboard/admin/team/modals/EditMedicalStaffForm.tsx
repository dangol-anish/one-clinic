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
import { MedicalStaffDto } from "@/app/store/slices/medicalStaffSlice";
import { RootState } from "@/app/store/store";
import { getAvatarSrc } from "@/app/utils/imageUtils"; // Import getAvatarSrc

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

interface EditMedicalStaffFormProps {
  currentStep: number;
  onNext: (data: any) => void;
  onSubmit: (data: any) => void;
  setCurrentStep: (step: number) => void;
  onShowMedicalStaffPreview: (data: any) => void;
  onEditSubmit: (data: MedicalStaffFormData) => void;
  initialFormData?: MedicalStaffDto;
  editData?: MedicalStaffFormData;
  isEditing?: boolean;
}

const EditMedicalStaffForm: React.FC<EditMedicalStaffFormProps> = ({
  currentStep,
  onNext,
  onSubmit,
  setCurrentStep,
  onShowMedicalStaffPreview,
  onEditSubmit,
  initialFormData,
  editData,
  isEditing = true,
}) => {
  const { departments } = useSelector((state: RootState) => state.medicalStaff);
  const [isPreviewing, setIsPreviewing] = useState(false);

  // Create default values
  const getDefaultValues = (
    initialData?: MedicalStaffDto
  ): MedicalStaffFormData => {
    console.log("🔍 getDefaultValues called with:", initialData);

    const daysOfWeek = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];

    interface TimeSlot {
      startTime: string;
      endTime: string;
      maxPatients: number | null;
    }

    interface DayAvailability {
      day: string;
      enabled: boolean;
      slots: {
        morning: TimeSlot[];
        afternoon: TimeSlot[];
        evening: TimeSlot[];
      };
    }

    const defaultAvailability: DayAvailability[] = daysOfWeek.map((day) => ({
      day,
      enabled: false,
      slots: {
        morning: [],
        afternoon: [],
        evening: [],
      },
    }));

    // Helper to convert backend time format (HH:MM) to form's time format (e.g., "09:00 AM")
    const formatBackendTimeToForm = (time: string) => {
      if (!time) return "";
      const timeParts = time.split(":");
      if (timeParts.length !== 2) return "";

      const [hours, minutes] = timeParts.map(Number);
      if (isNaN(hours) || isNaN(minutes)) return "";

      const ampm = hours >= 12 ? "PM" : "AM";
      const formattedHours = hours % 12 || 12;
      return `${formattedHours.toString().padStart(2, "0")}:${minutes
        .toString()
        .padStart(2, "0")} ${ampm}`;
    };

    const mapBackendWorkingDaysToForm = (
      backendWorkingDays?: MedicalStaffDto["workingDays"]
    ) => {
      const mappedAvailability = [...defaultAvailability];

      backendWorkingDays?.forEach((backendDay) => {
        const formDayIndex = mappedAvailability.findIndex(
          (d) => d.day.toLowerCase() === backendDay.dayOfWeek.toLowerCase()
        );
        if (formDayIndex !== -1) {
          const morningSlots =
            backendDay.timeSlots
              ?.filter((slot) => {
                const hour = parseInt(slot.startTime.split(":")[0], 10);
                return hour >= 6 && hour < 12;
              })
              .map((slot) => ({
                startTime: formatBackendTimeToForm(slot.startTime),
                endTime: formatBackendTimeToForm(slot.endTime),
                maxPatients: slot.maxPatients ?? null,
              })) || [];

          const afternoonSlots =
            backendDay.timeSlots
              ?.filter((slot) => {
                const hour = parseInt(slot.startTime.split(":")[0], 10);
                return hour >= 12 && hour < 18;
              })
              .map((slot) => ({
                startTime: formatBackendTimeToForm(slot.startTime),
                endTime: formatBackendTimeToForm(slot.endTime),
                maxPatients: slot.maxPatients ?? null,
              })) || [];

          const eveningSlots =
            backendDay.timeSlots
              ?.filter((slot) => {
                const hour = parseInt(slot.startTime.split(":")[0], 10);
                return hour >= 18; // Evening slots are from 18:00 onwards
              })
              .map((slot) => ({
                startTime: formatBackendTimeToForm(slot.startTime),
                endTime: formatBackendTimeToForm(slot.endTime),
                maxPatients: slot.maxPatients ?? null,
              })) || [];

          mappedAvailability[formDayIndex] = {
            day: mappedAvailability[formDayIndex].day,
            enabled: backendDay.isActive,
            slots: {
              morning: morningSlots,
              afternoon: afternoonSlots,
              evening: eveningSlots,
            },
          };
        }
      });
      return mappedAvailability;
    };

    const base64ToFile = (
      base64String: string,
      filename: string,
      mimeType: string
    ): File => {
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
    let profilePhotoForForm: any = null;
    if (initialData?.images && initialData.images.length > 0) {
      const imagePath = initialData.images[0];
      const resolvedImageUrl = getAvatarSrc(imagePath); // Use getAvatarSrc to resolve the path

      // If getAvatarSrc returns a valid URL, use it.
      // We don't need to create a File object here for display purposes in preview.
      // The PreviewMedicalStaff component's createImageUrl will handle the URL.
      profilePhotoForForm = {
        name: "profile.jpg", // Placeholder name
        type: "image/jpeg", // Placeholder type
        size: 0, // Placeholder size
        lastModified: Date.now(), // Placeholder
        base64: resolvedImageUrl, // Store the resolved URL here
        file: null, // No File object needed for display
      };
    }

    let documentFilesForForm: any[] = [];
    if (initialData?.documents && initialData.documents.length > 0) {
      documentFilesForForm = initialData.documents.map((docPath, index) => {
        const resolvedDocUrl = getAvatarSrc(docPath); // Use getAvatarSrc to resolve the path
        return {
          name: `document-${index + 1}.jpg`, // Placeholder name
          type: "image/jpeg", // Placeholder type
          size: 0, // Placeholder size
          lastModified: Date.now(), // Placeholder
          base64: resolvedDocUrl, // Store the resolved URL here
          file: null, // No File object needed for display
        };
      });
    }

    const fullName = initialData?.fullName || "";
    const formData = {
      basicInfo: {
        firstName: fullName,
        lastName: "",
        role: (initialData?.category as any) || "",
        gender: (initialData?.gender as any) || "",
        age: String(initialData?.age ?? ""),
        phone: initialData?.phoneNumber || "",
        email: initialData?.email || "",
        departments: initialData?.department ? [initialData.department] : [],
        address: initialData?.address || "",
        profilePhoto: profilePhotoForForm,
      },
      qualifications: {
        degrees: initialData?.degrees?.split(", ").filter(Boolean) || [],
        specializations: initialData?.specializations || [],
        nmc: initialData?.nmcNumber || "",
        experience: String(initialData?.experience ?? ""),
        patientsServed: String(initialData?.patientsServed ?? ""),
        department: initialData?.department || "",
        documents: documentFilesForForm,
      },
      availability: {
        isActive: initialData?.doctorStatus ?? true,
        availability: mapBackendWorkingDaysToForm(initialData?.workingDays),
        consultationFee: String(initialData?.consultationFee ?? ""),
        followUpFee: String(initialData?.followUpFee ?? 0),
      },
    };

    console.log(
      "✅ All data being prefilled:",
      JSON.stringify(formData, null, 2)
    );
    console.log("✅ getDefaultValues result:", formData);
    return formData;
  };

  const form = useForm<MedicalStaffFormData>({
    resolver: zodResolver(medicalStaffSchema),
    defaultValues: getDefaultValues(initialFormData),
    mode: "onChange",
  });

  const { register, control, formState, trigger, getValues, setValue, reset } =
    form;
  const { errors } = formState;

  // Handle edit mode - populate form with edit data and go to first step
  useEffect(() => {
    if (isEditing && editData) {
      reset(editData);
      setCurrentStep(0);
      toast.info("Edit mode activated. Form populated with current data.");
    }
  }, [isEditing, editData, reset, setCurrentStep]);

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

  useEffect(() => {
    if (initialFormData) {
      const defaultVals = getDefaultValues(initialFormData);
      console.log("Data being prefilled into the form:", defaultVals);
      reset(defaultVals);
    }
  }, [initialFormData, reset]);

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
      console.error("❌ Validation errors:", JSON.stringify(errors, null, 2));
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

  console.log("🔍 EditMedicalStaffForm - initialFormData:", initialFormData);
  console.log("🔍 EditMedicalStaffForm - editData:", editData);
  console.log("🔍 EditMedicalStaffForm - isEditing:", isEditing);

  const handleEditSubmit = async () => {
    setIsPreviewing(true);
    try {
      const isValid = await trigger();

      if (!isValid) {
        displayErrors(errors);
        toast.error("Please complete all required fields before submitting.");
        return;
      }

      const finalData = getValues();
      onEditSubmit(finalData);
      toast.success("Submitting data for edit...");
    } catch (validationError) {
      console.error("❌ Full form validation error:", validationError);
      toast.error("Form validation failed. Please check all fields.");
    } finally {
      setIsPreviewing(false);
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
              onClick={handleEditSubmit}
              disabled={isPreviewing}
            >
              {isPreviewing ? "Processing..." : "Edit Member"}
            </Button>
          )}
        </ButtonGroup>
      </Form>
    </Container>
  );
};

export default EditMedicalStaffForm;
