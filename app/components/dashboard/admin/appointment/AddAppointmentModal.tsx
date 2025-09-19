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
import { GiSandsOfTime } from "react-icons/gi";
import { MdOutlineDateRange } from "react-icons/md";
import { IoMdTime } from "react-icons/io";
import QRLogo from "@/public/dashboard/appointment/category/QR.svg";
import SuccessIcon from "@/public/dashboard/appointment/category/Success.svg";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/app/store/store";
import {
  fetchServicesForAppointment,
  fetchDoctorsForProcedure,
  setSelectedService,
  setSelectedDoctor,
  Service as ReduxService,
  Doctor as ReduxDoctor,
  ServiceType,
} from "@/app/store/slices/appointmentBookingSlice";
import { toast } from "react-toastify";
interface AddAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  patientId?: string;
  patientName?: string;
}

const serviceCategories = Object.values(ServiceType);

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
  background: red;
  background: linear-gradient(245deg, #fff 0%, #fff8f1 97.81%);
  position: relative;
  padding: 24px 20px 20px 20px;
  min-height: 80vh;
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

const StepWrapper = styled.div`
  display: flex;

  align-items: center;
  width: 100%;
  justify-content: center;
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

const Input = styled.input`
  width: 100%;
  padding: 8px 10px;
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  font-size: 14px;
  outline: none;
  &:focus {
    border-color: var(--color-primary);
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 8px 10px;
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  font-size: 14px;
  outline: none;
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
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
  &::-webkit-scrollbar {
    display: none; /* Chrome, Safari, Opera*/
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

const FilterCategory = styled.div`
  display: flex;
  gap: 12px;
  width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  white-space: nowrap;
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
  &::-webkit-scrollbar {
    display: none;
  }
  cursor: grab;
  &:active {
    cursor: grabbing;
  }
`;

const FilterOptions = styled.div<{ selected: boolean }>`
  color: ${({ selected }) => (selected ? "#fff" : "var(--text-secondary)")};
  background: ${({ selected }) => (selected ? "var(--color-primary)" : "#fff")};
  padding: 6px 12px;
  border-radius: 12px;
  border: 1px solid var(--stroke);
  cursor: pointer;
  transition: all 0.2s;
  font-size: 12px;
  &:hover {
    background: ${({ selected }) =>
      selected ? "var(--color-primary)" : "#f5f3ff"};
  }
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
  gap: 0;
  margin-bottom: 1em;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--stroke);
  padding: 0.4em;
  gap: 1em;
`;

const TabButton = styled.button<{ active?: boolean }>`
  flex: 1; /* equal width */
  border: 1px solid
    ${({ active }) => (active ? "var(--color-primary)" : "#fff")};
  color: ${({ active }) => (active ? "var(--color-primary)" : "#000")};
  background: ${({ active }) => (active ? "var(--foundation)" : "white")};
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s;
  position: relative;
  border-radius: 12px;
  padding: 0.5em 0;
`;

const Divider = styled.div`
  width: 100%;
  height: 1px; /* height of the line */
  background-color: var(--stroke); /* color of the line */
  margin: 16px 0; /* optional spacing above/below */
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

const steps = [
  "Select Service",
  "Select Doctor",
  "Select Date & Time",
  "Payment",
  "Booking Confirmed",
];
const categoryItems = [
  { img: Treatment, title: "General Consultation" },
  { img: Treatment, title: "Dental Checkup" },
  { img: Treatment, title: "Pediatric Care" },
  { img: Treatment, title: "Cardiology" },
  { img: Treatment, title: "Dermatology" },
  { img: Treatment, title: "Orthopedics" },
  { img: Treatment, title: "Neurology" },
  { img: Treatment, title: "Gynecology" },
];
const doctorList = [
  {
    name: "Dr. John Smith",
    yoe: 10,
    served: 500,
    img: Doctor,
  },
  {
    name: "Dr. John Smith",
    yoe: 10,
    served: 500,
    img: Doctor,
  },
  {
    name: "Dr. John Smith",
    yoe: 10,
    served: 500,
    img: Doctor,
  },
  {
    name: "Dr. John Smith",
    yoe: 10,
    served: 500,
    img: Doctor,
  },
  {
    name: "Dr. John Smith",
    yoe: 10,
    served: 500,
    img: Doctor,
  },
  {
    name: "Dr. John Smith",
    yoe: 10,
    served: 500,
    img: Doctor,
  },
  {
    name: "Dr. John Smith",
    yoe: 10,
    served: 500,
    img: Doctor,
  },
];

interface AppointmentForm {
  patientName: string;
  patientId: string;
  date: string;
  time: string;
  doctor: string;
  reason: string;
}

const AddAppointmentModal: React.FC<AddAppointmentModalProps> = ({
  isOpen,
  onClose,
  patientId = "",
  patientName = "",
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const {
    patients,
    selectedPatient,
    labTests,
    procedures,
    products,
    selectedService,
    servicesStatus,
    servicesError,
    doctors,
    selectedDoctor,
    doctorsStatus,
    doctorsError,
    clinicId: reduxClinicId, // Alias to avoid conflict with local clinicId
  } = useSelector((state: RootState) => state.appointmentBooking);
  const clinic = useSelector((state: RootState) => state.clinic.clinic);
  const clinicId = clinic?.data?.id;

  const [step, setStep] = useState(0);
  const { register, handleSubmit, watch, reset, setValue } =
    useForm<AppointmentForm>({
      defaultValues: {
        patientName,
        patientId,
        date: "",
        time: "",
        doctor: "",
        reason: "",
      },
    });

  useEffect(() => {
    if (isOpen && clinicId) {
      dispatch(fetchServicesForAppointment(clinicId));
    }
  }, [isOpen, clinicId, dispatch]);

  useEffect(() => {
    console.log(
      "useEffect for doctors triggered. selectedService:",
      selectedService,
      "clinicId:",
      clinicId
    );
    if (selectedService?.serviceType === ServiceType.PROCEDURE && clinicId) {
      dispatch(
        fetchDoctorsForProcedure({ clinicId, procedureId: selectedService.id })
      );
    }
  }, [selectedService, clinicId, dispatch]);

  const formValues = watch();
  const [activeTab, setActiveTab] = useState<ServiceType>(ServiceType.LAB_TEST);
  const onSubmit = (data: AppointmentForm) => {
    // This onSubmit is for the form's final submission, not step navigation.
    // Step navigation is handled by handleNext/handleBack.
    console.log("Form final submission data:", data);
    setStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const handleNext = () => {
    if (step === 0) {
      if (!selectedService) {
        toast.error("Please select a service to continue.");
        return;
      }
      if (
        selectedService.serviceType === ServiceType.LAB_TEST ||
        selectedService.serviceType === ServiceType.PRODUCT
      ) {
        toast.info("Implementation for this service type is not yet done.");
        return;
      }
      // Advance to the next step (Doctor selection)
      setStep((s) => s + 1);
    } else if (step === 1) {
      // New logic for Doctor selection step
      if (!selectedDoctor) {
        toast.error("Please select a doctor to continue.");
        return;
      }
      // Advance to the next step (Date & Time selection)
      setStep((s) => s + 1);
    } else if (step === 2) {
      // Original step 1, now step 2 (Date & Time selection)
      if (!formValues.date) {
        toast.error("Please select a date to continue.");
        return;
      }
      if (!formValues.time) {
        toast.error("Please select a time slot to continue.");
        return;
      }
      setStep((s) => s + 1);
    } else {
      // For other steps, advance normally
      setStep((s) => Math.min(s + 1, steps.length - 1));
    }
    console.log("Current Step Data:", {
      step,
      activeTab,
      selectedService,
      selectedDoctor,
      selectedDate: formValues.date,
      selectedTime: formValues.time,
    });
  };

  const handleBack = () => setStep((s) => Math.max(s - 1, 0));
  const [paymentMethod, setPaymentMethod] = useState<string>("");

  const getFilteredServices = (): ReduxService[] => {
    switch (activeTab) {
      case ServiceType.LAB_TEST:
        return labTests.map((test) => ({
          id: test.id,
          name: test.testName,
          serviceType: ServiceType.LAB_TEST,
          price: parseFloat(test.testCost),
          imageUrl:
            test.images && test.images.length > 0
              ? test.images[0].imageUrl
              : Treatment.src,
        }));
      case ServiceType.PROCEDURE:
        return procedures.map((procedure) => ({
          id: procedure.id,
          name: procedure.procedureName,
          serviceType: ServiceType.PROCEDURE,
          price: parseFloat(procedure.procedureCost),
          imageUrl:
            procedure.images && procedure.images.length > 0
              ? procedure.images[0].imageUrl
              : Treatment.src,
        }));
      case ServiceType.PRODUCT:
        return products.map((product) => ({
          id: product.id,
          name: product.productName,
          serviceType: ServiceType.PRODUCT,
          price: parseFloat(product.productCost),
          imageUrl:
            product.images && product.images.length > 0
              ? product.images[0].imageUrl
              : Treatment.src,
        }));
      default:
        return [];
    }
  };

  useEffect(() => {
    console.log("Current step after render:", step);
  }, [step]);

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
              {/* Tabs */}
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

              {/* Tab Content */}
              {activeTab === ServiceType.LAB_TEST && (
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
                            src={Treatment} // Placeholder image, replace with actual service image if available
                            alt={service.name}
                            width={50}
                            height={50}
                          />
                        </ImageWrapper>
                        <CategoryText>{service.name}</CategoryText>
                      </CategoryBox>
                    ))}
                  </CategoryGrid>
                </FormContainer>
              )}

              {activeTab === ServiceType.PRODUCT && (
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
                            src={Treatment} // Placeholder image, replace with actual service image if available
                            alt={service.name}
                            width={50}
                            height={50}
                          />
                        </ImageWrapper>
                        <CategoryText>{service.name}</CategoryText>
                      </CategoryBox>
                    ))}
                  </CategoryGrid>
                </FormContainer>
              )}

              {activeTab === ServiceType.PROCEDURE && (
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
                            src={Treatment} // Placeholder image, replace with actual service image if available
                            alt={service.name}
                            width={50}
                            height={50}
                          />
                        </ImageWrapper>
                        <CategoryText>{service.name}</CategoryText>
                      </CategoryBox>
                    ))}
                  </CategoryGrid>
                </FormContainer>
              )}
            </FormGroup>
          )}

          {/* {step === 1 && (
            <FormGroup>
              <FormContainer>
                <CategoryGrid
                  style={{
                    gridTemplateColumns: "repeat(2, 1fr)",
                    height: "400px",
                    overflowY: "auto",
                  }}
                >
                  {doctorList.map((doctor, index) => (
                    <CategoryBox
                      key={index}
                      selected={formValues.doctor === doctor.name}
                      onClick={() => {
                        // Set selected doctor in form
                        formValues.doctor = doctor.name;
                      }}
                    >
                      <ImageWrapper>
                        <Image
                          src={doctor.img}
                          alt={doctor.name}
                          width={40}
                          height={40}
                        />
                      </ImageWrapper>
                      <DoctorName>{doctor.name}</DoctorName>
                      <AppointmentDoctorDetails>
                        <AppointmentDoctorTime>
                          <AiOutlineClockCircle
                            style={{
                              marginRight: 4,
                              verticalAlign: "middle",
                            }}
                          />
                          6 yrs
                        </AppointmentDoctorTime>
                        <AppointmentDoctorServed>
                          <AiOutlineUser
                            style={{
                              marginRight: 4,
                              verticalAlign: "middle",
                            }}
                          />
                          500 served
                        </AppointmentDoctorServed>
                      </AppointmentDoctorDetails>
                    </CategoryBox>
                  ))}
                </CategoryGrid>
              </FormContainer>
            </FormGroup>
          )} */}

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
                          src={Doctor} // You might want to use doctor.imageUrl if available
                          alt={doctor.name}
                          width={40}
                          height={40}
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

          {step === 2 && (
            <FormGroup>
              <DateAndTimeContainer style={{ display: "flex", gap: "8px" }}>
                {/* Left: Date Picker */}
                <DateContainer style={{ flex: 1 }}>
                  <LabelTime>Select Date</LabelTime>
                  <DatePicker
                    selected={
                      formValues.date ? new Date(formValues.date) : null
                    }
                    onChange={(date) =>
                      setValue("date", date?.toISOString().split("T")[0] || "")
                    }
                    minDate={new Date()}
                    inline
                  />
                </DateContainer>
                <TimeContainer
                  style={{
                    flex: 1,
                    maxHeight: "310px", // fixed height
                    overflowY: "auto", // scrollable
                    padding: "8px",
                  }}
                >
                  <LabelTime>Available Time Slots</LabelTime>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, 1fr)",
                      gap: "8px",
                      marginTop: "8px",
                    }}
                  >
                    {[
                      "09:00 AM",
                      "09:30 AM",
                      "10:00 AM",
                      "10:30 AM",
                      "11:00 AM",
                      "11:30 AM",
                      "12:00 PM",
                      "12:30 PM",
                      "01:00 PM",
                      "01:30 PM",
                      "02:00 PM",
                      "02:30 PM",
                      "03:00 PM",
                    ].map((time) => (
                      <CategoryBox
                        key={time}
                        selected={formValues.time === time}
                        onClick={() => setValue("time", time)}
                        style={{
                          cursor: "pointer",
                          textAlign: "center",
                          borderRadius: "12px",
                          fontSize: 12,
                          background:
                            formValues.time === time ? "#000" : "#fff", // black if selected
                          color: formValues.time === time ? "#fff" : "#000", // white text if black background
                        }}
                      >
                        {time}
                      </CategoryBox>
                    ))}
                  </div>
                </TimeContainer>
              </DateAndTimeContainer>
            </FormGroup>
          )}

          {step == 3 && (
            <FormGroup>
              <SeparatorContainer>
                <LeftContainer>
                  <LabelTime>Appointment Summary</LabelTime>
                  <AppointmentFirstRow>
                    <InnerFirstRow>
                      <Image src={Treatment} alt="" height={40} width={40} />
                      <FirstRowText>
                        <TreatmentName>Botox</TreatmentName>
                        <TreatmentTime>
                          <GiSandsOfTime /> 4-8 Hrs
                        </TreatmentTime>
                      </FirstRowText>
                    </InnerFirstRow>
                    <InnerSecondRow>
                      <SecText>Scheduled On</SecText>
                      <InnerSecondRowBox>
                        <DateText>
                          <MdOutlineDateRange /> Mon, Feb 3rd
                        </DateText>
                        <TimeText>
                          <IoMdTime />
                          12:00 - 1:30pm
                        </TimeText>
                      </InnerSecondRowBox>
                    </InnerSecondRow>
                  </AppointmentFirstRow>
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
                        Dr. Jenny Shrestha
                      </AppointmentDoctorName>
                      <AppointmentDoctorSpecialty>
                        Specialization
                      </AppointmentDoctorSpecialty>
                      <AppointmentDoctorDetails>
                        <AppointmentDoctorTime>
                          <AiOutlineClockCircle
                            style={{
                              marginRight: 4,
                              verticalAlign: "middle",
                            }}
                          />
                          6 yrs
                        </AppointmentDoctorTime>
                        <AppointmentDoctorServed>
                          <AiOutlineUser
                            style={{
                              marginRight: 4,
                              verticalAlign: "middle",
                            }}
                          />
                          500 served
                        </AppointmentDoctorServed>
                      </AppointmentDoctorDetails>
                    </AppointmentRight>
                  </AppointmentCardDoctor>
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
                      <PatientName>Cameron Williamson</PatientName>
                      <PatientEmail>john@gmail.com</PatientEmail>
                      <PatientDetailsInner>
                        <PatientAge>34</PatientAge>
                        <PatientGender>Female</PatientGender>
                        <PatientBloodGroup>A+</PatientBloodGroup>
                      </PatientDetailsInner>
                    </PatientDetails>
                  </PatientContainer>
                  <Divider></Divider>
                  <PriceSection>
                    <PriceLeft>Total Price</PriceLeft>
                    <PriceRight>1500/-</PriceRight>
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
                    {["Cash", "Card", "Online"].map((method) => (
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
                            accentColor: "var(--color-primary)", // makes the radio button color primary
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
                      {/* Replace with your QR code image */}
                      <Image
                        src={QRLogo} // replace with actual QR code image
                        alt="QR Code"
                        width={180}
                        height={180}
                      />
                    </div>
                  )}
                </RightContainer>
              </SeparatorContainer>
            </FormGroup>
          )}

          {step == 3 && (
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
                Next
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
