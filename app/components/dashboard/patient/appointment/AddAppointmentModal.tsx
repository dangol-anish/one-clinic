import React, { useEffect, useState, useCallback } from "react";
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
  ServiceType,
  fetchAvailableTimeSlots,
  bookAppointment,
  fetchLabTimeSlots,
  bookLabTestAppointment,
  setSelectedPatient,
} from "@/app/store/slices/appointmentBookingSlice";
import { toast } from "react-toastify";
import { transformAppointmentDataForAPI } from "@/app/utils/transformAppointmentData";
import { getAvatarSrc } from "@/app/utils/imageUtils";
import { getClinicQrCode } from "@/app/services/clinicService";
import LoginModal from "@/app/components/shared/login-modal/LoginModal";
import {
  DatePickerWrapper,
  ModalOverlay,
  ModalContainer,
  ModalHeader,
  CloseButton,
  StepHeader,
  StepLine,
  StepItem,
  StepCircle,
  FormGroup,
  SeparatorContainer,
  LeftContainer,
  RightContainer,
  DateAndTimeContainer,
  DateContainer,
  TimeContainer,
  Label,
  LabelTime,
  SuccessDescription,
  AppointmentFirstRow,
  TextArea,
  FormContainer,
  CategoryGrid,
  SuccessContainer,
  CategoryBox,
  CategoryBoxSmall,
  CategoryText,
  DoctorName,
  AppointmentDoctorDetails,
  AppointmentDoctorTime,
  AppointmentDoctorServed,
  ImageWrapper,
  ButtonRow,
  Button,
  AppointmentRight,
  AppointmentDoctorName,
  AppointmentCardDoctor,
  AppointmentDoctorSpecialty,
  AppointmentLeft,
  InnerFirstRow,
  FirstRowText,
  TreatmentName,
  TreatmentTime,
  InnerSecondRow,
  InnerSecondRowBox,
  SecText,
  DateText,
  TimeText,
  PatientContainer,
  PriceSection,
  PriceLeft,
  PriceRight,
  ActiveTab,
  ActiveTabSmall,
  TabButton,
  TabButtonSmall,
  Divider,
  PatientPhoto,
  PatientDetails,
  PatientDetailsInner,
  PatientName,
  PatientEmail,
  PatientAge,
  PatientGender,
  PatientBloodGroup,
  TimeSlotGrid,
  TimeSlotSubHeading,
} from "./AddAppointmentModal.styles";

interface AddAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  patientId?: string;
  patientName?: string;
}

const STEPS = [
  "Select Service",
  "Select Doctor",
  "Select Date & Time",
  "Payment",
  "Booking Confirmed",
];

const PAYMENT_METHODS = ["Cash", "Pay At Clinic", "Online"] as const;

