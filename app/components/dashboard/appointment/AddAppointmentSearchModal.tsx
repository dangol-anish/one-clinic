import React, { useState } from "react";
import styled from "@emotion/styled";
import { IoSearch, IoClose, IoPersonOutline } from "react-icons/io5";
import { AiOutlineSearch } from "react-icons/ai";
import { IoMale, IoFemale, IoAdd } from "react-icons/io5";
import NotFoundImage from "@/public/dashboard/appointment/modal/NotFound.svg";
import Image from "next/image";

interface Patient {
  id: number;
  name: string;
  code: string;
  age: number;
  gender: "F" | "M";
  bloodGroup: string;
}

interface AddAppointmentSearchModalProps {
  onClose: () => void;
}

interface PatientItemProps {
  isSelected?: boolean;
}

interface GenderDotProps {
  gender: "F" | "M";
}

interface ContinueButtonProps {
  disabled: boolean;
}

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
`;

const Modal = styled.div`
  border-radius: 20px;
  background: var(
    --Yellow-Linear,
    linear-gradient(245deg, #fff 0%, #fff8f1 97.81%)
  );
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  width: 100%;
  max-width: 28rem;
  margin: 0 1rem;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 1em;
  padding: 1em;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const SearchBarContainer = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  width: 100%;
  background: white;
`;

const SearchInput = styled.input`
  flex: 1;
  border: none;
  outline: none;
  padding: 8px 12px;
  font-size: 14px;
  border-radius: 12px 0 0 12px;
  background: transparent;
`;

const SearchButton = styled.button`
  background: var(--color-primary);
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 0 12px 12px 0;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;

  &:hover {
    opacity: 0.9;
  }
`;

const SearchIconWrapper = styled.div`
  display: flex;
  align-items: center;
  padding: 0 8px;
  color: #7e7e7e;
`;

const Title = styled.h2`
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
`;

const CloseButton = styled.button`
  padding: 0.25rem;
  background: none;
  border: none;
  border-radius: 9999px;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f3f4f6;
  }
`;

const PatientList = styled.div`
  max-height: 20rem;
  overflow-y: auto;
  background: white;
  padding: 0.5em;
  border-radius: 16px;
`;

const PatientItem = styled.div<PatientItemProps>`
  display: flex;
  align-items: center;
  cursor: pointer;
  transition: background-color 0.2s;
  border-bottom: 1px solid var(--stroke);
  padding: 0.5em 1em;
  &:hover {
    background-color: #f9fafb;
  }

  ${(props) =>
    props.isSelected &&
    `
    background-color: #F2EFF6;
    border: 1px solid var(--color-primary);
    border-radius: 8px;
 
  `}
`;

const Avatar = styled.div`
  width: 2.5rem;
  height: 2.5rem;
  background-color: #d1d5db;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 1rem;
  flex-shrink: 0;
`;

const PatientInfo = styled.div`
  flex: 1;
