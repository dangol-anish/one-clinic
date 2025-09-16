"use client";
import React, { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store/store";
import styled from "@emotion/styled";
import HealthOne from "@/public/dashboard/patient/patient-details/HealthOne.svg";
import HealthTwo from "@/public/dashboard/patient/patient-details/HealthTwo.svg";
import HealthThree from "@/public/dashboard/patient/patient-details/HealthThree.svg";
import HealthFour from "@/public/dashboard/patient/patient-details/HealthFour.svg";
import ProfileIcon from "@/public/dashboard/patient/patient-details/ProfileIcon.svg";
import Buttons from "@/app/components/dashboard/patient/ButtonContainer";
import Doctor from "@/public/dashboard/appointment/profile/Doctor.svg";
import { GiSandsOfTime } from "react-icons/gi";
import { MdOutlinePayment } from "react-icons/md";
import { IoIosAdd } from "react-icons/io";

import TreatmentImage from "@/public/dashboard/patient/patient-details/TreatmentImg.svg";
import { CiCalendar, CiClock1 } from "react-icons/ci";
import NepalFlag from "@/public/dashboard/NepalFlag.svg";
import {
  AiOutlineCalendar,
  AiOutlineClockCircle,
  AiOutlineUser,
} from "react-icons/ai";
import Profile from "@/public/dashboard/appointment/profile/Profile.svg";
import { AppointmentHistoryItem } from "@/app/components/dashboard/admin/appointment/table/AppointmentHistoryTable";

const Container = styled.span`
  @media (min-width: 768px) {
    background: white;
    display: flex;
    width: 90%;
    padding: 1em 0;
    gap: 1em;
  }
`;

const LeftContainer = styled.span`
  @media (min-width: 768px) {
    width: 54%;

    display: flex;
    flex-direction: column;
    gap: 1em;
    max-height: 100vh;
  }
`;

const TopPart = styled.span`
  padding: 1em;
  border: 1px solid var(--stroke);
  border-radius: 16px;
`;

const BottomPart = styled.span`
  padding: 1em;
  border: 1px solid var(--stroke);
  border-radius: 16px;
`;

const RightContainer = styled.span`
  @media (min-width: 768px) {
    width: 50%;
    border: 1px solid var(--stroke);
    padding: 1em;
    border-radius: 16px;

    display: flex;
    flex-direction: column;
    min-height: 100vh;
  }
`;

const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const FilterRow = styled.div`
  display: flex;
  justify-content: space-between;
`;

const FiltersContainer = styled.div`
  display: flex;
  gap: 0.5em;
  padding-top: 1em;
`;

interface FilterProps {
  active: boolean;
}

const Filter = styled.div<FilterProps>`
  border: ${(props) =>
    props.active
      ? "1px solid var(--primary-color);"
      : "1px solid var(--stroke);"};
  background: ${(props) =>
    props.active ? "var(--foundation)" : "transparent"};
  padding: 4px 12px;
  color: var(--primary-color);
  border-radius: 12px;
  cursor: pointer;
  font-weight: 500;
  transition: 0.2s all ease-in-out;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const BottomRow = styled.div``;
const AddContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

const BadgeRow = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;

const HeadingText = styled.div`
  font-size: 20px;
  padding-bottom: 4px;
  margn
`;
const PrimaryButton = styled.div`
  font-size: var(--font-button-size);
  background: var(--btn-primary-bg);
  color: white;
  border-radius: 16px;
  padding: 8px 12px;

  font-weight: var(--font-button-weight);
  border: 1px solid var(--btn-primary-bg);
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: transparent;
    color: var(--btn-primary-bg);
    transform: translateY(-1px);
    box-shadow: 0 10px 25px var(--nav-bg);
  }
`;

const BoxSection = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1em;
  max-height: 300px;
  overflow-y: auto;
  margin-bottom: 1em;
`;

const Box = styled.div<{ isEditable?: boolean }>`
  border: 1px solid var(--stroke);
  border-radius: 12px;
  padding: 12px;
  display: flex;
  gap: 12px;
  cursor: ${(props) => (props.isEditable ? "pointer" : "default")};
  opacity: ${(props) => (props.isEditable ? 1 : 0.7)};
  transition: opacity 0.2s ease;

  &:hover {
    opacity: ${(props) => (props.isEditable ? 0.8 : 0.7)};
  }
`;

