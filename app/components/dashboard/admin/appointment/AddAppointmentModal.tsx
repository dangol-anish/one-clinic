import React, { useEffect, useState } from "react";
import styled from "@emotion/styled";
import { useForm } from "react-hook-form";
import {
  AiOutlineClose,
  AiOutlineCheck,
  AiOutlineClockCircle,
  AiOutlineUser,
} from "react-icons/ai";
import Image from "next/image";
import Treatment from "@/public/dashboard/appointment/category/Treatment.svg";
import Doctor from "@/public/dashboard/appointment/category/Doctor.svg";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Profile from "@/public/dashboard/appointment/profile/Profile.svg";
import { format } from "date-fns";
import { GiSandsOfTime } from "react-icons/gi";
import { MdOutlineDateRange } from "react-icons/md";
import { IoMdTime } from "react-icons/io";
import QRLogo from "@/public/dashboard/appointment/category/QR.svg";
import SuccessIcon from "@/public/dashboard/appointment/category/Success.svg";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/app/store/store";
import { fetchAppointmentsByClinic } from "@/app/store/slices/appointmentSlice";
import {
  fetchServicesForAppointment,
  fetchDoctorsForProcedure,
  setSelectedService,
  setSelectedDoctor,
  setAppointmentDetails,
  Service as ReduxService,
  Doctor as ReduxDoctor,
  ServiceType,
  fetchAvailableTimeSlots,
  bookAppointment,
  fetchLabTimeSlots,
  bookLabTestAppointment,
} from "@/app/store/slices/appointmentBookingSlice";
import { toast } from "react-toastify";
import { transformAppointmentDataForAPI } from "@/app/utils/transformAppointmentData";
import { base64ToDataUrl } from "@/app/utils/base64ToUrl";
import { getAvatarSrc } from "@/app/utils/imageUtils";
import { getClinicQrCode } from "@/app/services/clinicService";

interface AddAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  patientId?: string;
  patientName?: string;
}

const DatePickerWrapper = styled.div`
  margin-top: 1em;

  .react-datepicker {
    border: none;
  }

  .react-datepicker__header {
    background-color: var(--foundation);
    border-bottom: none;
    border-radius: 10px;
  }

  .react-datepicker__day--highlighted {
    background-color: var(--foundation) !important;
    border: 1px solid var(--color-primary);
    color: var(--color-primary) !important;
    border-radius: 4px;
  }

  .react-datepicker__day--highlighted:hover {
    background-color: var(--color-primary) !important;
    color: white !important;
    opacity: 0.8;
  }

  .react-datepicker__day--selected {
    background-color: var(--color-primary) !important;
    color: white !important;
    border-radius: 4px;
  }

  .react-datepicker__day--selected:hover {
    background-color: var(--color-primary) !important;
    opacity: 0.9;
  }

  .has-availability {
    background-color: var(--color-primary) !important;
    color: white !important;
    border-radius: 4px;
  }

  .has-availability:hover {
    background-color: var(--color-primary) !important;
    opacity: 0.8;
  }
`;

const ModalOverlay = styled.div<{ isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.2);
  display: ${({ isOpen }) => (isOpen ? "flex" : "none")};
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContainer = styled.div`
  border-radius: 24px;
  display: flex;
  flex-direction: column;
  width: 90%;
  max-width: 580px;
  background: linear-gradient(245deg, #fff 0%, #fff8f1 97.81%);
  position: relative;
  padding: 24px 20px 20px 20px;
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 22px;
  cursor: pointer;
  color: #666;
  &:hover {
    color: #333;
  }
`;

const StepHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1em;
  background: white;
  padding: 0.5em;
  border-radius: 16px;
`;

const StepLine = styled.div<{ completed: boolean }>`
  flex: 1;
  height: 2px;
  background: ${({ completed }) =>
    completed ? "var(--color-primary)" : "#c0bfc7"};
  margin: 0 8px;
`;

const StepItem = styled.div<{ active: boolean; completed: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  color: ${({ active, completed }) =>
    active || completed ? "var(--color-primary)" : "#c0bfc7"};
  font-weight: ${({ active }) => (active ? "700" : "600")};
  font-size: 12px;
`;

const StepCircle = styled.div<{ active: boolean; completed: boolean }>`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid
    ${({ active, completed }) =>
      active || completed ? "var(--color-primary)" : "#c0bfc7"};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
  background: #fff;
  color: ${({ active, completed }) =>
    active || completed ? "var(--color-primary)" : "#c0bfc7"};
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const SeparatorContainer = styled.div`
  display: flex;
  gap: 1em;
