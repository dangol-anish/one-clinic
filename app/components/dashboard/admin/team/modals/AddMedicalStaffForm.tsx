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
import {
  setCurrentStep,
  MedicalStaffDto,
  MedicalStaffState,
} from "@/app/store/slices/medicalStaffSlice";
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
  initialFormData?: MedicalStaffDto;
  editData?: MedicalStaffFormData; // New prop for edit data
  isEditing?: boolean; // New prop to indicate edit mode
}

const AddMedicalStaffForm: React.FC<AddMedicalStaffFormProps> = ({
  currentStep,
  onNext,
  onSubmit,
  setCurrentStep,
  onShowMedicalStaffPreview,
  initialFormData,
  editData, // New prop
  isEditing = false, // New prop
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
    const formatBackendTimeToForm = (time: string) => {
      if (!time) return "";
      const [hours, minutes] = time.split(":").map(Number);
      const ampm = hours >= 12 ? "PM" : "AM";
      const formattedHours = hours % 12 || 12;
      return `${formattedHours.toString().padStart(2, "0")}:${minutes
        .toString()
        .padStart(2, "0")} ${ampm}`;
    };
    // // Helper to map backend workingDays to form's availability structure
    // const mapBackendWorkingDaysToForm = (
    //   backendWorkingDays?: MedicalStaffDto["workingDays"]
    // ) => {
    //   const mappedAvailability = [...defaultAvailability];

    //   backendWorkingDays?.forEach((backendDay) => {
    //     const formDayIndex = mappedAvailability.findIndex(
    //       (d) => d.day.toLowerCase() === backendDay.dayOfWeek.toLowerCase()
    //     );
    //     if (formDayIndex !== -1) {
    //       mappedAvailability[formDayIndex] = {
    //         day: mappedAvailability[formDayIndex].day,
    //         enabled: backendDay.isActive,
    //         slots: {
    //           morning:
    //             backendDay.timeSlots
    //               ?.filter((slot) => {
    //                 const hour = parseInt(slot.startTime.split(":")[0], 10);
    //                 return hour >= 6 && hour < 12;
    //               })
    //               .map((slot) => ({
    //                 startTime: formatBackendTimeToForm(slot.startTime),
    //                 endTime: formatBackendTimeToForm(slot.endTime),
    //                 maxPatients: slot.maxPatients,
    //                 time: `${formatBackendTimeToForm(
    //                   slot.startTime
    //                 )} - ${formatBackendTimeToForm(slot.endTime)}`,
    //               })) || [],
    //           afternoon:
    //             backendDay.timeSlots
    //               ?.filter((slot) => {
    //                 const hour = parseInt(slot.startTime.split(":")[0], 10);
    //                 return hour >= 12 && hour < 18;
    //               })
    //               .map((slot) => ({
    //                 startTime: formatBackendTimeToForm(slot.startTime),
    //                 endTime: formatBackendTimeToForm(slot.endTime),
    //                 maxPatients: slot.maxPatients,
    //                 time: `${formatBackendTimeToForm(
    //                   slot.startTime
    //                 )} - ${formatBackendTimeToForm(slot.endTime)}`,
    //               })) || [],
    //           evening:
    //             backendDay.timeSlots
    //               ?.filter((slot) => {
    //                 const hour = parseInt(slot.startTime.split(":")[0], 10);
    //                 return hour >= 18 || hour < 6;
    //               })
    //               .map((slot) => ({
    //                 startTime: formatBackendTimeToForm(slot.startTime),
    //                 endTime: formatBackendTimeToForm(slot.endTime),
    //                 maxPatients: slot.maxPatients,
    //                 time: `${formatBackendTimeToForm(
    //                   slot.startTime
    //                 )} - ${formatBackendTimeToForm(slot.endTime)}`,
    //               })) || [],
    //         },
    //       };
    //     }
    //   });
    //   return mappedAvailability;
    // };

    const mapBackendWorkingDaysToForm = (
      backendWorkingDays?: MedicalStaffDto["workingDays"]
    ) => {
      const mappedAvailability = [...defaultAvailability];

      backendWorkingDays?.forEach((backendDay) => {
        const formDayIndex = mappedAvailability.findIndex(
          (d) => d.day.toLowerCase() === backendDay.dayOfWeek.toLowerCase()
        );
        if (formDayIndex !== -1) {
          mappedAvailability[formDayIndex] = {
            day: mappedAvailability[formDayIndex].day,
            enabled: backendDay.isActive,
            slots: {
              morning:
                backendDay.timeSlots
                  ?.filter((slot) => {
                    const hour = parseInt(slot.startTime.split(":")[0], 10);
                    return hour >= 6 && hour < 12;
                  })
                  .map((slot) => ({
                    startTime: formatBackendTimeToForm(slot.startTime),
                    endTime: formatBackendTimeToForm(slot.endTime),
                    maxPatients: slot.maxPatients,
                    time: `${formatBackendTimeToForm(
                      slot.startTime
                    )} - ${formatBackendTimeToForm(slot.endTime)}`,
                  })) || [],
              afternoon:
                backendDay.timeSlots
                  ?.filter((slot) => {
                    const hour = parseInt(slot.startTime.split(":")[0], 10);
                    return hour >= 12 && hour < 18;
                  })
                  .map((slot) => ({
                    startTime: formatBackendTimeToForm(slot.startTime),
                    endTime: formatBackendTimeToForm(slot.endTime),
                    maxPatients: slot.maxPatients,
                    time: `${formatBackendTimeToForm(
                      slot.startTime
                    )} - ${formatBackendTimeToForm(slot.endTime)}`,
                  })) || [],
              evening:
                backendDay.timeSlots
                  ?.filter((slot) => {
                    const hour = parseInt(slot.startTime.split(":")[0], 10);
                    return hour >= 18 || hour < 6;
                  })
                  .map((slot) => ({
                    startTime: formatBackendTimeToForm(slot.startTime),
                    endTime: formatBackendTimeToForm(slot.endTime),
                    maxPatients: slot.maxPatients,
                    time: `${formatBackendTimeToForm(
                      slot.startTime
                    )} - ${formatBackendTimeToForm(slot.endTime)}`,
                  })) || [],
            },
          };
        }
      });
      return mappedAvailability;
    };

    // // Helper to convert base64 string to File object for profilePhoto
    // const base64ToFile = (
    //   base64String: string,
    //   filename: string,
    //   mimeType: string
    // ): File => {
    //   const byteCharacters = atob(base64String);
    //   const byteNumbers = new Array(byteCharacters.length);
    //   for (let i = 0; i < byteCharacters.length; i++) {
    //     byteNumbers[i] = byteCharacters.charCodeAt(i);
    //   }
    //   const byteArray = new Uint8Array(byteNumbers);
    //   const blob = new Blob([byteArray], { type: mimeType });
    //   return new File([blob], filename, { type: mimeType });
    // };

    // // Determine profile photo and documents
    // let profilePhotoFile: File | null = null;
    // if (initialData?.images && initialData.images.length > 0) {
    //   const base64Image = initialData.images[0];
    //   const mimeType = base64Image.startsWith("/9j/")
    //     ? "image/jpeg"
    //     : "image/png";
    //   profilePhotoFile = base64ToFile(base64Image, "profile.jpg", mimeType);
    // }

    // let documentFiles: { file: File; base64: string }[] = [];
    // if (initialData?.documents && initialData.documents.length > 0) {
    //   documentFiles = initialData.documents.map((docBase64) => {
    //     const mimeType = docBase64.startsWith("/9j/")
    //       ? "image/jpeg"
    //       : "image/png";
    //     return {
    //       file: base64ToFile(docBase64, "document.jpg", mimeType),
    //       base64: docBase64,
    //     };
    //   });
    // }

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
    let profilePhotoFile: File | null = null;
    if (initialData?.images && initialData.images.length > 0) {
      const base64Image = initialData.images[0];
      const mimeType = base64Image.startsWith("/9j/")
        ? "image/jpeg"
        : "image/png";
      profilePhotoFile = base64ToFile(base64Image, "profile.jpg", mimeType);
    }

    let documentFiles: { file: File; base64: string }[] = [];
    if (initialData?.documents && initialData.documents.length > 0) {
      documentFiles = initialData.documents.map((docBase64) => {
        const mimeType = docBase64.startsWith("/9j/")
          ? "image/jpeg"
          : "image/png";
        return {
          file: base64ToFile(docBase64, "document.jpg", mimeType),
          base64: docBase64,
        };
      });
    }
    const fullName = initialData?.fullName || "";
    const formData = {
      basicInfo: {
        firstName: fullName, // Use full name instead of splitting
        lastName: "", // Leave empty since we're using fullName in firstName
        role: (initialData?.category as any) || "",
        gender: (initialData?.gender as any) || "",
        age: initialData?.age?.toString() || "",
        phone: initialData?.phoneNumber || "",
        email: initialData?.email || "",
        departments: initialData?.department ? [initialData.department] : [],
        address: initialData?.address || "",
        profilePhoto: profilePhotoFile
          ? { file: profilePhotoFile, base64: initialData.images?.[0] || "" }
          : null,
        purpose: "",
      },
      qualifications: {
        degrees: initialData?.degrees?.split(", ").filter(Boolean) || [],
        specializations: initialData?.specializations
          ? [initialData.specializations]
          : [],
        nmc: initialData?.nmcNumber || "",
        experience: initialData?.experience?.toString() || "",
        patientsServed: initialData?.patientsServed?.toString() || "",
        department: initialData?.department || "",
        documents: documentFiles,
      },
      availability: {
        isActive: initialData?.doctorStatus ?? true,
        availability: mapBackendWorkingDaysToForm(initialData?.workingDays),
        consultationFee: initialData?.consultationFee?.toString() || "",
        followUpFee: initialData?.followUpFee?.toString() || "",
      },
    };

    console.log("🔍 getDefaultValues result:", formData);
    return formData;

    // return {
    //   basicInfo: {
    //     firstName: initialData?.fullName?.split(" ")[0] || "",
    //     lastName: initialData?.fullName?.split(" ").slice(1).join(" ") || "",
    //     role: initialData?.category as any,
    //     gender: initialData?.gender as any,
    //     age: initialData?.age?.toString() || "",
    //     phone: initialData?.phoneNumber || "",
    //     email: initialData?.email || "",
    //     departments: initialData?.department ? [initialData.department] : [],
    //     address: initialData?.address || "",
    //     profilePhoto: profilePhotoFile
    //       ? { file: profilePhotoFile, base64: initialData.images?.[0] || "" }
    //       : null,
    //     purpose: "",
    //   },
    //   qualifications: {
    //     degrees: initialData?.degrees?.split(", ").filter(Boolean) || [],
    //     specializations: initialData?.specializations
    //       ? [initialData.specializations]
    //       : [],
    //     nmc: initialData?.nmcNumber || "",
    //     experience: initialData?.experience?.toString() || "",
    //     patientsServed: initialData?.patientsServed?.toString() || "",
    //     department: initialData?.department || "",
    //     documents: documentFiles,
    //   },
    //   availability: {
    //     isActive: initialData?.doctorStatus ?? true,
    //     availability: mapBackendWorkingDaysToForm(initialData?.workingDays),
    //     consultationFee: initialData?.consultationFee?.toString() || "",
    //     followUpFee: initialData?.followUpFee?.toString() || "",
    //   },
    // };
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
      // Reset form with edit data
      reset(editData);
      // Go to first step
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
      console.log("🔍 Resetting form with initialFormData:", initialFormData);
      const defaultVals = getDefaultValues(initialFormData);
      reset(defaultVals);
      console.log("🔍 Form reset complete. New values:", getValues());
    }
  }, [initialFormData, reset, getValues]);

  useEffect(() => {
    const currentValues = getValues();
    console.log("🔍 Current form values:", currentValues);
    console.log("🔍 Basic info values:", currentValues.basicInfo);
  }, [getValues, initialFormData]);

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

  useEffect(() => {
    if (initialFormData) {
      console.log("🔍 Resetting form with initialFormData:", initialFormData);
      const defaultVals = getDefaultValues(initialFormData);
      console.log("🔍 Calculated defaultVals:", defaultVals);
      reset(defaultVals);
      console.log("🔍 Form reset complete. New values:", getValues());
    }
  }, [initialFormData, reset, getValues]);

  // Effect to monitor form values (keep this for debugging)
  useEffect(() => {
    const currentValues = getValues();
    console.log("🔍 Current form values:", currentValues);
    console.log("🔍 Basic info values:", currentValues.basicInfo);
  }, [getValues, initialFormData]);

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

  useEffect(() => {
    if (initialFormData) {
      console.log("🔍 Resetting form with initialFormData:", initialFormData);
      const defaultVals = getDefaultValues(initialFormData);
      console.log("🔍 Calculated defaultVals:", defaultVals);

      // Reset the entire form
      reset(defaultVals);

      // Manually set controller fields that might not reset properly
      setTimeout(() => {
        console.log("🔍 Manually setting controller values...");

        // Set qualifications fields
        if (defaultVals.qualifications.degrees) {
          setValue(
            "qualifications.degrees",
            defaultVals.qualifications.degrees
          );
        }
        if (defaultVals.qualifications.specializations) {
          setValue(
            "qualifications.specializations",
            defaultVals.qualifications.specializations
          );
        }
        if (defaultVals.qualifications.documents) {
          setValue(
            "qualifications.documents",
            defaultVals.qualifications.documents
          );
        }

        // Set availability fields
        if (defaultVals.availability.isActive !== undefined) {
          setValue("availability.isActive", defaultVals.availability.isActive);
        }
        if (defaultVals.availability.availability) {
          setValue(
            "availability.availability",
            defaultVals.availability.availability
          );
        }

        console.log("🔍 Manual field setting complete");

        // Check final values
        const finalValues = getValues();
        console.log("🔍 Final form values after manual setting:");
        console.log(
          "  - qualifications.degrees:",
          finalValues.qualifications?.degrees
        );
        console.log(
          "  - qualifications.specializations:",
          finalValues.qualifications?.specializations
        );
        console.log(
          "  - availability.isActive:",
          finalValues.availability?.isActive
        );
        console.log(
          "  - availability.availability:",
          finalValues.availability?.availability
        );
      }, 50); // Small delay to ensure reset completes first
    }
  }, [initialFormData, reset, setValue, getValues]);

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

  console.log("🔍 AddMedicalStaffForm - initialFormData:", initialFormData);
  console.log("🔍 AddMedicalStaffForm - editData:", editData);
  console.log("🔍 AddMedicalStaffForm - isEditing:", isEditing);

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