const IconWrapper = styled.div`
  border: 1px solid black;
  border-radius: 8px;
  padding: 2px;
`;

const TreatmentContainer = styled.div`
  flex: 1;
  overflow-y: auto;
  margin-top: 1em;
`;

const TreatmentCard = styled.div`
  border: 1px solid var(--stroke);
  border-radius: 12px;
  padding: 8px 12px;
  margin-bottom: 1em; // Change from margin-top to margin-bottom
  display: flex;
  flex-direction: column;
  gap: 0.5em;
`;

const Separator = styled.div`
  display: flex;
  gap: 1em;
`;

const TreatmentTopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
const TreatmentTopRowOne = styled.div`
  display: flex;
  gap: 0.5em;
`;

const InfoContainer = styled.div``;

const StatusCard = styled.div`
  padding: 4px;
  border: 1px solid var(--highlight);
  color: var(--highlight);
  border-radius: 8px;
`;
const InfoContainerTop = styled.div`
  display: flex;
`;
const TreatmentName = styled.div``;
const TreatmentDuration = styled.div`
  color: var(--color-highlight);
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 16.8px */
  display: flex;
  align-items: center;
`;

const InfoContainerDown = styled.div``;

const DoctorName = styled.div``;

const TreatmentBottomRow = styled.div`
  display: flex;
  justify-content: space-between;
`;

const BoxWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.2em;
`;

const BoxRowOne = styled.div`
  font-weight: 600;
`;

const BoxRowTwo = styled.div`
  color: var(--text-secondary);
`;

const BoxRowThree = styled.div`
  display: flex;
  gap: 8px;
`;

const Badge = styled.div`
  border: 1px solid var(--stroke);
  border-radius: 8px;
  padding: 2px 4px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1em;
`;

const FormRowOne = styled.div`
  display: flex;
  gap: 1em;
  width: 100%;
`;

const Input = styled.input<{ isEditable?: boolean }>`
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
  width: 100%;
  outline: none;
  background: ${(props) => (props.isEditable ? "white" : "#f5f5f5")};
  cursor: ${(props) => (props.isEditable ? "text" : "not-allowed")};

  &:focus {
    border-color: ${(props) =>
      props.isEditable ? "var(--color-primary)" : "#ccc"};
  }
`;

const BloodGroupInput = styled.input<{ isEditable?: boolean }>`
  padding: 4px 8px;
  border: 1px solid #ccc;
  border-radius: 8px;
  width: 50px;
  height: 50px;
  background: ${(props) => (props.isEditable ? "white" : "#f5f5f5")};
  cursor: ${(props) => (props.isEditable ? "text" : "not-allowed")};
`;

const Label = styled.label`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.3em;
`;

const LabelBold = styled.label`
  display: flex;
  flex-direction: row;
  font-weight: 600;
`;

const PinCode = styled.label`
  display: flex;
  gap: 0.5em;
`;

const HealthLabel = styled.label`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const FormRowTwo = styled.div`
  display: flex;
  gap: 1em;
`;

const HealthIconContainer = styled.div<{
  isSelected: boolean;
  isEditable?: boolean;
}>`
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: ${(props) => (props.isEditable ? "pointer" : "not-allowed")};
  padding: 8px;
  border-radius: 12px;
  background: ${(props) =>
    props.isSelected ? "var(--foundation)" : "transparent"};
  border: ${(props) =>
    props.isSelected
      ? "1px solid var(--color-primary)"
      : "1px solid transparent"};
  transition: all 0.2s ease;
  opacity: ${(props) => (props.isEditable ? 1 : 0.6)};

  &:hover {
    background: ${(props) =>
      props.isEditable ? "var(--foundation)" : "transparent"};
  }
`;

const HealthIconImage = styled.img`
  width: 40px;
  height: 40px;
  margin-bottom: 4px;
`;

const HealthIconLabel = styled.span<{ isSelected: boolean }>`
  font-size: 12px;
  color: ${(props) =>
    props.isSelected ? "var(--color-primary)" : "var(--text-secondary)"};
  font-weight: ${(props) => (props.isSelected ? "600" : "400")};
`;

const FormRowThree = styled.div``;

const FormRowFour = styled.div`
  display: flex;
  justify-content: space-between;
`;

const RightPayment = styled.div`
  display: flex;
  gap: 0.5em;
`;
const Amount = styled.div`
  display: flex;
  align-items: center;
`;
const Status = styled.div`
  color: #22c55e;
  background: #e9fff1;
  padding: 4px;
  border-radius: 8px;
`;
const HealthProblemRow = styled.div``;