`;

const LeftContainer = styled.div`
  width: 50%;
  background: white;
  display: flex;
  flex-direction: column;
  padding: 1em;
  gap: 0.5em;
  border-radius: 16px;
`;

const RightContainer = styled.div`
  width: 50%;
  background: white;
  display: flex;
  flex-direction: column;
  padding: 1em;
  gap: 0.5em;
  border-radius: 16px;
`;

const DateAndTimeContainer = styled.div``;

const DateContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: white;
  padding: 8px;
  border-radius: 12px;
`;

const TimeContainer = styled.div`
  background: white;
  padding: 8px;
  border-radius: 12px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: #333;
`;

const LabelTime = styled.label`
  font-size: 16px;
  font-weight: 600;
  color: #333;
`;

const SuccessDescription = styled.label``;

const AppointmentFirstRow = styled.div`
  background: white;
  border: 1px solid var(--stroke);
  border-radius: 12px;
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 2px 10px;
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  font-size: 14px;
  outline: none;
  resize: vertical;
  min-height: 60px;
  &:focus {
    border-color: var(--color-primary);
  }
`;

const FormContainer = styled.div``;

const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  height: 400px;
  overflow-y: auto;
  padding: 8px;
  -ms-overflow-style: none;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

const SuccessContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5em;
  background: white;
  padding: 1em;
  border-radius: 12px;
`;

const CategoryBox = styled.div<{ selected?: boolean }>`
  background: ${({ selected }) => (selected ? "var(--stroke)" : "#fff")};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  padding: 8px 4px;
  height: 120px;
  cursor: pointer;
  transition: all 0.2s;
`;

const CategoryBoxSmall = styled.div<{ selected?: boolean }>`
  background: ${({ selected }) => (selected ? "var(--stroke)" : "#fff")};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  padding: 8px 4px;
  height: 50px;
  cursor: pointer;
  transition: all 0.2s;
`;

const CategoryText = styled.div`
  text-align: center;
  font-size: 12px;
`;

const DoctorName = styled.div`
  font-size: 14px;
  font-weight: 600;
`;

const AppointmentDoctorDetails = styled.div`
  display: flex;
  font-size: 12px;
`;

const AppointmentDoctorTime = styled.div`
  display: flex;
  font-size: 12px;
  color: var(--color-primary);
  align-items: center;
`;

const AppointmentDoctorServed = styled.div`
  display: flex;
  align-items: center;
  padding-left: 0.5em;
  color: var(--color-primary);
`;

const ImageWrapper = styled.div`
  width: 60px;
  height: 60px;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  overflow: hidden;
`;

const ButtonRow = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 16px;
`;

const Button = styled.button<{ variant?: "primary" | "outline" }>`
  padding: 6px 24px;
  border-radius: 12px;
  font-size: 14px;
  cursor: pointer;
  background: ${({ variant }) =>
    variant === "outline" ? "white" : "var(--color-primary)"};
  color: ${({ variant }) =>
    variant === "outline" ? "var(--color-primary)" : "white"};
  border: 1px solid var(--color-primary);

  &:hover {
    background: ${({ variant }) =>
      variant === "outline" ? "var(--color-primary)" : "white"};
    color: ${({ variant }) =>
      variant === "outline" ? "white" : "var(--color-primary)"};
  }
`;

const AppointmentRight = styled.div`
  display: flex;
  flex-direction: column;
`;

const AppointmentDoctorName = styled.div`
  font-size: 14px;
`;

const AppointmentCardDoctor = styled.div`
  display: flex;
  gap: 1em;
  border: 1px solid var(--stroke);
  padding: 0.5em;
  border-radius: 12px;
  background: var(--stroke);
`;

const AppointmentDoctorSpecialty = styled.div`
  font-size: 12px;
  color: var(--text-secondary);
`;

const AppointmentLeft = styled.div``;

const InnerFirstRow = styled.div`
  display: flex;
  gap: 1em;
  padding: 0.5em;
`;

const FirstRowText = styled.div`
  font-size: 14px;
`;

const TreatmentName = styled.div`
  font-weight: 600;
`;

const TreatmentTime = styled.div`
  color: var(--color-highlight);
  display: flex;
  align-items: center;
  gap: 0.5em;
`;

const InnerSecondRow = styled.div`
  padding: 0.5em;
  padding-top: 0;
`;

const InnerSecondRowBox = styled.div`
  background: var(--color-secondary);
  border-radius: 12px;
  padding: 0.5em;
`;

const SecText = styled.div`
  font-size: 12px;
  color: var(--text-secondary);
`;

const DateText = styled.div`
  font-size: 14px;
  color: var(--color-primary);
  display: flex;
  align-items: center;
  gap: 0.5em;
`;

