import React, { useState } from "react";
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

interface AddAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  patientId?: string;
  patientName?: string;
}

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
  max-width: 480px;
  min-height: 40vh;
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

const StepWrapper = styled.div`
  display: flex;
  flex: 1;
  align-items: center;
  width: 100%;
  justify-content: center;
  &:not(:last-child)::after {
    content: "";
    flex: 1;
    height: 2px;
    background: #e0e0e0;
    margin: 0 8px;
  }
`;

const StepItem = styled.div<{ active: boolean; completed: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 80px;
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
  gap: 1em;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: #333;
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
`;

const CategoryBox = styled.div<{ selected?: boolean }>`
  background: ${({ selected }) => (selected ? "var(--stroke)" : "#fff")};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  padding: 12px;

  cursor: pointer;
  transition: all 0.2s;
  &:hover {
    transform: scale(1.05);
  }
  border: 1px solid var(--stroke);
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
  background: var(--color-primary);
  padding: 8px 16px;
  border-radius: 12px;
  border: 1px solid var(--color-primary);
  cursor: pointer;
  color: white;

  &:hover {
    background: white;
    border: 1px solid var(--color-primary);
    color: var(--color-primary);
  }
`;

const steps = ["Select Service", "Select Doctor", "Select Date", "Payment"];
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
const doctoryList = [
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
  const [step, setStep] = useState(0);
  const { register, handleSubmit, watch } = useForm<AppointmentForm>({
    defaultValues: {
      patientName,
      patientId,
      date: "",
      time: "",
      doctor: "",
      reason: "",
    },
  });

  const formValues = watch();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const serviceCategories = [
    "General Consultation",
    "Dental Checkup",
    "Pediatric Care",
    "Cardiology",
    "Dermatology",
    "Orthopedics",
    "Neurology",
    "Gynecology",
    "Psychiatry",
  ];

  const onSubmit = (data: AppointmentForm) => {
    setStep((s) => Math.min(s + 1, steps.length - 1));
    console.log("Form submitted:", data);
  };

  const handleNext = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const handleBack = () => setStep((s) => Math.max(s - 1, 0));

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
            <StepWrapper key={idx}>
              <StepItem active={idx === step} completed={idx < step}>
                <StepCircle active={idx === step} completed={idx < step}>
                  <AiOutlineCheck size={12} />
                </StepCircle>
                {label}
              </StepItem>
            </StepWrapper>
          ))}
        </StepHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          {step === 0 && (
            <FormGroup>
              <FilterCategory>
                {serviceCategories.map((category) => (
                  <FilterOptions
                    key={category}
                    selected={selectedCategory === category}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </FilterOptions>
                ))}
              </FilterCategory>
              <FormContainer>
                <CategoryGrid>
                  {categoryItems.map((item, index) => (
                    <CategoryBox
                      key={index}
                      selected={selectedCategory === item.title}
                      onClick={() => setSelectedCategory(item.title)}
                    >
                      <ImageWrapper>
                        <Image
                          src={item.img}
                          alt={item.title}
                          width={50}
                          height={50}
                        />
                      </ImageWrapper>
                      <CategoryText>{item.title}</CategoryText>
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
                  {doctoryList.map((doctor, index) => (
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
          )}

          {step === 2 && <FormGroup></FormGroup>}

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
              <Button type="submit">Confirm</Button>
            )}
            {step === steps.length - 1 && (
              <Button type="button" onClick={onClose}>
                Close
              </Button>
            )}
          </ButtonRow>
        </form>
      </ModalContainer>
    </ModalOverlay>
  );
};

export default AddAppointmentModal;