const HealthProblemTitle = styled.div`
  display: flex;
`;

const HealthProblemRowInner = styled.div`
  display: flex;
  gap: 1em;
`;

const FormRowFive = styled.div`
  display: flex;
  gap: 0.5em;
  flex-direction: column;
`;

const TextBottom = styled.div``;

const CardBottomRow = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.2em;
  background: var(--color-secondary);
  padding: 2px;
  border-radius: 8px;
  color: var(--color-primary);
`;

const TextArea = styled.textarea<{ isEditable?: boolean }>`
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 8px;

  background: ${(props) => (props.isEditable ? "white" : "#f5f5f5")};
  cursor: ${(props) => (props.isEditable ? "text" : "not-allowed")};
  resize: ${(props) => (props.isEditable ? "vertical" : "none")};

  &:focus {
    border-color: var(--color-primary); /* active state border color */
    outline: none; /* removes default browser outline */
  }
`;

const PinInput = styled.input<{ isEditable?: boolean }>`
  width: 40px;
  text-align: center;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 8px;
  background: ${(props) => (props.isEditable ? "white" : "#f5f5f5")};
  cursor: ${(props) => (props.isEditable ? "text" : "not-allowed")};
`;

const StatusBadge = styled.span<StatusBadgeProps>`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
  background: ${(props) => {
    switch (props.status) {
      case "Active":
        return "#e8f5e8";
      case "Inactive":
        return "#ffeaea";
      case "Recovered":
        return "#e8f2ff";
      case "Under Treatment":
        return "#f3e8ff";
      default:
        return "#f0f0f0";
    }
  }};
  color: ${(props) => {
    switch (props.status) {
      case "Active":
        return "#2d5a2d";
      case "Inactive":
        return "#d32f2f";
      case "Recovered":
        return "#1976d2";
      case "Under Treatment":
        return "#7b1fa2";
      default:
        return "#666";
    }
  }};
`;

const PatientDetails = styled.div`
  display: flex;
  gap: 1em;