const TimeText = styled.div`
  font-size: 14px;
  color: var(--color-primary);
  display: flex;
  align-items: center;
  gap: 0.5em;
`;

const PatientContainer = styled.div`
  border: 1px solid var(--stroke);
  display: flex;
  gap: 0.5em;
  padding: 0.5em;
  border-radius: 12px;
`;

const PriceSection = styled.div`
  display: flex;
  font-size: 16px;
  font-weight: 600;
  justify-content: space-between;
  color: var(--color-primary);
`;

const PriceLeft = styled.div``;
const PriceRight = styled.div``;

const ActiveTab = styled.div`
  display: flex;
  width: 100%;
  gap: 1em;
  margin-bottom: 1em;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--stroke);
  padding: 0.4em;
`;

const ActiveTabSmall = styled.div`
  display: flex;
  gap: 0.5em;
`;

const TabButton = styled.button<{ active?: boolean }>`
  flex: 1;
  border: 1px solid
    ${({ active }) => (active ? "var(--color-primary)" : "#fff")};
  color: ${({ active }) => (active ? "var(--color-primary)" : "#000")};
  background: ${({ active }) => (active ? "var(--foundation)" : "white")};
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s;
  position: relative;
  border-radius: 8px;
  padding: 0.5em 0;
`;

const TabButtonSmall = styled.button<{ active?: boolean }>`
  border: 1px solid
    ${({ active }) => (active ? "var(--color-primary)" : "var(--foundation)")};
  color: ${({ active }) => (active ? "white" : "var(--color-primary)")};
  background: ${({ active }) => (active ? "var(--color-primary)" : "white")};
  cursor: pointer;
  font-weight: 400;
  transition: all 0.2s;
  position: relative;
  border-radius: 8px;
  padding: 0.1em 0.5em;
  font-size: 14px;
`;

const Divider = styled.div`
  width: 100%;
  height: 1px;
  background-color: var(--stroke);
  margin: 16px 0;
`;

const PatientPhoto = styled.div``;
const PatientDetails = styled.div``;

const PatientDetailsInner = styled.div`
  display: flex;
  justify-content: flex-start;
  gap: 1em;
  font-size: 12px;
`;

const PatientName = styled.div``;

const PatientEmail = styled.div`
  font-size: 12px;
  color: var(--text-secondary);
`;

const PatientAge = styled.div`
  font-size: 12px;
`;

const PatientGender = styled.div`
  font-size: 12px;
`;

const PatientBloodGroup = styled.div`
  font-size: 12px;
`;

const TimeSlotGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-top: 8px;
`;

const TimeSlotSubHeading = styled.h4`
  color: var(--Highlight, #f59080);
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%;
  grid-column: 1 / -1;
  text-align: left;
`;

const steps = [
  "Select Service",
  "Select Doctor",
  "Select Date & Time",
  "Payment",
  "Booking Confirmed",
];

interface AppointmentForm {
  patientName: string;
  patientId: string;
  date: string;
  time: string;
  timeSlotId: number;
  doctor: string;
  reason: string;
  appointmentType: "New" | "Follow-up" | "Emergency";
}

const AddAppointmentModal: React.FC<AddAppointmentModalProps> = ({
  isOpen,
  onClose,
  patientId = "",
  patientName = "",
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const {
    selectedPatient,
    labTests,
    procedures,
    products,
    selectedService,
    doctors,
    selectedDoctor,
    availableTimeSlots,
    labTimeSlots,
    clinicId: reduxClinicId,
    appointmentDate,
    appointmentTime,
    appointmentType,
    reason,
  } = useSelector((state: RootState) => state.appointmentBooking);
  const clinic = useSelector((state: RootState) => state.clinic.clinic);
  const clinicId = clinic?.data?.id;

  const [activeTab, setActiveTab] = useState<ServiceType>(ServiceType.LAB_TEST);
  const [step, setStep] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<string>("");
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);

  useEffect(() => {
    if (step === 1) {
      console.log(
        "--- DOCTOR LIST RECEIVED FROM BACKEND ---",
        JSON.stringify(doctors, null, 2)
      );
    }
  }, [doctors, step]);

  const { register, handleSubmit, watch, reset, setValue } =
    useForm<AppointmentForm>({
      defaultValues: {
        patientName,
        patientId,
        date: "",
        time: "",
        doctor: "",
        reason: "",
        appointmentType: "New",
      },
    });

  useEffect(() => {
    const fetchQrCode = async () => {
      if (paymentMethod === "Online" && clinicId) {
        try {
          console.log(`Fetching QR code for clinic ID: ${clinicId}`);
          const url = await getClinicQrCode(String(clinicId));
          console.log("--- QR Code URL Received ---");
          console.log(url);
          console.log("-----------------------------");
          setQrCodeUrl(url);
        } catch (error) {
          console.error("Error fetching QR code:", error);
          toast.error(
            "Could not load the clinic's QR code for online payment."
          );
        }
      }
    };

    fetchQrCode();
  }, [paymentMethod, clinicId]);

  useEffect(() => {
    if (isOpen && clinicId) {
      dispatch(fetchServicesForAppointment(clinicId));
    }
    if (isOpen && activeTab === ServiceType.LAB_TEST) {
      dispatch(fetchLabTimeSlots());
    }
  }, [isOpen, clinicId, dispatch, activeTab]);

  useEffect(() => {
    if (selectedService?.serviceType === ServiceType.PROCEDURE && clinicId) {
      dispatch(
        fetchDoctorsForProcedure({ clinicId, procedureId: selectedService.id })
      );
    }
  }, [selectedService, clinicId, dispatch]);

  useEffect(() => {
    if (selectedDoctor) {
      dispatch(fetchAvailableTimeSlots(selectedDoctor.id));
    }
  }, [selectedDoctor, dispatch]);

  const formValues = watch();

  const uniqueDates = Array.from(
    new Set(availableTimeSlots.map((slot: any) => slot.date))
  );
  const highlightedDates = uniqueDates.map((dateString: string) => {
    const date = new Date(dateString + "T00:00:00");
    return date;
  });

  const onSubmit = (data: AppointmentForm) => {
    console.log("Form final submission data:", data);
    setStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const handleNext = async () => {
    const currentFormData = {
      selectedPatient,
      selectedService,
      selectedDoctor,
      clinicId: reduxClinicId,
      appointmentDate: formValues.date,
      appointmentTime: formValues.time,
    };

    if (step === 0) {
      if (!selectedService) {
        toast.error("Please select a service to continue.");
        return;
      }
      if (selectedService.serviceType === ServiceType.LAB_TEST) {
        console.log("Step 0 (Select Lab Test) Data:", currentFormData);
        setStep(2);
        return;
      }
      if (selectedService.serviceType === ServiceType.PRODUCT) {
        console.log("Step 0 (Select Product) Data:", currentFormData);
        setStep(3);
        return;
      }
      console.log("Step 0 (Select Service) Data:", currentFormData);
      setStep((s) => s + 1);
    } else if (step === 1) {
      if (!selectedDoctor) {
        toast.error("Please select a doctor to continue.");
        return;
      }
      console.log("Step 1 (Select Doctor) Data:", currentFormData);
      setStep((s) => s + 1);
    } else if (step === 2) {
      if (!formValues.date) {
        toast.error("Please select a date to continue.");
        return;
      }
      if (!formValues.time) {
        toast.error("Please select a time slot to continue.");
        return;
      }
      dispatch(
        setAppointmentDetails({
          appointmentDate: formValues.date,
          appointmentTime: formValues.time,
          appointmentType: formValues.appointmentType,
          reason: formValues.reason,
        })
      );
      console.log("Step 2 (Select Date & Time) Data:", currentFormData);
      setStep((s) => s + 1);
    } else if (step === 3) {
      if (!paymentMethod) {
        toast.error("Please select a payment method.");
        return;
      }

      if (selectedService?.serviceType === ServiceType.LAB_TEST) {
        const formatForAPI = (text: string) => {
          return text.toUpperCase().replace(/[-\s]/g, "_");
        };

        const labTestAppointmentData = {
          patientId: selectedPatient.id,
          serviceId: selectedService.id,
          serviceType: ServiceType.LAB_TEST,
          appointmentDate: formValues.date,
          timeSlotId: formValues.timeSlotId,
          appointmentType: formatForAPI(formValues.appointmentType),
          paymentMethod: formatForAPI(paymentMethod),
          remarks: formValues.reason,
        };
        console.log(
          "Sending Lab Test Appointment Data:",
          labTestAppointmentData
        );
        try {
          await dispatch(
            bookLabTestAppointment(labTestAppointmentData)
          ).unwrap();
          toast.success("Lab test appointment booked successfully!");
          if (clinicId) {
            dispatch(fetchAppointmentsByClinic(String(clinicId)));
          }
          setStep((s) => s + 1);
        } catch (error: any) {
          toast.error(error || "Failed to book lab test appointment.");
        }
      } else {
        const finalAppointmentData = {
          selectedPatient,
          selectedService,
          selectedDoctor,
          appointmentDate,
          appointmentTime,
          appointmentType: formValues.appointmentType,
          reason,
          paymentMethod,
          availableTimeSlots,
        };

        const transformedData =
          transformAppointmentDataForAPI(finalAppointmentData);

        if (transformedData) {
          try {
            await dispatch(bookAppointment(transformedData)).unwrap();
            toast.success("Appointment booked successfully!");
            if (clinicId) {
              dispatch(fetchAppointmentsByClinic(String(clinicId)));
            }
            setStep((s) => s + 1);
          } catch (error: any) {
            toast.error(error || "Failed to book appointment.");
          }
        } else {
          toast.error(
            "Could not create appointment. Please check the details."
          );
        }
      }
    } else {
      console.log(`Step ${step} Data:`, currentFormData);
      setStep((s) => Math.min(s + 1, steps.length - 1));
    }
  };

  const handleBack = () => {
    if (step === 3 && selectedService?.serviceType === ServiceType.PRODUCT) {
      setStep(0);
    } else if (
      step === 2 &&
      selectedService?.serviceType === ServiceType.LAB_TEST
    ) {
      setStep(0);
    } else {
      setStep((s) => Math.max(s - 1, 0));
    }
  };

  const getFilteredServices = (): ReduxService[] => {
    switch (activeTab) {
      case ServiceType.LAB_TEST:
        return labTests.map((test) => {
          console.log("LAB_TEST - raw images:", test.images);
          const imageUrl = getAvatarSrc(test.images);
          console.log("LAB_TEST - generated imageUrl:", imageUrl);
          return {
            ...test,
            id: test.id,
            name: test.testName,
            serviceType: ServiceType.LAB_TEST,
            price: parseFloat(test.testCost),
            imageUrl: imageUrl,
          };
        });
      case ServiceType.PROCEDURE:
        return procedures.map((procedure) => {
          console.log("PROCEDURE - raw images:", procedure.images);
          const imageUrl = getAvatarSrc(procedure.images);
          console.log("PROCEDURE - generated imageUrl:", imageUrl);
          return {
            ...procedure,
            id: procedure.id,
            name: procedure.procedureName,
            serviceType: ServiceType.PROCEDURE,
            price: parseFloat(procedure.procedureCost),
            imageUrl: imageUrl,
          };
        });
      case ServiceType.PRODUCT:
        return products.map((product) => {
          console.log("PRODUCT - raw images:", product.images);
          const imageUrl = getAvatarSrc(product.images);
          console.log("PRODUCT - generated imageUrl:", imageUrl);
          return {
            ...product,
            id: product.id,
            name: product.productName,
            serviceType: ServiceType.PRODUCT,
            price: parseFloat(product.cost),
            imageUrl: imageUrl,
          };
        });
      default:
        return [];
    }
  };

  return (
    <ModalOverlay isOpen={isOpen}>
      <ModalContainer>
        <ModalHeader>
          <CloseButton onClick={onClose}>
            <AiOutlineClose />
          </CloseButton>
        </ModalHeader>
        <StepHeader>
          {steps.map((label, idx) => (
            <React.Fragment key={idx}>
              <StepItem active={idx === step} completed={idx < step}>
                <StepCircle active={idx === step} completed={idx < step}>
                  <AiOutlineCheck size={12} />
                </StepCircle>
                {label}
              </StepItem>
              {idx < steps.length - 1 && <StepLine completed={idx < step} />}
            </React.Fragment>
          ))}
        </StepHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          {step === 0 && (
            <FormGroup>
              <ActiveTab>
                <TabButton
                  type="button"
                  active={activeTab === ServiceType.LAB_TEST}
                  onClick={() => setActiveTab(ServiceType.LAB_TEST)}
                >
                  Lab Test
                </TabButton>
                <TabButton
                  type="button"
                  active={activeTab === ServiceType.PRODUCT}
                  onClick={() => setActiveTab(ServiceType.PRODUCT)}
                >
                  Product
                </TabButton>
                <TabButton
                  type="button"
                  active={activeTab === ServiceType.PROCEDURE}
                  onClick={() => setActiveTab(ServiceType.PROCEDURE)}
                >
                  Procedure
                </TabButton>
              </ActiveTab>

              <FormContainer>
                <CategoryGrid>
                  {getFilteredServices().map((service) => (
                    <CategoryBox
                      key={service.id}
                      selected={selectedService?.id === service.id}
                      onClick={() => dispatch(setSelectedService(service))}
                    >
                      <ImageWrapper>
                        <Image
                          src={service.imageUrl}
                          alt={service.name}
                          width={60}
                          height={60}
                          style={{
                            objectFit: "cover",
                            width: "100%",
                            height: "100%",
                          }}
                        />
                      </ImageWrapper>
                      <CategoryText>{service.name}</CategoryText>
                    </CategoryBox>
                  ))}
                </CategoryGrid>
              </FormContainer>
            </FormGroup>
          )}

          {step === 1 && (
            <FormGroup>
              <FormContainer>
                <CategoryGrid
                  style={{
                    gridTemplateColumns: "repeat(2, 1fr)",
                    height: "400px",
                    overflowY: "auto",
                  }}
                >
                  {doctors.map((doctor) => (
                    <CategoryBox
                      key={doctor.id}
                      selected={selectedDoctor?.id === doctor.id}
                      onClick={() => dispatch(setSelectedDoctor(doctor))}
                    >
                      <ImageWrapper>
                        <Image
                          src={getAvatarSrc(doctor.images)}
                          alt={doctor.fullName}
                          width={60}
                          height={60}
                          style={{
                            objectFit: "cover",
                            width: "100%",
                            height: "100%",
                          }}
                        />
                      </ImageWrapper>
                      <DoctorName>{doctor.fullName}</DoctorName>
                      <AppointmentDoctorDetails>
                        <AppointmentDoctorTime>
                          <AiOutlineClockCircle
                            style={{
                              marginRight: 4,
                              verticalAlign: "middle",
                            }}
                          />
                          {doctor.professionalInfo.experience || "N/A"} yrs
                        </AppointmentDoctorTime>
                        <AppointmentDoctorServed>
                          <AiOutlineUser
                            style={{
                              marginRight: 4,
                              verticalAlign: "middle",
                            }}
                          />
                          {doctor.professionalInfo.patientsServed || 0} served
                        </AppointmentDoctorServed>
                      </AppointmentDoctorDetails>
                    </CategoryBox>
                  ))}
                </CategoryGrid>
              </FormContainer>
            </FormGroup>
          )}

          {step === 2 &&
            (() => {
              const timeSlotsForSelectedDate = formValues.date
                ? availableTimeSlots.filter(
                    (timeSlot: any) => timeSlot.date === formValues.date
                  )
                : [];

              const groupTimeSlots = (slots: any[]) => {
                const morning: any[] = [];
                const afternoon: any[] = [];
                const evening: any[] = [];

                slots.forEach((slot) => {
                  const hour = new Date(
                    `2000-01-01T${slot.startTime}`
                  ).getHours();
                  if (hour < 12) {
                    morning.push(slot);
                  } else if (hour < 17) {
                    afternoon.push(slot);
                  } else {
                    evening.push(slot);
                  }
                });

                return { morning, afternoon, evening };
              };

              const { morning, afternoon, evening } = groupTimeSlots(
                timeSlotsForSelectedDate
              );

              const renderTimeSlots = (timeSlots: any[]) => {
                return timeSlots.map((timeSlot: any) => {
                  const displayTime = `${format(
                    new Date(`2000-01-01T${timeSlot.startTime}`),
                    "hh:mm a"
                  )} - ${format(
                    new Date(`2000-01-01T${timeSlot.endTime}`),
                    "hh:mm a"
                  )}`;
                  return (
                    <CategoryBoxSmall
                      key={timeSlot.scheduleId}
                      selected={formValues.time === displayTime}
                      onClick={() => setValue("time", displayTime)}
                      style={{
                        cursor: "pointer",
                        textAlign: "center",
                        borderRadius: "12px",
                        fontSize: 12,
                        background:
                          formValues.time === displayTime
                            ? "var(--foundation)"
                            : "#fff",
                        color:
                          formValues.time === displayTime
                            ? "var(--color-primary)"
                            : "#000",
                        border:
                          formValues.time === displayTime
                            ? "1px solid var(--color-primary)"
                            : "1px solid var(--stroke)",
                      }}
                    >
                      {displayTime}
                    </CategoryBoxSmall>
                  );
                });
              };



              return (
                <FormGroup>
                  <DateAndTimeContainer style={{ display: "flex", gap: "8px" }}>
                    <DateContainer style={{ flex: 1 }}>
                      <LabelTime>Select Date</LabelTime>
                      <DatePickerWrapper>
                        <DatePicker
                          minDate={new Date()}
                          selected={
                            formValues.date ? new Date(formValues.date) : null
                          }
                          onChange={(date) =>
                            setValue(
                              "date",
                              date ? format(date, "yyyy-MM-dd") : ""
                            )
                          }
                          includeDates={
                            selectedService?.serviceType ===
                            ServiceType.PROCEDURE
                              ? highlightedDates
                              : undefined
                          }
                          inline
                        />
                      </DatePickerWrapper>
                    </DateContainer>
                    <TimeContainer
                      style={{
                        flex: 1,
                        maxHeight: "310px",
                        overflowY: "auto",
                        padding: "8px",
                      }}
                    >
                      <LabelTime>Available Time Slots</LabelTime>
                      <TimeSlotGrid>
                        {selectedService?.serviceType ===
                        ServiceType.LAB_TEST ? (
                          labTimeSlots.map((timeSlot: any) => (
                            <CategoryBoxSmall
                              key={timeSlot.id}
                              selected={formValues.timeSlotId === timeSlot.id}
                              onClick={() => {
                                setValue("time", timeSlot.slotName);
                                setValue("timeSlotId", timeSlot.id);
                              }}
                              style={{
                                cursor: "pointer",
                                textAlign: "center",
                                borderRadius: "12px",
                                fontSize: 12,
                                background:
                                  formValues.timeSlotId === timeSlot.id
                                    ? "var(--foundation)"
                                    : "#fff",
                                color:
                                  formValues.timeSlotId === timeSlot.id
                                    ? "var(--color-primary)"
                                    : "#000",
                                border:
                                  formValues.timeSlotId === timeSlot.id
                                    ? "1px solid var(--color-primary)"
                                    : "1px solid var(--stroke)",
                              }}
                            >
                              {timeSlot.slotName}
                            </CategoryBoxSmall>
                          ))
                        ) : (
                          <>
                            {morning.length > 0 && (
                              <TimeSlotSubHeading>
                                Morning Slots
                              </TimeSlotSubHeading>
                            )}
                            {renderTimeSlots(morning)}

                            {afternoon.length > 0 && (
                              <TimeSlotSubHeading>
                                Afternoon Slots
                              </TimeSlotSubHeading>
                            )}
                            {renderTimeSlots(afternoon)}

                            {evening.length > 0 && (
                              <TimeSlotSubHeading>
                                Evening Slots
                              </TimeSlotSubHeading>
                            )}
                            {renderTimeSlots(evening)}
                          </>
                        )}
                      </TimeSlotGrid>
                    </TimeContainer>
                  </DateAndTimeContainer>
                  <div style={{ marginTop: "0.2em" }}>
                    <Label>Appointment Type</Label>
                    <ActiveTabSmall
                      style={{ marginTop: "0.2em", marginBottom: 0 }}
                    >
                      <TabButtonSmall
                        type="button"
                        active={formValues.appointmentType === "New"}
                        onClick={() => setValue("appointmentType", "New")}
                      >
                        New
                      </TabButtonSmall>
                      <TabButtonSmall
                        type="button"
                        active={formValues.appointmentType === "Follow-up"}
                        onClick={() => setValue("appointmentType", "Follow-up")}
                      >
                        Follow-up
                      </TabButtonSmall>
                      <TabButtonSmall
                        type="button"
                        active={formValues.appointmentType === "Emergency"}
                        onClick={() => setValue("appointmentType", "Emergency")}
                      >
                        Emergency
                      </TabButtonSmall>
                    </ActiveTabSmall>
                  </div>
                  <div style={{ marginTop: "0.2em" }}>
                    <Label>Remarks</Label>
                    <TextArea
                      style={{ marginTop: "0.2em" }}
                      {...register("reason")}
                      placeholder="Enter any remarks here..."
                    />
                  </div>
                </FormGroup>
              );
            })()}

          {step === 3 && (
            <FormGroup>
              <SeparatorContainer>
                <LeftContainer>
                  <LabelTime>Appointment Summary</LabelTime>
                  <AppointmentFirstRow>
                    <InnerFirstRow>
                      <Image src={Treatment} alt="" height={40} width={40} />
                      <FirstRowText>
                        <TreatmentName>{selectedService?.name}</TreatmentName>
                        {selectedService?.estimatedDuration && (
                          <TreatmentTime>
                            <GiSandsOfTime />
                            {selectedService?.estimatedDuration}
                          </TreatmentTime>
                        )}
                      </FirstRowText>
                    </InnerFirstRow>
                    {formValues?.date && (
                      <InnerSecondRow>
                        <SecText>Scheduled On</SecText>
                        <InnerSecondRowBox>
                          <DateText>
                            <MdOutlineDateRange />
                            {formValues?.date}
                          </DateText>
                          <TimeText>
                            <IoMdTime />
                            {formValues?.time}
                          </TimeText>
                        </InnerSecondRowBox>
                      </InnerSecondRow>
                    )}
                  </AppointmentFirstRow>
                  {selectedDoctor && (
                    <AppointmentCardDoctor>
                      <AppointmentLeft>
                        <Image
                          src={Doctor}
                          height={60}
                          width={60}
                          alt="Doctor Banner"
                        />
                      </AppointmentLeft>
                      <AppointmentRight>
                        <AppointmentDoctorName>
                          {selectedDoctor?.fullName}
                        </AppointmentDoctorName>
                        <AppointmentDoctorSpecialty>
                          {selectedDoctor?.department}
                        </AppointmentDoctorSpecialty>
                        <AppointmentDoctorDetails>
                          <AppointmentDoctorTime>
                            <AiOutlineClockCircle
                              style={{
                                marginRight: 4,
                                verticalAlign: "middle",
                              }}
                            />
                            {selectedDoctor?.professionalInfo?.experience} yrs
                          </AppointmentDoctorTime>
                          <AppointmentDoctorServed>
                            <AiOutlineUser
                              style={{
                                marginRight: 4,
                                verticalAlign: "middle",
                              }}
                            />
                            {selectedDoctor?.professionalInfo?.patientsServed}{" "}
                            served
                          </AppointmentDoctorServed>
                        </AppointmentDoctorDetails>
                      </AppointmentRight>
                    </AppointmentCardDoctor>
                  )}
                  <PatientContainer>
                    <PatientPhoto>
                      <Image
                        src={Profile}
                        alt="profile"
                        width={40}
                        height={40}
                      />
                    </PatientPhoto>
                    <PatientDetails>
                      <PatientName>{selectedPatient?.fullName}</PatientName>
                      <PatientEmail>{selectedPatient?.email}</PatientEmail>
                      <PatientDetailsInner>
                        <PatientAge>{selectedPatient?.age}</PatientAge>
                        <PatientGender>{selectedPatient?.gender}</PatientGender>
                        <PatientBloodGroup>
                          {selectedPatient?.bloodGroup}
                        </PatientBloodGroup>
                      </PatientDetailsInner>
                    </PatientDetails>
                  </PatientContainer>
                  <Divider></Divider>
                  <PriceSection>
                    <PriceLeft>Total Price</PriceLeft>
                    <PriceRight>{selectedService?.price}/-</PriceRight>
                  </PriceSection>
                </LeftContainer>
                <RightContainer>
                  <LabelTime>Choose Payment Option</LabelTime>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                      marginTop: "8px",
                    }}
                  >
                    {["Cash", "Pay At Clinic", "Online"].map((method) => (
                      <label
                        key={method}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          fontWeight: 500,
                          cursor: "pointer",
                          color: "var(--color-primary)",
                        }}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method}
                          checked={paymentMethod === method}
                          onChange={() => setPaymentMethod(method)}
                          style={{
                            accentColor: "var(--color-primary)",
                          }}
                        />
                        {method}
                      </label>
                    ))}
                  </div>

                  {paymentMethod === "Online" && (
                    <div
                      style={{
                        marginTop: "16px",
                        textAlign: "center",
                        display: "flex",
                        justifyContent: "center",
                      }}
                    >
                      {qrCodeUrl ? (
                        <Image
                          src={qrCodeUrl}
                          alt="QR Code"
                          width={180}
                          height={180}
                        />
                      ) : (
                        <p>Loading QR Code...</p>
                      )}
                    </div>
                  )}
                </RightContainer>
              </SeparatorContainer>
            </FormGroup>
          )}

          {step === 4 && (
            <SuccessContainer>
              <Image
                src={SuccessIcon}
                alt="Success Icon"
                width={50}
                height={50}
              />
              <Divider></Divider>
              <LabelTime>Appointment is booked successfully</LabelTime>
              <SuccessDescription>
                Would you like to notify patient about this appointment?
              </SuccessDescription>
            </SuccessContainer>
          )}

          <ButtonRow>
            {step > 0 && step < steps.length - 1 && (
              <Button type="button" variant="outline" onClick={handleBack}>
                Back
              </Button>
            )}

            {step < steps.length - 2 && (
              <Button type="button" onClick={handleNext}>
                Next
              </Button>
            )}

            {step === steps.length - 2 && (
              <Button type="button" onClick={handleNext}>
                Confirm
              </Button>
            )}

            {step === steps.length - 1 && (
              <>
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => window.print()}
                >
                  Print Detail
                </Button>
                <Button
                  type="button"
                  onClick={() => alert("Send email action")}
                >
                  Send Email
                </Button>
              </>
            )}
          </ButtonRow>
        </form>
      </ModalContainer>
    </ModalOverlay>
  );
};

export default AddAppointmentModal;