interface AppointmentForm {
  patientName: string;
  patientId: string;
  date: string;
  time: string;
  timeSlotId: string;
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
  console.log("!!!! ADD APPOINTMENT MODAL RENDERED !!!!");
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
    appointmentDate,
    appointmentTime,
    appointmentType,
    reason,
  } = useSelector((state: RootState) => state.appointmentBooking);
  const { token, patient } = useSelector(
    (state: RootState) => state.patientAuth
  );

  const [activeTab, setActiveTab] = useState<ServiceType>(ServiceType.LAB_TEST);
  const [step, setStep] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<string>("");
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isWaitingForLogin, setIsWaitingForLogin] = useState(false);

  console.log("AddAppointmentModal RENDER, auth patient:", patient);
  console.log(
    "AddAppointmentModal RENDER, booking selectedPatient:",
    selectedPatient
  );
  console.log("Available Time Slots:", availableTimeSlots);
  console.log("Lab Time Slots:", labTimeSlots);

  const clinicId = process.env.NEXT_PUBLIC_CLINIC_ID
    ? parseInt(process.env.NEXT_PUBLIC_CLINIC_ID, 10)
    : null;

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

  const formValues = watch();

  // Fetch QR code when payment method is Online
  useEffect(() => {
    const fetchQrCode = async () => {
      if (paymentMethod === "Online" && clinicId) {
        try {
          const url = await getClinicQrCode(String(clinicId));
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

  // Fetch services when modal opens
  useEffect(() => {
    if (isOpen && clinicId) {
      dispatch(fetchServicesForAppointment(clinicId));
    }
    if (isOpen && activeTab === ServiceType.LAB_TEST) {
      dispatch(fetchLabTimeSlots());
    }
    // Clear selected service when activeTab changes
    dispatch(setSelectedService(null));
  }, [isOpen, clinicId, dispatch, activeTab]);

  // Fetch doctors when procedure is selected
  useEffect(() => {
    if (selectedService?.serviceType === ServiceType.PROCEDURE && clinicId) {
      dispatch(
        fetchDoctorsForProcedure({ clinicId, procedureId: selectedService.id })
      );
    }
  }, [selectedService, clinicId, dispatch]);

  // Fetch time slots when doctor is selected
  useEffect(() => {
    console.log("useEffect for selectedDoctor, value:", selectedDoctor);
    if (selectedDoctor) {
      dispatch(fetchAvailableTimeSlots(selectedDoctor.id));
    }
  }, [selectedDoctor, dispatch]);

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      reset();
      setStep(0);
      setPaymentMethod("");
      setQrCodeUrl(null);
    }
  }, [isOpen, reset]);

  // Set selectedPatient from patientAuth if already logged in when modal opens
  useEffect(() => {
    if (isOpen && patient) {
      dispatch(setSelectedPatient(patient));
    }
  }, [isOpen, patient, dispatch]);

  // This effect runs when a patient logs in while the booking process was waiting.
  useEffect(() => {
    if (patient && isWaitingForLogin) {
      console.log("Login success useEffect, patient:", patient);
      dispatch(setSelectedPatient(patient));
      setIsWaitingForLogin(false); // Reset the flag
      handleNext();
    }
  }, [patient, isWaitingForLogin, dispatch]);

  const formatForAPI = useCallback((text: string) => {
    return text.toUpperCase().replace(/[-\s]/g, "_");
  }, []);

  const getFilteredServices = useCallback((): ReduxService[] => {
    switch (activeTab) {
      case ServiceType.LAB_TEST:
        return labTests.map((test) => ({
          ...test,
          id: test.id,
          name: test.testName,
          serviceType: ServiceType.LAB_TEST,
          price: parseFloat(test.testCost),
          imageUrl: getAvatarSrc(test.images),
        }));
      case ServiceType.PROCEDURE:
        return procedures.map((procedure) => ({
          ...procedure,
          id: procedure.id,
          name: procedure.procedureName,
          serviceType: ServiceType.PROCEDURE,
          price: parseFloat(procedure.procedureCost),
          imageUrl: getAvatarSrc(procedure.images),
        }));
      case ServiceType.PRODUCT:
        return products.map((product) => ({
          ...product,
          id: product.id,
          name: product.productName,
          serviceType: ServiceType.PRODUCT,
          price: parseFloat(product.cost),
          imageUrl: getAvatarSrc(product.images),
        }));
      default:
        return [];
    }
  }, [activeTab, labTests, procedures, products]);

  const uniqueDates = Array.from(
    new Set(availableTimeSlots.map((slot: any) => slot.date))
  );
  const highlightedDates = uniqueDates.map(
    (dateString: string) => new Date(dateString + "T00:00:00")
  );

  const handleNext = async () => {
    console.log("handleNext called, selectedPatient:", selectedPatient);
    // Step 0: Select Service
    if (step === 0) {
      if (!selectedService) {
        toast.error("Please select a service to continue.");
        return;
      }

      // Check if patient is logged in
      if (!token || !patient) {
        setIsWaitingForLogin(true);
        setIsLoginModalOpen(true);
        return;
      }

      if (selectedService.serviceType === ServiceType.LAB_TEST) {
        setStep(2); // Skip doctor selection
        return;
      }
      if (selectedService.serviceType === ServiceType.PRODUCT) {
        setStep(3); // Skip doctor and time selection;
        return;
      }
      setStep((s) => s + 1);
      return;
    }

    // Step 1: Select Doctor
    if (step === 1) {
      if (!selectedDoctor) {
        toast.error("Please select a doctor to continue.");
        return;
      }
      setStep((s) => s + 1);
      return;
    }

    // Step 2: Select Date & Time
    if (step === 2) {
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
      setStep((s) => s + 1);
      return;
    }

    // Step 3: Payment
    if (step === 3) {
      if (!paymentMethod) {
        toast.error("Please select a payment method.");
        return;
      }

      try {
        if (selectedService?.serviceType === ServiceType.LAB_TEST) {
          const labTestTimeSlotId = parseInt(formValues.timeSlotId.split('-').pop() || '', 10);
          if (isNaN(labTestTimeSlotId)) {
            toast.error("Invalid time slot selected.");
            return;
          }

          const labTestAppointmentData = {
            patientId: selectedPatient.id,
            serviceId: selectedService.id,
            serviceType: ServiceType.LAB_TEST,
            appointmentDate: formValues.date,
            timeSlotId: labTestTimeSlotId, // Use the parsed numeric ID
            appointmentType: formatForAPI(formValues.appointmentType),
            paymentMethod: formatForAPI(paymentMethod),
            remarks: formValues.reason,
          };

          await dispatch(
            bookLabTestAppointment(labTestAppointmentData)
          ).unwrap();
          toast.success("Lab test appointment booked successfully!");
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

          console.log("!!!! FINAL APPOINTMENT DATA BEFORE TRANSFORMATION !!!!", finalAppointmentData);
          console.log("!!!! SELECTED SERVICE (PROCEDURE DATA) !!!!", selectedService);

          const transformedData =
            transformAppointmentDataForAPI(finalAppointmentData);

          if (!transformedData) {
            toast.error(
              "Could not create appointment. Please check the details."
            );
            return;
          }

          await dispatch(bookAppointment(transformedData)).unwrap();
          toast.success("Appointment booked successfully!");
        }

        if (clinicId) {
          dispatch(fetchAppointmentsByClinic(String(clinicId)));
        }
        setStep((s) => s + 1);
      } catch (error: any) {
        toast.error(error?.message || "Failed to book appointment.");
      }
      return;
    }

    // Final step
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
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

  const renderTimeSlots = () => {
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
        const hour = new Date(`2000-01-01T${slot.startTime}`).getHours();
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

    const renderSlotGroup = (timeSlots: any[]) => {
      return timeSlots.map((timeSlot: any) => {
        const displayTime = `${format(
          new Date(`2000-01-01T${timeSlot.startTime}`),
          "hh:mm a"
        )} - ${format(new Date(`2000-01-01T${timeSlot.endTime}`), "hh:mm a")}`;

        const uniqueSlotId = `${timeSlot.date}-${timeSlot.startTime}-${timeSlot.endTime}-${timeSlot.scheduleId}`;
        const isSelected = formValues.timeSlotId === uniqueSlotId;

        return (
          <CategoryBoxSmall
            key={uniqueSlotId}
            selected={isSelected}
            onClick={() => {
              setValue("time", displayTime);
              setValue("timeSlotId", uniqueSlotId);
            }}
            style={{
              cursor: "pointer",
              textAlign: "center",
              borderRadius: "12px",
              fontSize: 12,
              background: isSelected ? "var(--foundation)" : "#fff",
              color: isSelected ? "var(--color-primary)" : "#000",
              border: isSelected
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
      <>
        {morning.length > 0 && (
          <>
            <TimeSlotSubHeading>Morning Slots</TimeSlotSubHeading>
            {renderSlotGroup(morning)}
          </>
        )}
        {afternoon.length > 0 && (
          <>
            <TimeSlotSubHeading>Afternoon Slots</TimeSlotSubHeading>
            {renderSlotGroup(afternoon)}
          </>
        )}
        {evening.length > 0 && (
          <>
            <TimeSlotSubHeading>Evening Slots</TimeSlotSubHeading>
            {renderSlotGroup(evening)}
          </>
        )}
      </>
    );
  };

  const onSubmit = (data: AppointmentForm) => {
    console.log("Form final submission data:", data);
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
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
          {STEPS.map((label, idx) => (
            <React.Fragment key={idx}>
              <StepItem active={idx === step} completed={idx < step}>
                <StepCircle active={idx === step} completed={idx < step}>
                  <AiOutlineCheck size={12} />
                </StepCircle>
                {label}
              </StepItem>
              {idx < STEPS.length - 1 && <StepLine completed={idx < step} />}
            </React.Fragment>
          ))}
        </StepHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Step 0: Select Service */}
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

          {/* Step 1: Select Doctor */}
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
                            style={{ marginRight: 4, verticalAlign: "middle" }}
                          />
                          {doctor.professionalInfo?.experience || "N/A"} yrs
                        </AppointmentDoctorTime>
                        <AppointmentDoctorServed>
                          <AiOutlineUser
                            style={{ marginRight: 4, verticalAlign: "middle" }}
                          />
                          {doctor.professionalInfo?.patientsServed || 0} served
                        </AppointmentDoctorServed>
                      </AppointmentDoctorDetails>
                    </CategoryBox>
                  ))}
                </CategoryGrid>
              </FormContainer>
            </FormGroup>
          )}

          {/* Step 2: Select Date & Time */}
          {step === 2 && (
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
                        setValue("date", date ? format(date, "yyyy-MM-dd") : "")
                      }
                      includeDates={
                        selectedService?.serviceType === ServiceType.PROCEDURE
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
                    {selectedService?.serviceType === ServiceType.LAB_TEST
                      ? labTimeSlots.map((timeSlot: any) => {
                          const uniqueLabSlotId = `${timeSlot.slotName}-${timeSlot.id}`;
                          const isSelected =
                            formValues.timeSlotId === uniqueLabSlotId;
                          return (
                            <CategoryBoxSmall
                              key={uniqueLabSlotId}
                              selected={isSelected}
                              onClick={() => {
                                setValue("time", timeSlot.slotName);
                                setValue("timeSlotId", uniqueLabSlotId);
                              }}
                              style={{
                                cursor: "pointer",
                                textAlign: "center",
                                borderRadius: "12px",
                                fontSize: 12,
                                background: isSelected
                                  ? "var(--foundation)"
                                  : "#fff",
                                color: isSelected
                                  ? "var(--color-primary)"
                                  : "#000",
                                border: isSelected
                                  ? "1px solid var(--color-primary)"
                                  : "1px solid var(--stroke)",
                              }}
                            >
                              {timeSlot.slotName}
                            </CategoryBoxSmall>
                          );
                        })
                      : renderTimeSlots()}
                  </TimeSlotGrid>
                </TimeContainer>
              </DateAndTimeContainer>

              <div style={{ marginTop: "0.2em" }}>
                <Label>Appointment Type</Label>
                <ActiveTabSmall style={{ marginTop: "0.2em", marginBottom: 0 }}>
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
          )}

          {/* Step 3: Payment */}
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

                  <Divider />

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
                    {PAYMENT_METHODS.map((method) => (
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
                          style={{ accentColor: "var(--color-primary)" }}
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

          {/* Step 4: Success */}
          {step === 4 && (
            <SuccessContainer>
              <Image
                src={SuccessIcon}
                alt="Success Icon"
                width={50}
                height={50}
              />
              <Divider />
              <LabelTime>Appointment is booked successfully</LabelTime>
              <SuccessDescription>
                Would you like to notify patient about this appointment?
              </SuccessDescription>
            </SuccessContainer>
          )}

          <ButtonRow>
            {step > 0 && step < STEPS.length - 1 && (
              <Button type="button" variant="outline" onClick={handleBack}>
                Back
              </Button>
            )}

            {step < STEPS.length - 2 && (
              <Button type="button" onClick={handleNext}>
                Next
              </Button>
            )}

            {step === STEPS.length - 2 && (
              <Button type="button" onClick={handleNext}>
                Confirm
              </Button>
            )}

            {step === STEPS.length - 1 && (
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
        <LoginModal
          isOpen={isLoginModalOpen}
          onClose={() => setIsLoginModalOpen(false)}
        />
      </ModalContainer>
    </ModalOverlay>
  );
};

export default AddAppointmentModal;