`;

const PatientHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const PatientDetails = styled.div``;

const PatientName = styled.h3`
  color: var(--text-343-f-52, #343f52);
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%;
  margin: 0;
`;

const PatientCode = styled.p`
  color: var(--text-343-f-52, #343f52);
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%;
  margin: 0;
`;

const PatientMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const AgeContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

const Age = styled.span`
  color: var(--Primary-Text, #342945);
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: 0.25px;
`;

const GenderIndicator = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;

const BloodGroup = styled.div`
  display: flex;
  width: 50px;
  padding: 6.026px 4.017px;
  justify-content: center;
  align-items: center;
  gap: 2.009px;
  border: 1px solid var(--stroke);
  border-radius: 4px;
  font-size: 12px;
`;

// Not Found Styles
const NotFoundContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1em;
  text-align: center;
  min-height: 200px;
  gap: 0.5em;
`;

const NotFoundImageWrapper = styled.div`
  width: 120px;
  height: 120px;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`;

const NotFoundText = styled.p`
  color: var(--text-414146, #414146);
  text-align: center;

  /* Small Text */
  font-family: Urbanist;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 19.6px */
`;

const AddNewPatientButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 10px 16px;
  background: white;
  border: 2px solid var(--color-primary);
  border-radius: 16px;
  color: var(--color-primary);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: var(--color-primary);
    color: white;
  }
`;

const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1em;
`;

const BackButton = styled.button`
  padding: 0.5rem 3rem;
  color: var(--color-primary);
  font-weight: 500;
  background: white;
  border: none;
  cursor: pointer;
  transition: color 0.2s;
  border-radius: 12px;

  &:hover {
    color: #1f2937;
  }
`;

const ContinueButton = styled.button<ContinueButtonProps>`
  padding: 0.5rem 2rem;
  border-radius: 12px;
  font-weight: 500;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s;

  ${(props) =>
    props.disabled
      ? `
    background-color: #d1d5db;
    color: #6b7280;
    cursor: not-allowed;
  `
      : `
    background-color: var(--color-primary);
    color: white;
    
    &:hover {
      background-color: var(--color-primary);
    }
  `}
`;

interface AddAppointmentSearchModalProps {
  onClose: () => void;
  onOpenAddPatient: () => void;
  onOpenAddAppointment: () => void;
}

const AddAppointmentSearchModal: React.FC<AddAppointmentSearchModalProps> = ({
  onClose,
  onOpenAddPatient,
  onOpenAddAppointment,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [isAddAppointmentOpen, setIsAddAppointmentOpen] =
    useState<boolean>(false);

  const handleContinue = (): void => {
    if (selectedPatient) {
      onOpenAddAppointment(); // call the parent callback
    }
  };

  const handleAddNewPatient = (): void => {
    onOpenAddPatient(); // call the parent callback
  };

  const patients: Patient[] = [
    {
      id: 1,
      name: "Nikita Shrestha",
      code: "P001",
      age: 34,
      gender: "F",
      bloodGroup: "B",
    },
    {
      id: 2,
      name: "John Doe",
      code: "P002",
      age: 12,
      gender: "M",
      bloodGroup: "A+",
    },
    {
      id: 3,
      name: "Jane Smith",
      code: "P003",
      age: 23,
      gender: "F",
      bloodGroup: "A",
    },
    {
      id: 4,
      name: "Bob Johnson",
      code: "P004",
      age: 38,
      gender: "M",
      bloodGroup: "A+",
    },
    {
      id: 5,
      name: "Alice Brown",
      code: "P005",
      age: 34,
      gender: "F",
      bloodGroup: "O+",
    },
  ];

  const filteredPatients: Patient[] = patients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePatientSelect = (patient: Patient): void => {
    setSelectedPatient(patient);
  };

  const handleOpenAddAppointment = (): void => {
    onClose(); // close this modal
    setIsAddAppointmentOpen(true); // open the other modal
  };

  const handleSearchInputChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ): void => {
    setSearchQuery(e.target.value);
    // Reset selected patient when search changes
    setSelectedPatient(null);
  };

  const showNotFound =
    searchQuery.trim() !== "" && filteredPatients.length === 0;

  return (
    <Overlay>
      <Modal>
        <Header>
          <Title>Search patient</Title>
          <CloseButton onClick={onClose} type="button">
            <IoClose size={20} color="#6b7280" />
          </CloseButton>
        </Header>

        <SearchBarContainer>
          <SearchIconWrapper>
            <AiOutlineSearch size={18} />
          </SearchIconWrapper>
          <SearchInput
            placeholder="Search by Patient name or ID"
            value={searchQuery}
            onChange={handleSearchInputChange}
          />
          <SearchButton>Search</SearchButton>
        </SearchBarContainer>

        <PatientList>
          {showNotFound ? (
            <NotFoundContainer>
              <NotFoundImageWrapper>
                <Image src={NotFoundImage} alt="No patients found" />
              </NotFoundImageWrapper>
              <NotFoundText>Couldn't Find Patient ?</NotFoundText>
              <AddNewPatientButton onClick={handleAddNewPatient}>
                <IoAdd size={20} />
                Add New Patient
              </AddNewPatientButton>
            </NotFoundContainer>
          ) : (
            filteredPatients.map((patient: Patient) => (
              <PatientItem
                key={patient.id}
                isSelected={selectedPatient?.id === patient.id}
                onClick={() => handlePatientSelect(patient)}
              >
                <Avatar>
                  <IoPersonOutline size={20} color="#6b7280" />
                </Avatar>

                <PatientInfo>
                  <PatientHeader>
                    <PatientDetails>
                      <PatientName>{patient.name}</PatientName>
                      <PatientCode>{patient.code}</PatientCode>
                    </PatientDetails>

                    <PatientMeta>
                      <AgeContainer>
                        <Age>{patient.age}</Age>
                        <GenderIndicator>
                          {patient.gender === "F" ? (
                            <IoFemale size={14} color="#f472b6" />
                          ) : (
                            <IoMale size={14} color="#60a5fa" />
                          )}
                        </GenderIndicator>
                      </AgeContainer>

                      <BloodGroup>{patient.bloodGroup}</BloodGroup>
                    </PatientMeta>
                  </PatientHeader>
                </PatientInfo>
              </PatientItem>
            ))
          )}
        </PatientList>

        <Footer>
          <BackButton onClick={onClose} type="button">
            Back
          </BackButton>
          <ContinueButton
            onClick={handleContinue}
            disabled={!selectedPatient}
            type="button"
          >
            Continue
          </ContinueButton>
        </Footer>
      </Modal>
    </Overlay>
  );
};

export default AddAppointmentSearchModal;