`;
const PatientCode = styled.div`
  color: var(--Primary-Text, #342945);

  /* 14 semi medium */
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 19.6px */
`;
const PatientStatus = styled.div`
  color: var(--Primary-Text, #342945);

  /* 14 semi medium */
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 19.6px */
`;
const AppointmentStatus = styled.div`
  color: var(--primary-004-aad, #004aad);

  /* Caption */
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;

  background: #e6edf7;
  padding: 4px 8px;
  border-radius: 12px;
`;

const AppointmentCard = styled.div`
  display: flex;
  margin-top: 1em;

  align-items: center;
  justify-content: space-between;
  gap: 1em;
  border-bottom: 1px solid var(--stroke);
  padding-bottom: 1em;
`;
const ImageSection = styled.div``;
const AppointmentDetails = styled.div`
  display: flex;
  gap: 0.1em;

  flex-direction: column;
  border-radius: 12px;
  border: 1px solid var(--stroke);
  padding: 0.5em;
`;
const TreatmentDetails = styled.div``;
const AppointmentName = styled.div`
  color: #000;
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 140%; /* 19.6px */
`;
const PersonDetails = styled.div`
  display: flex;
  gap: 1em;
  justify-content: center;
`;
const PersonAge = styled.div``;
const PersonGender = styled.div<{ gender?: string }>`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 16px;
  color: ${({ gender }) => (gender === "female" ? "#e75480" : "#3498db")};
`;
const AppointmentBadge = styled.div`
  background: var(--color-secondary);
  padding: 0.5em 1em;
  border-radius: 12px;
  color: var(--color-primary);
  display: flex;
  gap: 0.5em;
`;
const PersonBloodGroup = styled.div``;
const AppointmentDate = styled.div`
  color: var(--Primary-Color, #7c61a5);
  text-align: center;
  display: flex;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  align-items: center;
`;
const AppointmentTime = styled.div`
  color: var(--Primary-Color, #7c61a5);
  text-align: center;
  display: flex;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  align-items: center;
`;

const SectionBreaker = styled.div`
  display: flex;
  gap: 0.5em;
`;

const SecText = styled.div`
  color: #cacaca;

  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 16.8px */
`;

const InputWithFlagWrapper = styled.div`
  position: relative;
  width: 100%;
`;
const AppointmentCardDoctor = styled.div`
  display: flex;
  gap: 1em;
  border: 1px solid var(--stroke);
  padding: 0.5em;
  border-radius: 12px;
  background: var(--stroke);
  height: 100%;
`;
const AppointmentDoctorSpecialty = styled.div`
  font-size: 12px;
  color: var(--text-secondary);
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
const AppointmentLeft = styled.div``;
const AppointmentRight = styled.div`
  display: flex;
  flex-direction: column;
`;
const AppointmentDoctorName = styled.div`
  font-size: 14px;
`;
const AppointmentDoctorServed = styled.div`
  display: flex;
  align-items: center;
  padding-left: 0.5em;
  color: var(--color-primary);
`;
const AppointmentButton = styled.div`
  border: 1px solid var(--color-primary);
  padding: 8px 32px;
  border-radius: 12px;
  cursor: pointer;
  &:hover {
    background-color: var(--color-primary);
    color: white;
  }
`;

const FlagIcon = styled.div`
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  z-index: 2;
  pointer-events: none;
`;

const InputWithFlag = styled(Input)`
  padding-left: 44px;
`;

const PaymentDetails = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;
const PaymentBox = styled.div`
  display: flex;
  gap: 0.5em;
  padding: 1em;
  border: 1px solid var(--stroke);
  border-radius: 16px;
`;
const PaymentIcon = styled.div`
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  aspect-ratio: 1/1;
  background: #e0f0ff;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
`;
const PaymentInfo = styled.div``;
const PaymentAmount = styled.div`
  color: #000;
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 140%; /* 19.6px */
`;
const PaymentStatus = styled.div`
  color: #d20c0c;

  /* Small Text */
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 19.6px */
`;
const BookedDetails = styled.div`
  color: #cacaca;

  /* Caption */
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 16.8px */
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-end;
`;

const BookedPerson = styled.div`
  color: var(--text-343-f-52, #343f52);
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 19.6px */
`;

const BottomBadges = styled.div``;
const BottomUploadContainer = styled.div`
  display: flex;
  padding: 1em 0;
  gap: 0.5em;

  min-height: 100px;
  max-height: 300px;
`;

// Each upload box
const UploadBox = styled.label`
  border-radius: 7.796px;
  border: 1px dashed var(--Highlight, #f59080);
  background: #fff8f2;

  color: var(--Dark-Secondary-Text, #7e7e7e);
  text-align: center;

  /* Caption */
  font-family: Urbanist;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 16.8px */
  display: flex;
  align-items: center;
  justify-content: center;
  width: 230px;
  height: 150px;
  cursor: pointer;
`;

const BottomTextContainer = styled.div``;
const BottomButtonContainer = styled.div`
  padding-top: 1em;
`;
const UploadLabel = styled.div`
  font-size: 14px;
  display: flex;
  flex-direction: column;
  gap: 0.5em;
  justify-content: center;
  align-items: center;
`;

interface StatusBadgeProps {
  status: string;
}

type PatientFormInputs = {
  fullName: string;
  mobile: string;
  email: string;
  gender: string;
  age: number;
  remarks: string;
  bloodGroup: string;
  healthProblems: string[];
  pin: string[];
};

// ================= Component =================
export default function AppointmentDetailsID() {
  const selectedPatient = useSelector(
    (state: RootState) => state.patient.selectedPatient
  );

  const [selectedHealthProblems, setSelectedHealthProblems] = useState<
    string[]
  >([]);

  const [isEditing, setIsEditing] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string>("Patient Report");

  const handleHealthProblemClick = (problemId: string) => {
    if (!isEditing) return; // Only allow clicking when editing

    setSelectedHealthProblems((prev) => {
      if (prev.includes(problemId)) {
        return prev.filter((id) => id !== problemId);
      } else {
        return [...prev, problemId];
      }
    });
  };

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleSave = (data: PatientFormInputs) => {
    console.log("Saving data:", data);
    setIsEditing(false);
    // Add your save logic here
  };

  const handleDelete = () => {
    console.log("Delete patient");
    // Add your delete logic here
  };

  const healthProblems = [
    { id: "fever", label: "Fever", icon: HealthOne },
    { id: "digestion", label: "Digestion", icon: HealthTwo },
    { id: "skin", label: "Skin", icon: HealthThree },
    { id: "jointPain", label: "Joint Pain", icon: HealthFour },
  ];

  const NotesLabel = styled.div`
    font-weight: 600; // bold
  `;

  const NotesTextArea = styled.textarea`
    width: 100%;
    padding: 8px 12px;
    border: 1px solid #ccc;
    border-radius: 8px;
    min-height: 80px; // optional height
    resize: vertical;
    font-family: inherit;
    font-size: 14px;

    &:focus {
      border-color: var(--color-primary);
      outline: none;
    }
  `;

  const parentsList = [
    {
      name: "Amanda Hart",
      phone: "+977 9876543210",
      relation: "Father",
      gender: "Male",
      age: 28,
      bloodGroup: "A+",
      photo: ProfileIcon,
    },
    {
      name: "Amanda Hart",
      phone: "+977 9876543210",
      relation: "Father",
      gender: "Male",
      age: 28,
      bloodGroup: "A+",
      photo: ProfileIcon,
    },
    {
      name: "Amanda Hart",
      phone: "+977 9876543210",
      relation: "Father",
      gender: "Male",
      age: 28,
      bloodGroup: "A+",
      photo: ProfileIcon,
    },
    {
      name: "Amanda Hart",
      phone: "+977 9876543210",
      relation: "Father",
      gender: "Male",
      age: 28,
      bloodGroup: "A+",
      photo: ProfileIcon,
    },
    {
      name: "Amanda Hart",
      phone: "+977 9876543210",
      relation: "Father",
      gender: "Male",
      age: 28,
      bloodGroup: "A+",
      photo: ProfileIcon,
    },
    {
      name: "Amanda Hart",
      phone: "+977 9876543210",
      relation: "Father",
      gender: "Male",
      age: 28,
      bloodGroup: "A+",
      photo: ProfileIcon,
    },
    {
      name: "Amanda Hart",
      phone: "+977 9876543210",
      relation: "Father",
      gender: "Male",
      age: 28,
      bloodGroup: "A+",
      photo: ProfileIcon,
    },
  ];

  const treatmentCard = [
    {
      treatmentName: "Botox",
      treatmentImage: TreatmentImage,
      treatmentDuration: "4-8 Hrs",
      treatmentDoctor: "Dr. Cameron Williamson",
      treatmentDate: "Mon, Feb 3rd ",
      treatmentTime: "12:00-1:30pm",
      treatmentPrice: "500",
      treatmentPayment: "Paid",
      treatmentStatus: "Upcoming",
    },
    {
      treatmentName: "Botox",
      treatmentImage: TreatmentImage,
      treatmentDuration: "4-8 Hrs",
      treatmentDoctor: "Dr. Cameron Williamson",
      treatmentDate: "Mon, Feb 3rd ",
      treatmentTime: "12:00-1:30pm",
      treatmentPrice: "500",
      treatmentPayment: "Paid",
      treatmentStatus: "Upcoming",
    },
    {
      treatmentName: "Botox",
      treatmentImage: TreatmentImage,
      treatmentDuration: "4-8 Hrs",
      treatmentDoctor: "Dr. Cameron Williamson",
      treatmentDate: "Mon, Feb 3rd ",
      treatmentTime: "12:00-1:30pm",
      treatmentPrice: "500",
      treatmentPayment: "Paid",
      treatmentStatus: "Upcoming",
    },
    {
      treatmentName: "Botox",
      treatmentImage: TreatmentImage,
      treatmentDuration: "4-8 Hrs",
      treatmentDoctor: "Dr. Cameron Williamson",
      treatmentDate: "Mon, Feb 3rd ",
      treatmentTime: "12:00-1:30pm",
      treatmentPrice: "500",
      treatmentPayment: "Paid",
      treatmentStatus: "Upcoming",
    },
    {
      treatmentName: "Botox",
      treatmentImage: TreatmentImage,
      treatmentDuration: "4-8 Hrs",
      treatmentDoctor: "Dr. Cameron Williamson",
      treatmentDate: "Mon, Feb 3rd ",
      treatmentTime: "12:00-1:30pm",
      treatmentPrice: "500",
      treatmentPayment: "Paid",
      treatmentStatus: "Upcoming",
    },
  ];

  const filters: string[] = ["Patient Report", "Patient Record"];
  const appointment: string[] = ["Consultations", "Lab Record", "Medication"];

  const { register, handleSubmit } = useForm<PatientFormInputs>();

  if (!selectedPatient) {
    return <Container>No patient selected.</Container>;
  }

  return (
    <Container>
      <LeftContainer>
        <TopPart>
          <TopRow>
            <HeadingText>Appointment Details</HeadingText>
          </TopRow>
          <FilterRow>
            <PatientDetails>
              <PatientCode>#A001</PatientCode>
              <PatientStatus>New</PatientStatus>
            </PatientDetails>

            <AppointmentStatus>Scheduled</AppointmentStatus>
          </FilterRow>
          <AppointmentCard>
            <AppointmentDetails>
              <SectionBreaker>
                <ImageSection>
                  <Image
                    src={Profile}
                    height={50}
                    width={50}
                    alt="Doctor Banner"
                  />
                </ImageSection>
                <TreatmentDetails>
                  <AppointmentName>Botox</AppointmentName>
                  <TreatmentDuration>
                    <GiSandsOfTime /> 4-8 Hrs
                  </TreatmentDuration>
                </TreatmentDetails>
              </SectionBreaker>
              <SecText>Scheduled on</SecText>

              <AppointmentBadge>
                <AppointmentDate>
                  <AiOutlineCalendar
                    style={{ marginRight: 6, verticalAlign: "middle" }}
                  />
                  Mon, Feb 3rd
                </AppointmentDate>
                <AppointmentTime>
                  <AiOutlineClockCircle
                    style={{ marginRight: 6, verticalAlign: "middle" }}
                  />
                  12:00 - 1:30pm
                </AppointmentTime>
              </AppointmentBadge>
            </AppointmentDetails>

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
                      style={{ marginRight: 4, verticalAlign: "middle" }}
                    />
                    6 yrs
                  </AppointmentDoctorTime>
                  <AppointmentDoctorServed>
                    <AiOutlineUser
                      style={{ marginRight: 4, verticalAlign: "middle" }}
                    />
                    500 served
                  </AppointmentDoctorServed>
                </AppointmentDoctorDetails>
              </AppointmentRight>
            </AppointmentCardDoctor>
            <PaymentDetails>
              <PaymentBox>
                <PaymentIcon>
                  <MdOutlinePayment style={{ color: "#4568D1" }} />
                </PaymentIcon>
                <PaymentInfo>
                  <PaymentAmount>1500/-</PaymentAmount>
                  <PaymentStatus>Unpaid</PaymentStatus>
                </PaymentInfo>
              </PaymentBox>
              <BookedDetails>
                Booked by
                <BookedPerson>Neha Dhimal</BookedPerson>
              </BookedDetails>
            </PaymentDetails>
          </AppointmentCard>

          <BottomRow>
            <FiltersContainer>
              {filters.map((filter) => (
                <Filter
                  key={filter}
                  active={activeFilter === filter}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </Filter>
              ))}
            </FiltersContainer>
            <BottomUploadContainer>
              {[1, 2, 3].map((item) => (
                <UploadBox key={item} htmlFor={`upload-${item}`}>
                  <UploadLabel style={{ display: "var(--color-highlight)" }}>
                    <AddContainer>
                      <IoIosAdd
                        size={24}
                        style={{
                          color: "white",
                          backgroundColor: "var(--color-highlight)",
                          width: "25px",
                          height: "25px",
                          borderRadius: "50%",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      />
                    </AddContainer>
                    Upload File {item}
                  </UploadLabel>
                  <input
                    id={`upload-${item}`}
                    type="file"
                    style={{ display: "none" }}
                  />
                </UploadBox>
              ))}
            </BottomUploadContainer>

            <BottomTextContainer>
              <NotesLabel>Notes</NotesLabel>
              <NotesTextArea placeholder="Enter your notes here..." />
            </BottomTextContainer>

            <BottomButtonContainer>
              <Buttons
                isEditing={isEditing}
                onEdit={handleEditToggle}
                onSave={handleSubmit(handleSave)}
                onDelete={handleDelete}
              />
            </BottomButtonContainer>
          </BottomRow>
        </TopPart>
        <BottomPart>
          <NotesLabel>Appointment History</NotesLabel>
          <FiltersContainer>
            {appointment.map((filter) => (
              <Filter
                key={filter}
                active={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </Filter>
            ))}
          </FiltersContainer>

          <AppointmentHistoryItem />
        </BottomPart>
      </LeftContainer>
      <RightContainer>
        <TopRow>
          <HeadingText>Patient List</HeadingText>
        </TopRow>
        <BadgeRow>
          <StatusBadge status={selectedPatient.patientStatus || "Unknown"}>
            {selectedPatient.patientStatus || "Unknown"}
          </StatusBadge>
        </BadgeRow>
        <Form onSubmit={handleSubmit(handleSave)}>
          <FormRowOne>
            <Label>
              Full name
              <Input
                placeholder="Full Name"
                // defaultValue={selectedPatient.patientFullName}
                isEditable={isEditing}
                readOnly={!isEditing}
                {...register("fullName")}
              />
            </Label>
            <Label>
              Enter Mobile Number
              <InputWithFlagWrapper>
                <FlagIcon>
                  <Image
                    src={NepalFlag}
                    alt="Nepal Flag"
                    width={24}
                    height={18}
                  />
                </FlagIcon>
                <InputWithFlag
                  placeholder="Mobile Number"
                  // defaultValue={selectedPatient.patientPhoneNumber}
                  isEditable={isEditing}
                  readOnly={!isEditing}
                  {...register("mobile")}
                />
              </InputWithFlagWrapper>
            </Label>
          </FormRowOne>

          <FormRowTwo>
            <Label>
              Email
              <Input
                placeholder="Email"
                type="email"
                isEditable={isEditing}
                readOnly={!isEditing}
                {...register("email")}
              />
            </Label>
            <Label>
              Gender
              <Input
                placeholder="Gender"
                // defaultValue={selectedPatient.patientGender}
                isEditable={isEditing}
                readOnly={!isEditing}
                {...register("gender")}
              />
            </Label>
            <Label>
              Age
              <Input
                placeholder="Age"
                // defaultValue={selectedPatient.patientAge}
                type="number"
                isEditable={isEditing}
                readOnly={!isEditing}
                {...register("age")}
              />
            </Label>
          </FormRowTwo>

          <FormRowThree>
            <Label>
              Remarks
              <TextArea
                placeholder="Remarks"
                rows={3}
                isEditable={isEditing}
                readOnly={!isEditing}
                {...register("remarks")}
              />
            </Label>
          </FormRowThree>
          <FormRowFour>
            <Label>
              Blood Group
              <BloodGroupInput
                placeholder="Blood Group"
                defaultValue="A+"
                isEditable={isEditing}
                readOnly={!isEditing}
                {...register("bloodGroup")}
              />
            </Label>
            <HealthProblemRow>
              <HealthProblemTitle>Health Problems</HealthProblemTitle>
              <HealthProblemRowInner>
                {healthProblems.map((problem) => (
                  <HealthIconContainer
                    key={problem.id}
                    isSelected={selectedHealthProblems.includes(problem.id)}
                    isEditable={isEditing}
                    onClick={() => handleHealthProblemClick(problem.id)}
                  >
                    <Image
                      src={problem.icon}
                      alt={problem.label}
                      width={40}
                      height={40}
                    />
                    <HealthIconLabel
                      isSelected={selectedHealthProblems.includes(problem.id)}
                    >
                      {problem.label}
                    </HealthIconLabel>

                    <input
                      type="checkbox"
                      value={problem.id}
                      checked={selectedHealthProblems.includes(problem.id)}
                      disabled={!isEditing}
                      {...register("healthProblems")}
                      style={{ display: "none" }}
                    />
                  </HealthIconContainer>
                ))}
              </HealthProblemRowInner>
            </HealthProblemRow>
          </FormRowFour>
        </Form>
        <BottomRow>
          <HeadingText>Family Members</HeadingText>
          <BoxSection>
            {parentsList.map((parent, index) => (
              <Box key={index} isEditable={isEditing}>
                <Image
                  src={parent.photo}
                  alt="Parent Image"
                  height={50}
                  width={50}
                />
                <BoxWrapper>
                  <BoxRowOne>{parent.name}</BoxRowOne>
                  <BoxRowTwo>{parent.phone}</BoxRowTwo>
                  <BoxRowThree>
                    <Badge>{parent.relation}</Badge>
                    <Badge>{parent.gender}</Badge>
                    <Badge>{parent.age}</Badge>
                    <Badge>{parent.bloodGroup}</Badge>
                  </BoxRowThree>
                </BoxWrapper>
              </Box>
            ))}
          </BoxSection>
        </BottomRow>
        <Buttons
          isEditing={isEditing}
          onEdit={handleEditToggle}
          onSave={handleSubmit(handleSave)}
          onDelete={handleDelete}
        />
      </RightContainer>
    </Container>
  );
}
