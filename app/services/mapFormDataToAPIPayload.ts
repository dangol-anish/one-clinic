import { ClinicOnboardingPayload } from "./clinicService";

// Utility to convert File to Base64
const fileToBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

export const mapFormDataToAPIPayload = async (
  formData: any
): Promise<ClinicOnboardingPayload> => {
  // Backend enums
  type BackendClinicType =
    | "dental"
    | "gynecology_obstetrics"
    | "neurology"
    | "orthopedic"
    | "ophthalmology"
    | "dermatology"
    | "gastroenterology"
    | "fertility_ivf"
    | "homeopathy"
    | "cardiology"
    | "ent_clinics"
    | "other";

  const roleMapping: Record<
    string,
    "clinic_owner" | "medical_staff" | "receptionist"
  > = {
    "I am a Clinic Owner": "clinic_owner",
    "I am a Medical Staff": "medical_staff",
    "I am a Receptionist": "receptionist",
  };

  const clinicTypeMapping: Record<string, BackendClinicType> = {
    Dental: "dental",
    Gynecology: "gynecology_obstetrics",
    Cardiology: "cardiology",
    Pediatrics: "other",
    ENT: "ent_clinics",
    Orthopedics: "orthopedic",
    Dermatology: "dermatology",
    Neurology: "neurology",
    Oncology: "other",
    Psychiatry: "other",
    General: "other",
    Urology: "other",
  };

  const domainOptionMapping: Record<
    string,
    "have_domain" | "register_domain" | "use_subdomain"
  > = {
    "I have my own domain": "have_domain",
    "I want to register domain": "register_domain",
    "I want to use sub-domain": "use_subdomain",
  };

  const planTypeMapping: Record<string, "free_trial" | "premium" | "custom"> = {
    "Basic Plan": "free_trial",
    "Standard Plan": "premium",
    "Premium Plan": "custom",
  };

  // Map clinic type
  const selectedClinicType = formData.clinicType?.[0];
  const mappedClinicType: BackendClinicType =
    selectedClinicType && clinicTypeMapping[selectedClinicType]
      ? clinicTypeMapping[selectedClinicType]
      : "other";

  // Convert photo to Base64 if exists
  let base64Photo: string | undefined = undefined;
  if (formData.photo?.[0]) {
    try {
      base64Photo = await fileToBase64(formData.photo[0]);
    } catch (err) {
      console.error("Failed to convert photo to Base64", err);
    }
  }

  const planType = planTypeMapping[formData.plan];

  const basePayload = {
    clinicAdminType: roleMapping[formData.role],
    clinicLogo: base64Photo ?? undefined,
    clinicAddress: formData.address ?? undefined,
    clinicType: mappedClinicType,
    domainOption: domainOptionMapping[formData.domainOption] ?? undefined,
    domainName: formData.preferredDomain ?? undefined,
    preferredDomainName: formData.preferredDomain ?? undefined,
    subdomainName: formData.preferredDomain ?? undefined,
    expectedAppointments: formData.appointmentExpectation ?? undefined,
    themePrimaryColor: formData.primaryColor ?? undefined,
    themeSecondaryColor: formData.secondaryColor ?? undefined,
    planType: planType,
  };

  // Only add custom plan fields if plan type is custom
  if (planType === "custom") {
    return {
      ...basePayload,
      customPlanDoctors: formData.customPlanDoctors ?? 100,
      customPlanStaff: formData.customPlanStaff ?? 100,
      customPlanStorage: formData.customPlanStorage ?? 100,
      customPlanPrice: formData.customPlanPrice ?? 100,
    };
  }

  // For non-custom plans, don't include custom fields at all
  return basePayload;
};
